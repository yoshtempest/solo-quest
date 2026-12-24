import { BATTLES_PER_CHAPTER, CHAPTERS } from "@/core/constants/campaign/chapters";
import { CAMPAIGN_MODES } from "@/core/constants/campaign/modes";
import { getItem } from "@/core/constants/items";
import { sumDays, type History } from "@/core/utils/history";

/** Resumo do progresso, usado para avaliar as conquistas. */
export type Journey = {
  battlesWon: number;
  chaptersWon: number;
  nightmaresWon: number;
  streak: number;
  level: number;
  slotsFilled: number;
  legendaries: number;
  equipmentOwned: number;
  bestUpgrade: number;
  eventsWon: number;
  towerBest: number;
  missions: number;
  reps: number;
  km: number;
  hours: number;
};

type Progress = {
  /** Quantos modos já foram vencidos em cada batalha. */
  modesWon: (battle: number) => number;
  offensiveDays: number;
  level: number;
  inventory: Record<string, number>;
  equipped: Record<string, string | undefined>;
  upgrades: Record<string, number>;
  history: History;
  eventsWon: string[];
  tower: { best: number };
};

export function getJourney({
  modesWon, offensiveDays, level, inventory, equipped, upgrades, history, eventsWon, tower,
}: Progress): Journey {
  const battles = Array.from({ length: CHAPTERS.length * BATTLES_PER_CHAPTER }, (_, i) => modesWon(i));
  const owned = Object.keys(inventory).filter(id => inventory[id] > 0).map(getItem);
  const total = sumDays(Object.values(history));

  return {
    battlesWon: battles.filter(won => won > 0).length,
    chaptersWon: CHAPTERS.filter((_, i) => battles[(i + 1) * BATTLES_PER_CHAPTER - 1] > 0).length,
    nightmaresWon: battles.filter(won => won === CAMPAIGN_MODES.length).length,
    streak: offensiveDays,
    level,
    slotsFilled: Object.values(equipped).filter(Boolean).length,
    legendaries: owned.filter(item => item?.rarity === "lendário").length,
    equipmentOwned: owned.filter(item => item && "slot" in item).length,
    bestUpgrade: Math.max(0, ...Object.values(upgrades)),
    eventsWon: eventsWon.length,
    towerBest: tower.best,
    missions: total.missions,
    reps: total.reps,
    km: total.km,
    hours: total.seconds / 3600,
  };
}
