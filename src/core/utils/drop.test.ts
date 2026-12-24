import { afterEach, expect, test, vi } from "vitest";
import { rollDrop } from "./drop";

afterEach(() => void vi.restoreAllMocks());

test("drop garantido sempre entrega um item, em qualquer nível", () => {
  for (let tier = 0; tier <= 5; tier++) {
    for (let i = 0; i < 200; i++) expect(rollDrop(tier, true)).not.toBeNull();
  }
});

test("sem sorte, o inimigo não deixa nada", () => {
  vi.spyOn(Math, "random").mockReturnValue(0.99);
  expect(rollDrop(0)).toBeNull();
});

test("inimigo fácil nunca deixa lendário", () => {
  for (let i = 0; i < 2000; i++) expect(rollDrop(0, true)?.rarity).not.toBe("lendário");
});
