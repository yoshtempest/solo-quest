import { createHash, randomBytes, randomInt, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { promisify } from "node:util";
import type { SendMail } from "./mail.ts";
import {
  createPushKeys, getLocalTime, getPushHeaders, isPushEndpoint, sendPush as defaultSendPush, type PushKeys, type SendPush,
} from "./push.ts";

const SESSION_DAYS = 90;
const DAY = 24 * 60 * 60 * 1000;
const MAX_BODY = 1024 * 1024;
const WINDOW = 15 * 60 * 1000;
const MAX_FRIENDS = 100;
/** Aparelhos com lembrete, por conta. */
const MAX_DEVICES = 10;
const MINUTE = 60 * 1000;
/** Sem letras e números que se confundem, como 0 e O. */
const CODE_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
/** Validade do link para criar outra senha. */
const RESET_TIME = 60 * 60 * 1000;
/** Espera para mandar outro link à mesma conta. */
const RESET_INTERVAL = 2 * 60 * 1000;

type Options = {
  /** Arquivo do banco, ou ":memory:". */
  database: string;
  /** Sites que podem chamar o servidor. */
  origins: string[];
  /** Atrás de um proxy, o endereço do jogador vem em X-Forwarded-For. */
  trustProxy?: boolean;
  /** Tentativas de login, cadastro e afins, por endereço, a cada 15 minutos. */
  maxAttempts?: number;
  /** Endereço do jogo, usado nos links dos e-mails. */
  siteUrl?: string;
  /** Sem ele, a recuperação de senha fica indisponível. */
  sendMail?: SendMail;
  sendPush?: SendPush;
};

type User = { id: string; username: string; email: string };

class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const hashKey = promisify<string, Buffer, number, Buffer>(scrypt);
const hashPassword = (password: string, salt: Buffer) => hashKey(password, salt, 64);
// o banco guarda só o resumo do token: um vazamento não abre as sessões
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

async function readBody(request: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY) throw new HttpError(413, "Dados grandes demais");
    chunks.push(chunk);
  }
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (body && typeof body === "object" && !Array.isArray(body)) return body;
  } catch {
    // cai no erro abaixo
  }
  throw new HttpError(400, "Dados inválidos");
}

function text(value: unknown, message: string, { min = 1, max = 200 } = {}) {
  if (typeof value !== "string" || value.length < min || value.length > max) {
    throw new HttpError(400, message);
  }
  return value;
}

function readEmail(value: unknown) {
  const email = text(value, "E-mail inválido").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "E-mail inválido");
  return email;
}

const newFriendCode = () =>
  Array.from({ length: 8 }, () => CODE_LETTERS[randomInt(CODE_LETTERS.length)]).join("");

/** O progresso vem do aparelho de cada jogador: qualquer valor estranho vira zero. */
function toCount(value: unknown, max: number) {
  return typeof value === "number" && value > 0 ? Math.min(Math.floor(value), max) : 0;
}

/** Nível e XP dos 7 dias a partir de `monday`, no fuso de quem pergunta. */
function summarize(data: string | null, monday: string) {
  const progress = JSON.parse(data ?? "{}") as {
    xp?: { level?: unknown };
    history?: Record<string, { xp?: unknown } | null>;
  };
  let weekXp = 0;
  for (let i = 0; i < 7; i++) {
    const day = new Date(Date.parse(`${monday}T00:00:00Z`) + i * DAY).toISOString().slice(0, 10);
    weekXp += toCount(progress.history?.[day]?.xp, 100_000);
  }
  return { level: toCount(progress.xp?.level, 100) || 1, weekXp };
}

/** Quem já treinou hoje ou está em dia de descanso não precisa do lembrete. */
function needsReminder(data: string | null, day: string) {
  const { history, rest } = JSON.parse(data ?? "{}") as {
    history?: Record<string, unknown>;
    rest?: { days?: unknown };
  };
  const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
  return !history?.[day] && !(Array.isArray(rest?.days) && rest.days.includes(weekday));
}

const readNewPassword = (value: unknown) =>
  text(value, "A senha precisa de pelo menos 8 caracteres", { min: 8 });

