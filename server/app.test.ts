import { createPublicKey, verify } from "node:crypto";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { createApp } from "./app";
import type { Mail } from "./mail";
import { isPushEndpoint } from "./push";

const SITE = "https://site.exemplo";
let server: ReturnType<typeof createApp>;
let url: string;
let mails: Mail[];
let pushes: { endpoint: string; headers: Record<string, string> }[];
let pushStatus: number;

beforeEach(async () => {
  mails = [];
  pushes = [];
  pushStatus = 201;
  server = createApp({
    database: ":memory:",
    origins: [SITE],
    siteUrl: SITE,
    sendMail: async mail => void mails.push(mail),
    sendPush: async (endpoint, headers) => {
      pushes.push({ endpoint, headers });
      return pushStatus;
    },
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterEach(() => new Promise(resolve => {
  server.closeAllConnections();
  server.close(resolve);
}));

async function call(route: string, body?: unknown, token = "", origin = SITE) {
  const [method, path] = route.split(" ");
  const response = await fetch(url + path, {
    method,
    headers: { Authorization: `Bearer ${token}`, Origin: origin },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const content = await response.text();
  return { status: response.status, headers: response.headers, body: content ? JSON.parse(content) : null };
}

const ANA = { email: "Ana@Exemplo.com", username: "Ana", password: "senha-da-ana" };

async function signIn(account = ANA) {
  await call("POST /register", account);
  return (await call("POST /login", account)).body.token as string;
}

test("cadastra, entra e sai", async () => {
  const token = await signIn();
  expect((await call("GET /user", undefined, token)).body).toMatchObject({ username: "Ana", email: "ana@exemplo.com" });
  expect((await call("POST /logout", undefined, token)).status).toBe(204);
  expect((await call("GET /user", undefined, token)).status).toBe(401);
});

test("recusa e-mail repetido, senha curta, senha errada e quem não tem conta", async () => {
  await signIn();
  expect((await call("POST /register", ANA)).status).toBe(409);
  expect((await call("POST /register", { ...ANA, email: "b@b.com", password: "curta" })).status).toBe(400);
  const wrong = await call("POST /login", { ...ANA, password: "outra-senha" });
  const unknown = await call("POST /login", { ...ANA, email: "ninguem@b.com" });
  expect(wrong.status).toBe(401);
  expect(unknown).toMatchObject({ status: 401, body: wrong.body });
});

test("cada conta só vê o próprio progresso", async () => {
  const ana = await signIn();
  const bia = await signIn({ ...ANA, email: "bia@exemplo.com", username: "Bia" });
  await call("PUT /progress", { version: 0, data: { xp: 1 } }, ana);
  expect((await call("GET /progress", undefined, ana)).body).toEqual({ version: 1, data: { xp: 1 } });
  expect((await call("GET /progress", undefined, bia)).body).toEqual({ version: 0, data: null });
  expect((await call("GET /progress")).status).toBe(401);
});

test("um aparelho desatualizado não sobrescreve o progresso mais novo", async () => {
  const token = await signIn();
  await call("PUT /progress", { version: 0, data: { xp: 1 } }, token);
  expect((await call("PUT /progress", { version: 1, data: { xp: 2 } }, token)).body).toEqual({ version: 2 });
  expect((await call("PUT /progress", { version: 1, data: { xp: 9 } }, token)).status).toBe(409);
  expect((await call("PUT /progress", { version: 0, data: { xp: 9 } }, token)).status).toBe(409);
  expect((await call("GET /progress", undefined, token)).body.data).toEqual({ xp: 2 });
});

test("limita as tentativas e só responde aos sites permitidos", async () => {
  expect((await call("GET /user")).headers.get("access-control-allow-origin")).toBe(SITE);
  expect((await call("GET /user", undefined, "", "https://outro.site")).headers.get("access-control-allow-origin")).toBeNull();
  const attempts = [];
  for (let i = 0; i < 21; i++) attempts.push((await call("POST /login", { email: "invalido" })).status);
  expect(attempts.at(-2)).toBe(400);
  expect(attempts.at(-1)).toBe(429);
});

test("corpo inválido ou enorme é recusado", async () => {
  const token = await signIn();
  expect((await call("PUT /progress", [1], token)).status).toBe(400);
  expect((await call("PUT /progress", { version: 0, data: { x: "a".repeat(1024 * 1024) } }, token)).status).toBe(413);
});

test("o link do e-mail cria outra senha uma única vez e encerra as sessões antigas", async () => {
  const token = await signIn();
  // e-mail sem conta tem a mesma resposta, mas nada é enviado
  expect((await call("POST /password/forgot", { email: "ninguem@b.com" })).status).toBe(204);
  expect(mails).toEqual([]);
  expect((await call("POST /password/forgot", { email: ANA.email })).status).toBe(204);
  // pedidos seguidos não enchem a caixa de entrada
  await call("POST /password/forgot", { email: ANA.email });
  expect(mails).toHaveLength(1);
  expect(mails[0].to).toBe("ana@exemplo.com");

  const link = mails[0].text.match(/https:\S+/)![0];
  expect(link.startsWith(`${SITE}/auth/reset#`)).toBe(true);
  const reset = { token: link.split("#")[1], password: "senha-nova-da-ana" };
  expect((await call("POST /password/reset", { ...reset, password: "curta" })).status).toBe(400);
  expect((await call("POST /password/reset", reset)).status).toBe(204);
  expect((await call("POST /password/reset", reset)).status).toBe(400);
  expect((await call("GET /user", undefined, token)).status).toBe(401);
  expect((await call("POST /login", ANA)).status).toBe(401);
  expect((await call("POST /login", { ...ANA, password: reset.password })).status).toBe(200);
});

test("o link de recuperação vence em uma hora", async () => {
  await signIn();
  await call("POST /password/forgot", { email: ANA.email });
  const token = mails[0].text.match(/#(\S+)/)![1];
  vi.spyOn(Date, "now").mockReturnValue(Date.now() + 61 * 60 * 1000);
  const { status } = await call("POST /password/reset", { token, password: "senha-nova-da-ana" });
  vi.restoreAllMocks();
  expect(status).toBe(400);
});

test("excluir a conta exige a senha e apaga o progresso", async () => {
  const token = await signIn();
  await call("PUT /progress", { version: 0, data: { xp: 1 } }, token);
  expect((await call("DELETE /user", { password: "senha-errada" }, token)).status).toBe(403);
  expect((await call("DELETE /user", { password: ANA.password }, token)).status).toBe(204);
  expect((await call("GET /user", undefined, token)).status).toBe(401);
  // o e-mail fica livre, e a conta nova começa vazia
  const again = await signIn();
  expect((await call("GET /progress", undefined, again)).body).toEqual({ version: 0, data: null });
});

test("amizade por código: pedir, aceitar, comparar a semana e desfazer", async () => {
  const ana = await signIn();
  const bia = await signIn({ ...ANA, email: "bia@exemplo.com", username: "Bia" });
  const friends = async (token: string) => (await call("GET /friends?week=2026-03-02", undefined, token)).body;
  const week = (xp: unknown) => ({ xp: { level: 5 }, history: { "2026-03-01": { xp: 999 }, "2026-03-02": { xp }, "2026-03-08": { xp: 10 } } });
  await call("PUT /progress", { version: 0, data: week(40) }, ana);
  await call("PUT /progress", { version: 0, data: week("muito") }, bia);

  const { code } = await friends(bia);
  expect((await friends(bia)).code).toBe(code);
  expect((await call("POST /friends", { code }, bia)).status).toBe(400);
  expect((await call("POST /friends", { code: "NAOEXISTE" }, ana)).status).toBe(404);
  // aceita o código com espaço e em minúsculas
  expect((await call("POST /friends", { code: ` ${code.toLowerCase()} ` }, ana)).status).toBe(204);

  // antes do aceite, ninguém vê o progresso do outro
  const pending = await friends(bia);
  expect(pending.ranking).toHaveLength(1);
  expect(pending.requests).toMatchObject([{ username: "Ana" }]);
  expect(await friends(ana)).toMatchObject({ ranking: [{ username: "Ana" }], sent: [{ username: "Bia" }] });
  // quem pediu não pode aceitar por conta própria
  expect((await call("PUT /friends", { id: (await friends(ana)).sent[0].id }, ana)).status).toBe(404);

  expect((await call("PUT /friends", { id: pending.requests[0].id }, bia)).status).toBe(204);
  const { ranking } = await friends(bia);
  expect(ranking).toMatchObject([{ username: "Ana", level: 5, weekXp: 50 }, { username: "Bia", weekXp: 10 }]);
  expect(JSON.stringify(ranking)).not.toContain("@");

  await call("DELETE /friends", { id: ranking[0].id }, bia);
  expect((await friends(ana)).ranking).toHaveLength(1);
});

test("dois pedidos cruzados viram amizade", async () => {
  const ana = await signIn();
  const bia = await signIn({ ...ANA, email: "bia@exemplo.com", username: "Bia" });
  const list = async (token: string) => (await call("GET /friends?week=2026-03-02", undefined, token)).body;
  await call("POST /friends", { code: (await list(bia)).code }, ana);
  await call("POST /friends", { code: (await list(ana)).code }, bia);
  expect((await list(ana)).ranking).toHaveLength(2);
  expect((await call("GET /friends?week=ontem", undefined, ana)).status).toBe(400);
});

test("só aceita endereços dos serviços de notificação dos navegadores", () => {
  for (const url of [
    "https://fcm.googleapis.com/fcm/send/abc", "https://updates.push.services.mozilla.com/wpush/v2/abc",
    "https://web.push.apple.com/abc", "https://db5p.notify.windows.com/w/?token=abc",
  ]) expect(isPushEndpoint(url), url).toBe(true);
  for (const url of [
    "http://fcm.googleapis.com/a", "https://localhost/a", "https://169.254.169.254/", "https://evilpush.apple.com.site/a",
    "https://fcm.googleapis.com.site/a", "https://fcm.googleapis.com:8080/a", "https://notpush.services.mozilla.com/a", "abc",
  ]) expect(isPushEndpoint(url), url).toBe(false);
});

test("o lembrete sai uma vez por dia, na hora local, para quem ainda não treinou", async () => {
  const token = await signIn();
  const endpoint = "https://fcm.googleapis.com/fcm/send/aparelho-da-ana";
  const reminder = { endpoint, hour: 19, timezone: "America/Sao_Paulo" };
  expect((await call("PUT /reminder", { ...reminder, endpoint: "https://localhost/a" }, token)).status).toBe(400);
  expect((await call("PUT /reminder", { ...reminder, timezone: "Marte/Base" }, token)).status).toBe(400);
  expect((await call("PUT /reminder", { ...reminder, hour: 24 }, token)).status).toBe(400);
  expect((await call("PUT /reminder", reminder, token)).status).toBe(204);
  expect((await call("GET /reminder")).body.publicKey).toHaveLength(87);

  const clock = vi.spyOn(Date, "now");
  const at = async (time: string) => {
    clock.mockReturnValue(Date.parse(time));
    await server.sendReminders();
    return pushes.length;
  };
  try {
    // 19h em São Paulo são 22h em UTC. 02/03/2026 é segunda-feira
    expect(await at("2026-03-02T21:59:00Z")).toBe(0);
    expect(await at("2026-03-02T22:00:00Z")).toBe(1);
    expect(await at("2026-03-02T22:01:00Z")).toBe(1);

    // a assinatura confere com a chave pública enviada
    const [, jwt, key] = pushes[0].headers.Authorization.match(/^vapid t=(.+), k=(.+)$/)!;
    const [header, claims, signature] = jwt.split(".");
    const point = Buffer.from(key, "base64url");
    const publicKey = createPublicKey({
      format: "jwk",
      key: { kty: "EC", crv: "P-256", x: point.subarray(1, 33).toString("base64url"), y: point.subarray(33).toString("base64url") },
    });
    expect(verify("sha256", Buffer.from(`${header}.${claims}`), { key: publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(signature, "base64url"))).toBe(true);
    expect(JSON.parse(Buffer.from(claims, "base64url").toString())).toMatchObject({ aud: "https://fcm.googleapis.com", sub: SITE });

    // terça já treinou, quarta é descanso
    await call("PUT /progress", { version: 0, data: { history: { "2026-03-03": { xp: 1 } }, rest: { days: [3] } } }, token);
    expect(await at("2026-03-03T22:00:00Z")).toBe(1);
    expect(await at("2026-03-04T22:00:00Z")).toBe(1);

    // quinta: o navegador cancelou a inscrição, então ela é apagada
    pushStatus = 410;
    expect(await at("2026-03-05T22:00:00Z")).toBe(2);
    expect(await at("2026-03-06T22:00:00Z")).toBe(2);
  } finally {
    vi.restoreAllMocks();
  }
});
