import type { BossConfig } from "./types";
import { BOSS_SPRITES } from "./sprites";
import { MUSASHI_MISSIONS } from "@/core/constants/missions/musashi";

export const MUSASHI: BossConfig = {
  id: "musashi",
  name: "Musashi",
  title: "o Calmo",
  sprite: BOSS_SPRITES.musashi,
  missions: MUSASHI_MISSIONS
};
