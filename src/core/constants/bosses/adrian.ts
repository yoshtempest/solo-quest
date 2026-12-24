import type { BossConfig } from "./types";
import { BOSS_SPRITES } from "./sprites";
import { ADRIAN_MISSIONS } from "@/core/constants/missions/adrian";

export const ADRIAN: BossConfig = {
  id: "adrian",
  name: "Adrian",
  title: "o Persistente",
  sprite: BOSS_SPRITES.adrian,
  missions: ADRIAN_MISSIONS
};