import type { Bonus } from "@/core/constants/items";

export const MAX_UPGRADE = 5;

/** Cópias gastas para subir do nível atual ao próximo, ou null no nível máximo. */
export function getUpgradeCost(level: number) {
  return level < MAX_UPGRADE ? level + 1 : null;
}

/** A cópia em uso nunca é gasta. */
export function canUpgrade(amount: number, level: number) {
  const cost = getUpgradeCost(level);
  return cost !== null && amount - 1 >= cost;
}

/** Cada nível soma 20% de cada bônus, e no mínimo 1 ponto. */
export function upgradeBonus(bonus: Bonus, level: number): Bonus {
  return Object.fromEntries(
    Object.entries(bonus).map(([key, value]) => [
      key,
      value + Math.max(level, Math.round(value * 0.2 * level)),
    ])
  );
}