export function createApp({ database, origins, trustProxy = false, maxAttempts = 20, siteUrl = "", sendMail, sendPush = defaultSendPush }: Options) {
  const db = new DatabaseSync(database);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, username TEXT NOT NULL,
      salt BLOB NOT NULL, password BLOB NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS progress (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      version INTEGER NOT NULL, data TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS friend_codes (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, code TEXT NOT NULL UNIQUE
    );
    CREATE TABLE IF NOT EXISTS friendships (
      from_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      to_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      accepted INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (from_id, to_id)
    );
    CREATE INDEX IF NOT EXISTS friendships_to ON friendships (to_id);
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS reminders (
      endpoint TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      hour INTEGER NOT NULL, timezone TEXT NOT NULL, last_day TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS password_resets (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      token TEXT NOT NULL UNIQUE, expires_at INTEGER NOT NULL
    );
  `);

  // geradas uma vez: trocá-las cancelaria os lembretes já ativados
  db.prepare("INSERT OR IGNORE INTO settings VALUES ('push', ?)").run(JSON.stringify(createPushKeys()));
  const pushKeys = JSON.parse(
    String(db.prepare("SELECT value FROM settings WHERE key = 'push'").get()?.value)
  ) as PushKeys;

  /** Envia os lembretes cuja hora chegou, um por dia para cada aparelho. */
  async function sendReminders() {
    const rows = db.prepare(`
      SELECT endpoint, hour, timezone, last_day, data FROM reminders LEFT JOIN progress USING (user_id)
    `).all() as { endpoint: string; hour: number; timezone: string; last_day: string; data: string | null }[];

    await Promise.all(rows.map(async ({ endpoint, hour, timezone, last_day, data }) => {
      const local = getLocalTime(timezone, Date.now());
      if (!local || local.hour !== hour || local.day === last_day) return;
      db.prepare("UPDATE reminders SET last_day = ? WHERE endpoint = ?").run(local.day, endpoint);
      if (!needsReminder(data, local.day)) return;
      try {
        const status = await sendPush(endpoint, getPushHeaders(endpoint, pushKeys, siteUrl));
        // o navegador cancelou a inscrição
        if (status === 404 || status === 410) db.prepare("DELETE FROM reminders WHERE endpoint = ?").run(endpoint);
        else if (status >= 400) console.error(`Lembrete recusado: ${status}`);
      } catch (error) {
        console.error("Lembrete não enviado:", error instanceof Error ? error.message : error);
      }
    }));
  }

  const attempts = new Map<string, { count: number; resetAt: number }>();

  function limitAttempts(request: IncomingMessage) {
    const forwarded = trustProxy ? String(request.headers["x-forwarded-for"] ?? "").split(",").at(-1)?.trim() : "";
    const address = forwarded || request.socket.remoteAddress || "";
    const now = Date.now();
    for (const [key, { resetAt }] of attempts) if (resetAt <= now) attempts.delete(key);

    const entry = attempts.get(address) ?? { count: 0, resetAt: now + WINDOW };
    entry.count++;
    attempts.set(address, entry);
    if (entry.count > maxAttempts) {
      throw new HttpError(429, "Muitas tentativas. Espere alguns minutos");
    }
  }

  const getToken = (request: IncomingMessage) =>
    hashToken(request.headers.authorization?.replace(/^Bearer /, "") ?? "");

  function requireUser(request: IncomingMessage): User {
    const user = db.prepare(`
      SELECT users.id, username, email FROM sessions JOIN users ON users.id = user_id
      WHERE token = ? AND expires_at > ?
    `).get(getToken(request), Date.now());
    if (!user) throw new HttpError(401, "Entre na sua conta");
    return user as User;
  }

  /** Confere a senha de uma conta; sem conta, leva o mesmo tempo e devolve null. */
  async function checkPassword(email: string, password: string) {
    const user = db.prepare("SELECT id, salt, password FROM users WHERE email = ?").get(email) as
      { id: string; salt: Uint8Array; password: Uint8Array } | undefined;
    // o tempo de resposta não revela quais e-mails existem
    const hash = await hashPassword(password, Buffer.from(user?.salt ?? randomBytes(16)));
    return user && timingSafeEqual(hash, user.password) ? user.id : null;
  }

  function getFriendCode(userId: string) {
    const find = () => db.prepare("SELECT code FROM friend_codes WHERE user_id = ?").get(userId)?.code;
    // um código repetido é raríssimo; nesse caso, tenta outro
    while (!find()) db.prepare("INSERT OR IGNORE INTO friend_codes VALUES (?, ?)").run(userId, newFriendCode());
    return String(find());
  }

  const countFriends = (userId: string) => Number(db.prepare(
    "SELECT COUNT(*) AS total FROM friendships WHERE from_id = ?1 OR to_id = ?1"
  ).get(userId)?.total);

  const routes: Record<string, (request: IncomingMessage) => Promise<[number, unknown?]>> = {
    async "POST /register"(request) {
      limitAttempts(request);
      const body = await readBody(request);
      const email = readEmail(body.email);
      const username = text(body.username, "Use um nome de 2 a 20 letras", { min: 2, max: 20 }).trim();
      if (username.length < 2) throw new HttpError(400, "Use um nome de 2 a 20 letras");
      const password = readNewPassword(body.password);

      const salt = randomBytes(16);
      const { changes } = db.prepare(`
        INSERT INTO users (id, email, username, salt, password) VALUES (?, ?, ?, ?, ?)
        ON CONFLICT (email) DO NOTHING
      `).run(randomUUID(), email, username, salt, await hashPassword(password, salt));
      if (!changes) throw new HttpError(409, "Este e-mail já tem uma conta");
      return [201, {}];
    },

    async "POST /login"(request) {
      limitAttempts(request);
      const body = await readBody(request);
      const email = readEmail(body.email);
      const password = text(body.password, "E-mail ou senha inválidos");

      const userId = await checkPassword(email, password);
      if (!userId) throw new HttpError(401, "E-mail ou senha inválidos");

      const token = randomBytes(32).toString("base64url");
      db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
      db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)")
        .run(hashToken(token), userId, Date.now() + SESSION_DAYS * DAY);
      return [200, { token }];
    },

    async "POST /logout"(request) {
      db.prepare("DELETE FROM sessions WHERE token = ?").run(getToken(request));
      return [204];
    },

    async "GET /user"(request) {
      return [200, requireUser(request)];
    },

    /** Apaga a conta e tudo o que é dela no servidor. */
    async "DELETE /user"(request) {
      limitAttempts(request);
      const { id, email } = requireUser(request);
      const { password } = await readBody(request);
      // 403, e não 401: a sessão continua valendo
      if (await checkPassword(email, text(password, "Digite sua senha")) !== id) {
        throw new HttpError(403, "Senha incorreta");
      }
      db.prepare("DELETE FROM users WHERE id = ?").run(id);
      return [204];
    },

    /** Responde sempre igual, para não revelar quais e-mails têm conta. */
    async "POST /password/forgot"(request) {
      limitAttempts(request);
      if (!sendMail) throw new HttpError(503, "Este servidor ainda não envia e-mails de recuperação");
      const email = readEmail((await readBody(request)).email);

      const token = randomBytes(32).toString("base64url");
      const now = Date.now();
      const { changes } = db.prepare(`
        INSERT INTO password_resets (user_id, token, expires_at) SELECT id, ?, ? FROM users WHERE email = ?
        ON CONFLICT (user_id) DO UPDATE SET token = excluded.token, expires_at = excluded.expires_at
        WHERE expires_at < ?
      `).run(hashToken(token), now + RESET_TIME, email, now + RESET_TIME - RESET_INTERVAL);
      if (changes) {
        // o token vai depois do #, parte do endereço que o navegador não envia a servidores
        sendMail({
          to: email,
          subject: "Crie uma senha nova no SoloQuest",
          text: `Para criar uma senha nova, abra o link abaixo em até 1 hora:\n\n${siteUrl}/auth/reset#${token}\n\n` +
            "Se não foi você quem pediu, ignore este e-mail: sua senha continua a mesma.",
        }).catch(console.error);
      }
      return [204];
    },

    async "POST /password/reset"(request) {
      limitAttempts(request);
      const body = await readBody(request);
      const token = hashToken(text(body.token, "Link inválido"));
      const password = readNewPassword(body.password);
      const salt = randomBytes(16);
      const hash = await hashPassword(password, salt);

      // apagar o token antes de usar garante que ele só valha uma vez
      const reset = db.prepare("DELETE FROM password_resets WHERE token = ? RETURNING user_id, expires_at").get(token);
      if (!reset || Number(reset.expires_at) <= Date.now()) {
        throw new HttpError(400, "Este link venceu ou já foi usado. Peça outro");
      }
      db.prepare("UPDATE users SET salt = ?, password = ? WHERE id = ?").run(salt, hash, reset.user_id);
      // quem estava na conta com a senha antiga sai
      db.prepare("DELETE FROM sessions WHERE user_id = ?").run(reset.user_id);
      return [204];
    },

    /** `week` é a segunda-feira no fuso do jogador. */
    async "GET /friends"(request) {
      const { id } = requireUser(request);
      const week = new URL(request.url ?? "/", "http://localhost").searchParams.get("week") ?? "";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || Number.isNaN(Date.parse(week))) {
        throw new HttpError(400, "Semana inválida");
      }
      const ranking = db.prepare(`
        SELECT id, username, data FROM users LEFT JOIN progress ON user_id = id
        WHERE id = ?1
          OR id IN (SELECT to_id FROM friendships WHERE from_id = ?1 AND accepted = 1)
          OR id IN (SELECT from_id FROM friendships WHERE to_id = ?1 AND accepted = 1)
      `).all(id).map(row => ({
        id: row.id, username: row.username, ...summarize(row.data as string | null, week),
      })).sort((a, b) => b.weekXp - a.weekXp || b.level - a.level);
      const requests = db.prepare(`
        SELECT id, username FROM friendships JOIN users ON id = from_id WHERE to_id = ? AND accepted = 0
      `).all(id);
      const sent = db.prepare(`
        SELECT id, username FROM friendships JOIN users ON id = to_id WHERE from_id = ? AND accepted = 0
      `).all(id);
      return [200, { code: getFriendCode(id), ranking, requests, sent }];
    },

    /** Pede amizade pelo código do outro jogador; se ele já tinha pedido, aceita. */
    async "POST /friends"(request) {
      limitAttempts(request);
      const { id } = requireUser(request);
      const code = text((await readBody(request)).code, "Digite o código").replace(/[\s-]/g, "").toUpperCase();
      const friend = db.prepare("SELECT user_id FROM friend_codes WHERE code = ?").get(code)?.user_id as string | undefined;
      if (!friend) throw new HttpError(404, "Nenhum jogador tem este código");
      if (friend === id) throw new HttpError(400, "Este código é o seu");

      const { changes } = db.prepare("UPDATE friendships SET accepted = 1 WHERE from_id = ? AND to_id = ?").run(friend, id);
      if (changes) return [204];
      if (countFriends(id) >= MAX_FRIENDS || countFriends(friend) >= MAX_FRIENDS) {
        throw new HttpError(409, "A lista de amigos está cheia");
      }
      db.prepare("INSERT OR IGNORE INTO friendships (from_id, to_id) VALUES (?, ?)").run(id, friend);
      return [204];
    },

    /** Aceita o pedido recebido de `id`. */
    async "PUT /friends"(request) {
      const user = requireUser(request);
      const from = text((await readBody(request)).id, "Pedido inválido");
      const { changes } = db.prepare("UPDATE friendships SET accepted = 1 WHERE from_id = ? AND to_id = ?").run(from, user.id);
      if (!changes) throw new HttpError(404, "Este pedido não existe mais");
      return [204];
    },

    /** Desfaz a amizade, recusa ou cancela o pedido. */
    async "DELETE /friends"(request) {
      const user = requireUser(request);
      const other = text((await readBody(request)).id, "Jogador inválido");
      db.prepare("DELETE FROM friendships WHERE (from_id = ?1 AND to_id = ?2) OR (from_id = ?2 AND to_id = ?1)")
        .run(user.id, other);
      return [204];
    },

    /** Chave que o navegador pede para aceitar avisos deste servidor. */
    async "GET /reminder"() {
      return [200, { publicKey: pushKeys.publicKey }];
    },

    async "PUT /reminder"(request) {
      const { id } = requireUser(request);
      const body = await readBody(request);
      const endpoint = text(body.endpoint, "Lembrete inválido", { max: 1000 });
      const timezone = text(body.timezone, "Fuso inválido");
      const { hour } = body;
      if (!isPushEndpoint(endpoint)) throw new HttpError(400, "Este navegador não é aceito para lembretes");
      if (!getLocalTime(timezone, 0)) throw new HttpError(400, "Fuso inválido");
      if (!Number.isInteger(hour) || (hour as number) < 0 || (hour as number) > 23) {
        throw new HttpError(400, "Hora inválida");
      }
      const devices = db.prepare("SELECT COUNT(*) AS total FROM reminders WHERE user_id = ? AND endpoint <> ?").get(id, endpoint);
      if (Number(devices?.total) >= MAX_DEVICES) throw new HttpError(409, "Aparelhos demais com lembrete nesta conta");
      db.prepare(`
        INSERT INTO reminders (endpoint, user_id, hour, timezone) VALUES (?, ?, ?, ?)
        ON CONFLICT (endpoint) DO UPDATE SET user_id = excluded.user_id, hour = excluded.hour, timezone = excluded.timezone
      `).run(endpoint, id, hour as number, timezone);
      return [204];
    },

    async "DELETE /reminder"(request) {
      const { id } = requireUser(request);
      const endpoint = text((await readBody(request)).endpoint, "Lembrete inválido", { max: 1000 });
      db.prepare("DELETE FROM reminders WHERE endpoint = ? AND user_id = ?").run(endpoint, id);
      return [204];
    },

    async "GET /progress"(request) {
      const { id } = requireUser(request);
      const row = db.prepare("SELECT version, data FROM progress WHERE user_id = ?").get(id);
      return [200, row ? { version: row.version, data: JSON.parse(String(row.data)) } : { version: 0, data: null }];
    },

    /** `version` é a última que o aparelho conhece; se outro já salvou depois, nada é sobrescrito. */
    async "PUT /progress"(request) {
      const { id } = requireUser(request);
      const { version, data } = await readBody(request);
      if (!Number.isInteger(version) || !data || typeof data !== "object") {
        throw new HttpError(400, "Dados inválidos");
      }
      const { changes } = version === 0
        ? db.prepare("INSERT INTO progress (user_id, version, data) VALUES (?, 1, ?) ON CONFLICT DO NOTHING")
          .run(id, JSON.stringify(data))
        : db.prepare("UPDATE progress SET version = version + 1, data = ? WHERE user_id = ? AND version = ?")
          .run(JSON.stringify(data), id, version as number);
      if (!changes) throw new HttpError(409, "Outro aparelho salvou um progresso mais novo");
      return [200, { version: (version as number) + 1 }];
    },
  };

  async function handle(request: IncomingMessage, response: ServerResponse) {
    const origin = request.headers.origin;
    if (origin && origins.includes(origin)) {
      response.setHeader("Access-Control-Allow-Origin", origin);
      response.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
      response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
      response.setHeader("Access-Control-Max-Age", "86400");
    }
    response.setHeader("Vary", "Origin");
    response.setHeader("Cache-Control", "no-store");

    if (request.method === "OPTIONS") return void response.writeHead(204).end();

    try {
      const { pathname } = new URL(request.url ?? "/", "http://localhost");
      const key = `${request.method} ${pathname}`;
      if (!Object.hasOwn(routes, key)) throw new HttpError(404, "Rota não encontrada");
      const [status, body] = await routes[key](request);
      response.writeHead(status, { "Content-Type": "application/json" });
      response.end(body === undefined ? undefined : JSON.stringify(body));
    } catch (error) {
      const known = error instanceof HttpError;
      if (!known) console.error(error);
      response.writeHead(known ? error.status : 500, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ message: known ? error.message : "Erro no servidor" }));
    }
  }

  const server = createServer((request, response) => void handle(request, response));
  const timer = setInterval(() => void sendReminders().catch(console.error), MINUTE);
  server.on("close", () => {
    clearInterval(timer);
    db.close();
  });
  return Object.assign(server, { sendReminders });
}
