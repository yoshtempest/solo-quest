import type { BossConfig } from "./types";
import { BOSS_SPRITES } from "./sprites";
import { LEONIDAS_MISSIONS } from "@/core/constants/missions/leonidas";

export const LEONIDAS: BossConfig = {
  id: "leonidas",
  name: "Leônidas",
  title: "o Guerreiro",
  sprite: BOSS_SPRITES.leonidas,
  missions: LEONIDAS_MISSIONS
};
