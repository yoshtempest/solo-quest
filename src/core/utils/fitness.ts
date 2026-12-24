import type { Unit } from "@/core/utils/goal";

export const FITNESS_LEVELS = [
  { id: "iniciante", name: "Iniciante", hint: "Estou começando ou voltando a treinar", volume: 0.3, campaign: 0.7 },
  { id: "intermediario", name: "Intermediário", hint: "Treino algumas vezes por semana", volume: 0.6, campaign: 1 },
  { id: "avancado", name: "Avançado", hint: "Treino pesado e com frequência", volume: 1, campaign: 1.3 },
] as const;

export type Fitness = (typeof FITNESS_LEVELS)[number]["id"];

// menor meta e arredondamento que ainda fazem sentido em cada unidade
const ROUNDING: Record<Unit, number> = { rep: 1, sec: 5, min: 1, h: 0.5, km: 0.5 };

function scale(total: number, unit: Unit, factor: number) {
  const step = unit === "rep" && total * factor > 20 ? 5 : ROUNDING[unit];
  return Math.max(Math.round((total * factor) / step) * step, step);
}

/** Ajusta o volume das missões ao condicionamento. Sem resposta, vale o de iniciante. */
export function adaptMissions<T extends { total: number; unit: Unit }>(
  missions: T[],
  fitness: Fitness | null,
  kind: "volume" | "campaign" = "volume",
  /** Volume extra da dificuldade. */
  factor = 1
): T[] {
  const level = FITNESS_LEVELS.find(({ id }) => id === fitness) ?? FITNESS_LEVELS[0];
  return missions.map(mission => ({
    ...mission,
    total: scale(mission.total, mission.unit, level[kind] * factor),
  }));
}
