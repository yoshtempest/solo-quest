import type { BossMission } from "@/core/constants/missions/types";

export type BossConfig = {
  id: string;
  name: string;
  title: string;
  /** Pixel art de 16x16. */
  sprite: string;
  missions: BossMission[];
};
