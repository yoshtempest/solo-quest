import { useState } from "react";
import { getTodayKey } from "@/core/utils/date";
import {
  getStreak, isRestDay, NO_REST, toggleRestDay, trainToday, type Rest, type Streak,
} from "@/core/utils/streak";
import { usePersistentState } from "@/hooks/usePersistentState";

// chaves anteriores ao prefixo "soloquest:", mantidas para quem já jogava
const read = (): Streak => ({
  days: Number(localStorage.getItem("offensiveDays")) || 0,
  lastDate: localStorage.getItem("lastXpDate") || null,
});

export function useOffensiveStreak() {
  const [streak, setStreak] = useState(read);
  const [rest, setRest] = usePersistentState<Rest>("rest", NO_REST);
  const today = getTodayKey();

  function save(next: Streak) {
    setStreak(next);
    localStorage.setItem("offensiveDays", String(next.days));
    localStorage.setItem("lastXpDate", next.lastDate ?? "");
  }

  function changeRestDay(weekday: number) {
    const next = toggleRestDay(streak, rest, weekday, today);
    save(next.streak);
    setRest(next.rest);
  }

  return {
    offensiveDays: getStreak(streak, rest, today),
    registerXpGain: () => save(trainToday(streak, rest, today)),
    restDays: rest.days,
    isRestToday: isRestDay(rest, today),
    changeRestDay,
  };
}
