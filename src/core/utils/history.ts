import { toDateKey } from "@/core/utils/date";
import { getGoal, isTimed, type Unit } from "@/core/utils/goal";

export type DayLog = {
  missions: number;
  reps: number;
  seconds: number;
  km: number;
  xp: number;
};

/** Treinos por dia (YYYY-MM-DD). */
export type History = Record<string, DayLog>;

export const EMPTY_DAY: DayLog = { missions: 0, reps: 0, seconds: 0, km: 0, xp: 0 };

export function sumDays(days: DayLog[]): DayLog {
  return days.reduce((total, day) => ({
    missions: total.missions + day.missions,
    reps: total.reps + day.reps,
    seconds: total.seconds + day.seconds,
    km: total.km + day.km,
    xp: total.xp + day.xp,
  }), EMPTY_DAY);
}

export function addToDay(history: History, day: string, change: Partial<DayLog>): History {
  return { ...history, [day]: sumDays([history[day] ?? EMPTY_DAY, { ...EMPTY_DAY, ...change }]) };
}

export function missionToLog(total: number, unit: Unit): Partial<DayLog> {
  if (isTimed(unit)) return { missions: 1, seconds: getGoal(total, unit) };
  return unit === "km" ? { missions: 1, km: total } : { missions: 1, reps: total };
}

/** Semanas de segunda a domingo, da mais antiga para a atual. */
export function getWeeks(history: History, count: number, today = new Date()) {
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  return Array.from({ length: count }, (_, index) => {
    const start = new Date(monday);
    start.setDate(start.getDate() - 7 * (count - 1 - index));
    const days = Array.from({ length: 7 }, (_, offset) => {
      const day = new Date(start);
      day.setDate(day.getDate() + offset);
      return history[toDateKey(day)] ?? EMPTY_DAY;
    });
    return { start, ...sumDays(days) };
  });
}

/** Dias do mês precedidos por `null` até a segunda-feira, para montar o calendário. */
export function getMonthGrid(year: number, month: number): (Date | null)[] {
  const first = new Date(year, month, 1);
  const blanks = Array<null>((first.getDay() + 6) % 7).fill(null);
  const length = new Date(year, month + 1, 0).getDate();
  return [...blanks, ...Array.from({ length }, (_, i) => new Date(year, month, i + 1))];
}
