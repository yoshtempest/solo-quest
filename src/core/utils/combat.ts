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
  /** Crítico extra, em %, para cada golpe já dado na luta. */
  combo: number;
  /** Parte do dano sofrido que é ignorada, em %. */
  resistance: number;
  /** Aumento, em %, da cura das poções. */
  healing: number;
};

export type CounterAttack =
  | { type: "crit" }
  | { type: "dodge" }
  | { type: "hit"; damage: number };

const MAX_CRIT = 50;
const MAX_DODGE = 40;
const MAX_COMBO = 20;
const MAX_RESISTANCE = 40;
const MAX_XP_BONUS = 100;

export function getCombatStats(level: number, stats: Stats, bonus: Required<Bonus>): CombatStats {
  return {
    maxHp: 100 + (level - 1) * 5 + (stats.VIT - 1) * 10 + bonus.maxHp,
    defense: bonus.defense,
    crit: Math.min(5 + (stats.STR - 1) + bonus.crit, MAX_CRIT),
    dodge: Math.min(5 + (stats.SPD - 1) + bonus.dodge, MAX_DODGE),
    combo: Math.min(stats.CMB - 1, MAX_COMBO),
    resistance: Math.min(stats.FLX - 1, MAX_RESISTANCE),
    healing: (stats.BST - 1) * 5,
  };
}

/** INT aumenta todo XP recebido. */
export function applyXpBonus(amount: number, stats: Stats) {
  return Math.round(amount * (1 + Math.min((stats.INT - 1) * 2, MAX_XP_BONUS) / 100));
}

export function getPotionHeal(potionPercent: number, player: CombatStats) {
  const percent = potionPercent * (1 + player.healing / 100);
  return Math.round((player.maxHp * percent) / 100);
}

/** Dano que passa pela Guarda. */
export const guardDamage = (damage: number) => Math.ceil(damage / 2);

/** Reação do inimigo a um golpe que não o derrotou. `hits` conta os golpes já dados, com este. */
export function rollCounterAttack(attack: number, player: CombatStats, hits: number): CounterAttack {
  if (Math.random() * 100 < player.crit + player.combo * hits) return { type: "crit" };
  if (Math.random() * 100 < player.dodge) return { type: "dodge" };

  const roll = attack * (0.85 + Math.random() * 0.3);
  return { type: "hit", damage: Math.max(1, Math.round(roll * (1 - player.resistance / 100) - player.defense)) };
}
