import { ALTERNATIVES, type Swaps } from "@/core/constants/alternatives";
import type { DemoId } from "@/core/constants/demos";
import type { Unit } from "@/core/utils/goal";

type Exercise = {
  title: string;
  demo: DemoId;
  total: number;
  unit: Unit;
  tasks: string[];
  /** Movimento antes da troca. */
  original?: DemoId;
};

export function getAlternatives(demo: DemoId, unit: Unit) {
  return (ALTERNATIVES[demo] ?? []).filter(({ units }) => !units || units.includes(unit));
}

/** Aplica as trocas do jogador. O id e a medida da missão não mudam. */
export function swapExercises<T extends Exercise>(missions: T[], swaps: Swaps): T[] {
  return missions.map(mission => {
    const chosen = getAlternatives(mission.demo, mission.unit).find(({ id }) => id === swaps[mission.demo]);
    if (!chosen) return mission;
    const { title, demo, tasks, factor = 1 } = chosen;
    return { ...mission, title, demo, tasks, total: mission.total * factor, original: mission.demo };
  });
}
