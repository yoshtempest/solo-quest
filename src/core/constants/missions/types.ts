import type { DemoId } from "@/core/constants/demos";
import type { Unit } from "@/core/utils/goal";
import type { LucideIcon } from "lucide-react";

export type BossMission = {
  id: number;
  title: string;
  image: LucideIcon;
  demo: DemoId;
  /** Movimento antes de o jogador trocar o exercício. */
  original?: DemoId;
  total: number;
  unit: Unit;
  tasks: string[];
};
