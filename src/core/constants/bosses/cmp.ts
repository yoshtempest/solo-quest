import type { BossConfig } from "./types";
import image from "@/assets/cmp.svg";
import { CMP_MISSIONS } from "@/core/constants/missions/cmp";

export const CMP: BossConfig = {
  id: "cmp",
  name: "CMP",
  title: "a Morte Branca",
  image,
  missions: CMP_MISSIONS
};