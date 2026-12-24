import type { Unit } from "@/core/utils/goal";
import type { LucideIcon } from "lucide-react";

export type BossMission = {
  id: number;
  title: string;
  image: LucideIcon;
  total: number;
  unit: Unit;
  tasks: string[];
};
