import { expect, test } from "vitest";
import { cleanProgress, decideSync, hasProgress } from "./sync";

const NEW = { xp: { level: 1, currentXp: 0 }, history: {} };
const A = { xp: { level: 5, currentXp: 0 } };
const B = { xp: { level: 9, currentXp: 0 } };
const last = (saved: object, version = 1, userId = "ana") => ({ userId, version, saved: JSON.stringify(saved) });
const decide = (local: object, data: object | null, version: number, state: ReturnType<typeof last> | null) =>
  decideSync({ userId: "ana", local: { ...local }, remote: { version, data: data && { ...data } }, last: state });

test("primeira entrada na conta", () => {
  expect(decide(A, null, 0, null)).toBe("upload");
  expect(decide(NEW, B, 1, null)).toBe("download");
  expect(decide(A, B, 1, null)).toBe("ask");
  expect(decide(A, A, 1, null)).toBe("nothing");
});

test("depois, segue o lado que mudou, e pergunta se mudaram os dois", () => {
  expect(decide(A, A, 1, last(A))).toBe("nothing");
  expect(decide(B, A, 1, last(A))).toBe("upload");
  expect(decide(A, B, 2, last(A))).toBe("download");
  expect(decide(B, { xp: { level: 7 } }, 2, last(A))).toBe("ask");
});

test("o progresso de uma conta não vai sozinho para outra", () => {
  expect(decide(A, null, 0, last(A, 1, "bia"))).toBe("ask");
});

test("só entram campos conhecidos e do tipo certo", () => {
  expect(cleanProgress({ xp: { level: 2 }, token: "x", muted: true, history: [], stats: null }))
    .toEqual({ xp: { level: 2 } });
  expect(cleanProgress("lixo")).toEqual({});
  expect(cleanProgress(null)).toEqual({});
});

test("reconhece quem ainda não tem o que perder", () => {
  expect(hasProgress(NEW)).toBe(false);
  expect(hasProgress({})).toBe(false);
  expect(hasProgress(A)).toBe(true);
  expect(hasProgress({ inventory: { capuz: 1 } })).toBe(true);
});
