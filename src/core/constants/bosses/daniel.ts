import type { BossConfig } from "./types";
import image from "@/assets/daniel.svg";
import { DANIEL_MISSIONS } from "@/core/constants/missions/daniel";

export const DANIEL: BossConfig = {
  id: "daniel",
  name: "Daniel",
  title: "o Impecável",
  image,
  missions: DANIEL_MISSIONS
};