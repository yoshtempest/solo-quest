import { expect, test } from "vitest";
import { adjustVolume, INITIAL_VOLUME, shouldAskVolume } from "./volume";

test("pergunta a cada 20 missões, contando da última resposta", () => {
  expect(shouldAskVolume(INITIAL_VOLUME, 19)).toBe(false);
  expect(shouldAskVolume(INITIAL_VOLUME, 20)).toBe(true);
  expect(shouldAskVolume({ factor: 1, askedAt: 20 }, 39)).toBe(false);
});

test("a resposta muda o volume em 10%, dentro dos limites", () => {
  expect(adjustVolume(INITIAL_VOLUME, "facil", 20)).toEqual({ factor: 1.1, askedAt: 20 });
  expect(adjustVolume(INITIAL_VOLUME, "certo", 20).factor).toBe(1);
  expect(adjustVolume({ factor: 0.5, askedAt: 0 }, "pesado", 20).factor).toBe(0.5);
  expect(adjustVolume({ factor: 2, askedAt: 0 }, "facil", 20).factor).toBe(2);
});
