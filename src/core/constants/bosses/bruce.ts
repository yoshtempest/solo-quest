import type { BossConfig } from "./types";
import { BOSS_SPRITES } from "./sprites";
import { BRUCE_MISSIONS } from "@/core/constants/missions/bruce";

export const BRUCE: BossConfig = {
  id: "bruce",
  name: "Bruce",
  title: "a Lenda",
  sprite: BOSS_SPRITES.bruce,
  missions: BRUCE_MISSIONS
};