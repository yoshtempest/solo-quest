import type { BossMission } from "@/core/constants/missions/types";

export type BossConfig = {
  id: string;
  name: string;
  title: string;
  image: string;
  missions: BossMission[];
};
