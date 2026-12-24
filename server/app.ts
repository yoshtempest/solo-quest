import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { promisify } from "node:util";

const SESSION_DAYS = 90;
const DAY = 24 * 60 * 60 * 1000;
const MAX_BODY = 1024 * 1024;
const WINDOW = 15 * 60 * 1000;
/** Tentativas por endereço a cada 15 minutos. */
const MAX_ATTEMPTS = 20;

type Options = {
  /** Arquivo do banco, ou ":memory:". */
  database: string;
  /** Sites que podem chamar o servidor. */
  origins: string[];
  /** Atrás de um proxy, o endereço do jogador vem em X-Forwarded-For. */
  trustProxy?: boolean;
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

export function createApp({ database, origins, trustProxy = false }: Options) {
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
  `);

  const attempts = new Map<string, { count: number; resetAt: number }>();

  function limitAttempts(request: IncomingMessage) {
    const forwarded = trustProxy ? String(request.headers["x-forwarded-for"] ?? "").split(",").at(-1)?.trim() : "";
    const address = forwarded || request.socket.remoteAddress || "";
    const now = Date.now();
    for (const [key, { resetAt }] of attempts) if (resetAt <= now) attempts.delete(key);

    const entry = attempts.get(address) ?? { count: 0, resetAt: now + WINDOW };
    entry.count++;
    attempts.set(address, entry);
    if (entry.count > MAX_ATTEMPTS) {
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

  const routes: Record<string, (request: IncomingMessage) => Promise<[number, unknown?]>> = {
    async "POST /register"(request) {
      limitAttempts(request);
      const body = await readBody(request);
      const email = readEmail(body.email);
      const username = text(body.username, "Use um nome de 2 a 20 letras", { min: 2, max: 20 }).trim();
      if (username.length < 2) throw new HttpError(400, "Use um nome de 2 a 20 letras");
      const password = text(body.password, "A senha precisa de pelo menos 8 caracteres", { min: 8 });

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

      const user = db.prepare("SELECT id, salt, password FROM users WHERE email = ?").get(email) as
        { id: string; salt: Uint8Array; password: Uint8Array } | undefined;
      // sem conta, calcula do mesmo jeito: o tempo de resposta não revela quais e-mails existem
      const hash = await hashPassword(password, Buffer.from(user?.salt ?? randomBytes(16)));
      if (!user || !timingSafeEqual(hash, user.password)) {
        throw new HttpError(401, "E-mail ou senha inválidos");
      }

      const token = randomBytes(32).toString("base64url");
      db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
      db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)")
        .run(hashToken(token), user.id, Date.now() + SESSION_DAYS * DAY);
      return [200, { token }];
    },

    async "POST /logout"(request) {
      db.prepare("DELETE FROM sessions WHERE token = ?").run(getToken(request));
      return [204];
    },

    async "GET /user"(request) {
      return [200, requireUser(request)];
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
      response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT");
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
  server.on("close", () => db.close());
  return server;
}
