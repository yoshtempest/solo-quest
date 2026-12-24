import { expect, test } from "vitest";
import { ACHIEVEMENTS } from "@/core/constants/achievements";
import { getJourney } from "./journey";

const NEW_PLAYER = {
  modesWon: () => 0, offensiveDays: 0, level: 1, inventory: {}, equipped: {}, upgrades: {}, history: {}, eventsWon: [], tower: { best: 0 },
};
const achieved = (changes = {}) => {
  const journey = getJourney({ ...NEW_PLAYER, ...changes });
  return ACHIEVEMENTS.filter(item => item.progress(journey) >= item.goal).map(item => item.id);
};

test("os ids são únicos e quem começa não tem conquistas", () => {
  expect(new Set(ACHIEVEMENTS.map(item => item.id)).size).toBe(ACHIEVEMENTS.length);
  expect(achieved()).toEqual([]);
});

test("a campanha conta batalhas, capítulos e o Pesadelo", () => {
  expect(achieved({ modesWon: (battle: number) => (battle < 12 ? 1 : 0) }))
    .toEqual(["primeira-batalha", "capitulo-1"]);
  expect(achieved({ modesWon: () => 4 })).toContain("pesadelo");
});

test("itens gastos não contam como encontrados", () => {
  expect(achieved({ inventory: { "coroa-oca": 0 } })).toEqual([]);
  expect(achieved({ inventory: { "coroa-oca": 1 }, upgrades: { "coroa-oca": 5 } }))
    .toEqual(["lendario", "melhoria"]);
});

test("os treinos somam todos os dias do histórico", () => {
  const day = { missions: 25, reps: 2500, seconds: 18000, km: 21, xp: 0 };
  expect(achieved({ history: { "2026-01-01": day, "2026-03-01": day } }))
    .toEqual(["missoes-50", "repeticoes-5000", "distancia-42", "tempo-10h"]);
});
