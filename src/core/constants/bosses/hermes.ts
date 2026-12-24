import type { BossConfig } from "./types";
import image from "@/assets/hermes.svg";
import { HERMES_MISSIONS } from "@/core/constants/missions/hermes";

export const HERMES: BossConfig = {
  id: "hermes",
  name: "Hermes",
  title: "o Mensageiro",
  image,
  missions: HERMES_MISSIONS
};