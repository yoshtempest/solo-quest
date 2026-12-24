import { addDays } from "@/core/utils/date";

export type Streak = {
  days: number;
  /** Último dia (YYYY-MM-DD) em que o jogador treinou. */
  lastDate: string | null;
};

/** Ofensiva em vigor hoje: zera assim que um dia inteiro passa sem treino. */
export function getStreak({ days, lastDate }: Streak, today: string) {
  if (!lastDate) return 0;
  return addDays(lastDate, 1) >= today ? days : 0;
}

/** Conta o treino de hoje, uma vez por dia. */
export function trainToday(streak: Streak, today: string): Streak {
  if (streak.lastDate === today) return streak;
  return { days: getStreak(streak, today) + 1, lastDate: today };
}
