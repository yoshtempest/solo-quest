import type { BossConfig } from "./types";
import image from "@/assets/bruce.svg";
import { BRUCE_MISSIONS } from "@/core/constants/missions/bruce";

export const BRUCE: BossConfig = {
  id: "bruce",
  name: "Bruce",
  title: "a Lenda",
  image,
  missions: BRUCE_MISSIONS
};