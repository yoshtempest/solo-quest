import type { BossConfig } from "./types";
import image from "@/assets/musashi.svg";
import { MUSASHI_MISSIONS } from "@/core/constants/missions/musashi";

export const MUSASHI: BossConfig = {
  id: "musashi",
  name: "Musashi",
  title: "o Calmo",
  image,
  missions: MUSASHI_MISSIONS
};
