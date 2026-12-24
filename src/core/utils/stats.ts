export const INITIAL_STATS = {
  STR: 1,
  INT: 1,
  SPD: 1,
  VIT: 1,
  BST: 1,
  CMB: 1,
  FLX: 1,
};

export type Stats = typeof INITIAL_STATS;

/** Efeito de cada ponto, mostrado no perfil. As contas ficam em combat.ts. */
export const STAT_EFFECT: Record<keyof Stats, string> = {
  STR: "+1% de crítico",
  INT: "+2% de XP",
  SPD: "+1% de esquiva",
  VIT: "+10 de vida",
  BST: "+5% de cura das poções",
  CMB: "+1% de crítico por golpe dado",
  FLX: "-1% de dano sofrido",
};

export function canIncrease(
  spentPoints: number,
  availablePoints: number
) {
  return spentPoints < availablePoints;
}

export function canDecrease(
  statKey: keyof Stats,
  tempStats: Stats,
  baseStats: Stats,
  spentPoints: number
) {
  return (
    spentPoints > 0 &&
    tempStats[statKey] > baseStats[statKey]
  );
}
