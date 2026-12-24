import { afterEach, expect, test, vi } from "vitest";
import { applyXpBonus, getCombatStats, getPotionHeal, guardDamage, rollCounterAttack } from "./combat";
import { INITIAL_STATS } from "./stats";

const NO_BONUS = { maxHp: 0, defense: 0, crit: 0, dodge: 0 };
const player = (stats = {}, bonus = {}) =>
  getCombatStats(1, { ...INITIAL_STATS, ...stats }, { ...NO_BONUS, ...bonus });

// 0.5 não é crítico nem esquiva, e o dano sai exatamente na média
const roll = (value: number) => vi.spyOn(Math, "random").mockReturnValue(value);
afterEach(() => void vi.restoreAllMocks());

test("todo atributo tem efeito", () => {
  const base = player();
  expect(player({ STR: 2 }).crit).toBeGreaterThan(base.crit);
  expect(player({ SPD: 2 }).dodge).toBeGreaterThan(base.dodge);
  expect(player({ VIT: 2 }).maxHp).toBeGreaterThan(base.maxHp);
  expect(player({ CMB: 2 }).combo).toBeGreaterThan(base.combo);
  expect(player({ FLX: 2 }).resistance).toBeGreaterThan(base.resistance);
  expect(getPotionHeal(30, player({ BST: 5 }))).toBeGreaterThan(getPotionHeal(30, base));
  expect(applyXpBonus(100, { ...INITIAL_STATS, INT: 6 })).toBe(110);
});

test("defesa e resistência reduzem o dano, que nunca chega a zero", () => {
  roll(0.5);
  expect(rollCounterAttack(20, player(), 1)).toEqual({ type: "hit", damage: 20 });
  expect(rollCounterAttack(20, player({ FLX: 11 }, { defense: 5 }), 1)).toEqual({ type: "hit", damage: 13 });
  expect(rollCounterAttack(5, player({}, { defense: 99 }), 1)).toEqual({ type: "hit", damage: 1 });
});

test("o combo aumenta o crítico a cada golpe", () => {
  roll(0.2);
  const combo = player({ CMB: 9 }); // 5% + 8% por golpe
  expect(rollCounterAttack(20, combo, 1).type).not.toBe("crit");
  expect(rollCounterAttack(20, combo, 2).type).toBe("crit");
});

test("a guarda corta o dano pela metade, sem zerar", () => {
  expect(guardDamage(21)).toBe(11);
  expect(guardDamage(1)).toBe(1);
});
