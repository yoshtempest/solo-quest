import type { BossConfig } from "./types";
import { BOSS_SPRITES } from "./sprites";
import { DANIEL_MISSIONS } from "@/core/constants/missions/daniel";

export const DANIEL: BossConfig = {
  id: "daniel",
  name: "Daniel",
  title: "o Impecável",
  sprite: BOSS_SPRITES.daniel,
  missions: DANIEL_MISSIONS
};