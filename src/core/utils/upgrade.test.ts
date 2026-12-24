import { expect, test } from "vitest";
import { canUpgrade, getUpgradeCost, MAX_UPGRADE, upgradeBonus } from "./upgrade";

test("melhorar custa cada vez mais cópias, até o nível máximo", () => {
  expect(getUpgradeCost(0)).toBe(1);
  expect(getUpgradeCost(4)).toBe(5);
  expect(getUpgradeCost(MAX_UPGRADE)).toBeNull();
});

test("a última cópia nunca é gasta", () => {
  expect(canUpgrade(1, 0)).toBe(false);
  expect(canUpgrade(2, 0)).toBe(true);
  expect(canUpgrade(2, 1)).toBe(false);
  expect(canUpgrade(99, MAX_UPGRADE)).toBe(false);
});

test("todo nível aumenta todos os bônus do item, e só eles", () => {
  expect(upgradeBonus({ crit: 20, defense: 1 }, 0)).toEqual({ crit: 20, defense: 1 });
  expect(upgradeBonus({ crit: 20, defense: 1 }, 1)).toEqual({ crit: 24, defense: 2 });
  expect(upgradeBonus({ crit: 20, defense: 1 }, MAX_UPGRADE)).toEqual({ crit: 40, defense: 6 });
});
