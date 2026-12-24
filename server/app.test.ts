import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, expect, test } from "vitest";
import { createApp } from "./app";

const SITE = "https://site.exemplo";
let server: ReturnType<typeof createApp>;
let url: string;

beforeEach(async () => {
  server = createApp({ database: ":memory:", origins: [SITE] });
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
