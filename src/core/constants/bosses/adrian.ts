import type { BossConfig } from "./types";
import image from "@/assets/adrian.svg";
import { ADRIAN_MISSIONS } from "@/core/constants/missions/adrian";

export const ADRIAN: BossConfig = {
  id: "adrian",
  name: "Adrian",
  title: "o Persistente",
  image,
  missions: ADRIAN_MISSIONS
};