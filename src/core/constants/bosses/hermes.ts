import type { BossConfig } from "./types";
import { BOSS_SPRITES } from "./sprites";
import { HERMES_MISSIONS } from "@/core/constants/missions/hermes";

export const HERMES: BossConfig = {
  id: "hermes",
  name: "Hermes",
  title: "o Mensageiro",
  sprite: BOSS_SPRITES.hermes,
  missions: HERMES_MISSIONS
};