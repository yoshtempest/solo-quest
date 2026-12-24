import { addDays, parseDateKey } from "@/core/utils/date";

export const MAX_REST_DAYS = 3;

export type Streak = {
  days: number;
  /** Último dia (YYYY-MM-DD) em que o jogador treinou. */
  lastDate: string | null;
};

/** Dias da semana em que não treinar não quebra a ofensiva. */
export type Rest = {
  /** 0 = domingo ... 6 = sábado. */
  days: number[];
  /** Até este dia a ofensiva já foi conferida, com a escolha que valia na época. */
  checkedUntil?: string;
};

export const NO_REST: Rest = { days: [] };

export const isRestDay = (rest: Rest, day: string) => rest.days.includes(parseDateKey(day).getDay());

/** Ofensiva em vigor hoje: zera assim que passa um dia sem treino que não era de descanso. */
export function getStreak({ days, lastDate }: Streak, rest: Rest, today: string) {
  if (!lastDate) return 0;
  const { checkedUntil = lastDate } = rest;
  let day = addDays(checkedUntil > lastDate ? checkedUntil : lastDate, 1);
  for (; day < today; day = addDays(day, 1)) {
    if (!isRestDay(rest, day)) return 0;
  }
  return days;
}

/** Conta o treino de hoje, uma vez por dia. Treinar em dia de descanso também conta. */
export function trainToday(streak: Streak, rest: Rest, today: string): Streak {
  if (streak.lastDate === today) return streak;
  return { days: getStreak(streak, rest, today) + 1, lastDate: today };
}

/**
 * Marca ou desmarca um dia de descanso. A escolha nova só vale de hoje em diante:
 * não recupera uma ofensiva já perdida nem derruba uma que estava em dia.
 */
export function toggleRestDay(streak: Streak, rest: Rest, weekday: number, today: string) {
  const isMarked = rest.days.includes(weekday);
  if (!isMarked && rest.days.length >= MAX_REST_DAYS) return { streak, rest };
  return {
    streak: getStreak(streak, rest, today) > 0 ? streak : { days: 0, lastDate: null },
    rest: {
      days: isMarked ? rest.days.filter(day => day !== weekday) : [...rest.days, weekday].sort(),
      checkedUntil: addDays(today, -1),
    },
  };
}
