import { useState } from "react";
import { canDecrease, canIncrease } from "@/core/utils/stats";
import type { Stats } from "@/core/utils/stats";
import { usePlayer } from "@/hooks/usePlayer";

export function useStatsAllocation() {
  const { availablePoints, spendPoints, stats, setStats } = usePlayer();

  const [tempStats, setTempStats] = useState<Stats>(stats);
  const [spentPoints, setSpentPoints] = useState(0);

  function increase(statKey: keyof Stats) {
    if (!canIncrease(spentPoints, availablePoints)) return;

    setTempStats(prev => ({
      ...prev,
      [statKey]: prev[statKey] + 1
    }));

    setSpentPoints(prev => prev + 1);
  }

  function decrease(statKey: keyof Stats) {
    if (!canDecrease(statKey, tempStats, stats, spentPoints)) return;

    setTempStats(prev => ({
      ...prev,
      [statKey]: prev[statKey] - 1
    }));

    setSpentPoints(prev => prev - 1);
  }

  function confirm() {
    if (spentPoints <= 0) return;
    if (spentPoints > availablePoints) return;

    setStats(tempStats);
    spendPoints(spentPoints);
    setSpentPoints(0);
  }

  return {
    baseStats: stats,
    tempStats,
    spentPoints,
    remainingPoints: availablePoints - spentPoints,
    increase,
    decrease,
    confirm,
  };
}
