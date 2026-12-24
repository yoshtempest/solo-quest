import type { BossConfig } from "./types";
import { BOSS_SPRITES } from "./sprites";
import { CMP_MISSIONS } from "@/core/constants/missions/cmp";

export const CMP: BossConfig = {
  id: "cmp",
  name: "CMP",
  title: "a Morte Branca",
  sprite: BOSS_SPRITES.cmp,
  missions: CMP_MISSIONS
};