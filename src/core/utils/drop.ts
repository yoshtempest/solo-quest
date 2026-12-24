import { ITEMS, type Item, type Rarity } from "@/core/constants/items";

// peso de cada raridade por nível do inimigo (0 = fácil ... 4 = impossível)
const RARITY_WEIGHTS: Record<Rarity, number>[] = [
  { comum: 80, raro: 18, épico: 2, lendário: 0 },
  { comum: 60, raro: 32, épico: 7, lendário: 1 },
  { comum: 40, raro: 40, épico: 17, lendário: 3 },
  { comum: 20, raro: 42, épico: 30, lendário: 8 },
  { comum: 5, raro: 35, épico: 42, lendário: 18 },
];

const RARITIES: Rarity[] = ["comum", "raro", "épico", "lendário"];

function rollRarity(tier: number): Rarity {
  const weights = RARITY_WEIGHTS[tier];
  let roll = Math.random() * 100;
  for (const rarity of RARITIES) {
    roll -= weights[rarity];
    if (roll < 0) return rarity;
  }
  return "comum";
}

/** Chance de 50% no nível 0 até 90% no nível 4; `guaranteed` sempre dropa. */
export function rollDrop(tier: number, guaranteed = false): Item | null {
  const level = Math.min(tier, RARITY_WEIGHTS.length - 1);
  if (!guaranteed && Math.random() * 100 >= 50 + level * 10) return null;

  const rarity = rollRarity(level);
  const pool = ITEMS.filter(item => item.rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}
