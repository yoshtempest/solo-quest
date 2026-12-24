export type Unit = "rep" | "sec" | "min" | "h" | "km";

const SECONDS: Partial<Record<Unit, number>> = { sec: 1, min: 60, h: 3600 };

export function isTimed(unit: Unit) {
  return unit in SECONDS;
}

/** Meta na medida em que o progresso é contado: segundos para tempo; repetições ou km para o resto. */
export function getGoal(total: number, unit: Unit) {
  return total * (SECONDS[unit] ?? 1);
}

/** Atalhos para somar de uma vez, na mesma medida da meta. */
export function getSteps(total: number, unit: Unit): number[] {
  switch (unit) {
    case "km": return [0.5, 1];
    case "sec": return [10];
    case "min": return [60, 300];
    case "h": return [1800];
    case "rep":
      if (total <= 20) return [1, 5];
      if (total <= 100) return [5, 10];
      return [10, 50];
  }
}

export function formatStep(step: number, unit: Unit) {
  if (unit === "sec") return `${step}s`;
  if (isTimed(unit)) return `${step / 60} min`;
  return `${String(step).replace(".", ",")}${unit === "km" ? " km" : ""}`;
}

function formatClock(seconds: number) {
  const pad = (value: number) => String(value).padStart(2, "0");
  const whole = Math.floor(seconds);
  const hours = Math.floor(whole / 3600);
  const clock = `${pad(Math.floor((whole % 3600) / 60))}:${pad(whole % 60)}`;
  return hours > 0 ? `${hours}:${clock}` : clock;
}

export function formatProgress(value: number, total: number, unit: Unit) {
  if (isTimed(unit)) return `${formatClock(value)}/${formatClock(getGoal(total, unit))}`;
  return `${String(value).replace(".", ",")}/${total} ${unit}`;
}
