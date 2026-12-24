import { useState } from "react";
import { getTodayKey } from "@/core/utils/date";
import { getStreak, trainToday, type Streak } from "@/core/utils/streak";

// chaves anteriores ao prefixo "soloquest:", mantidas para quem já jogava
const read = (): Streak => ({
  days: Number(localStorage.getItem("offensiveDays")) || 0,
  lastDate: localStorage.getItem("lastXpDate"),
});

export function useOffensiveStreak() {
  const [streak, setStreak] = useState(read);

  function registerXpGain() {
    const next = trainToday(streak, getTodayKey());
    setStreak(next);
    localStorage.setItem("offensiveDays", String(next.days));
    localStorage.setItem("lastXpDate", next.lastDate ?? "");
  }

  return { offensiveDays: getStreak(streak, getTodayKey()), registerXpGain };
}
