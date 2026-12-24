import type { BossConfig } from "./types";
import image from "@/assets/leonidas.svg";
import { LEONIDAS_MISSIONS } from "@/core/constants/missions/leonidas";

export const LEONIDAS: BossConfig = {
  id: "leonidas",
  name: "Leônidas",
  title: "o Guerreiro",
  image,
  missions: LEONIDAS_MISSIONS
};
