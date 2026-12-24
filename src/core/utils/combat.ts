import type { Bonus } from "@/core/constants/items";
import type { Stats } from "@/core/utils/stats";

export type CombatStats = {
  maxHp: number;
  /** Dano reduzido de cada contra-ataque. */
  defense: number;
  /** Chance, em %, de atordoar o inimigo e não sofrer contra-ataque. */
  crit: number;
  /** Chance, em %, de esquivar do contra-ataque. */
  dodge: number;
};

export type CounterAttack =
  | { type: "crit" }
  | { type: "dodge" }
  | { type: "hit"; damage: number };

const MAX_CRIT = 50;
const MAX_DODGE = 40;

export function getCombatStats(level: number, stats: Stats, bonus: Required<Bonus>): CombatStats {
  return {
    maxHp: 100 + (level - 1) * 5 + (stats.VIT - 1) * 10 + bonus.maxHp,
    defense: bonus.defense,
    crit: Math.min(5 + (stats.STR - 1) + bonus.crit, MAX_CRIT),
    dodge: Math.min(5 + (stats.SPD - 1) + bonus.dodge, MAX_DODGE),
  };
}

/** Reação do inimigo a um golpe que não o derrotou. */
export function rollCounterAttack(attack: number, player: CombatStats): CounterAttack {
  if (Math.random() * 100 < player.crit) return { type: "crit" };
  if (Math.random() * 100 < player.dodge) return { type: "dodge" };

  const roll = attack * (0.85 + Math.random() * 0.3);
  return { type: "hit", damage: Math.max(1, Math.round(roll - player.defense)) };
}
