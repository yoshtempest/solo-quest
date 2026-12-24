import { INITIAL_STATS, type Stats } from "@/core/utils/stats";
import { applyXpBonus, getCombatStats } from "@/core/utils/combat";
import type { Fitness } from "@/core/utils/fitness";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useXp } from "./useXp";
import { useBossStats } from "./useBossStats";
import { useDailyRewards } from "./useDailyRewards";
import { useHistory } from "./useHistory";
import { useInventory } from "./useInventory";
import { useOffensiveStreak } from "./useOffensiveStreak";

export function usePlayerProgression() {
  const xp = useXp();
  const boss = useBossStats();
  const offensive = useOffensiveStreak();
  const rewards = useDailyRewards();
  const workouts = useHistory();
  const inventory = useInventory();
  const [fitness, setFitness] = usePersistentState<Fitness | null>("fitness", null);
  const [stats, setStats] = usePersistentState<Stats>("stats", INITIAL_STATS);

  /** Aplica o bônus de INT e devolve o XP realmente recebido. */
  function gainXp(amount: number) {
    const total = applyXpBonus(amount, stats);
    offensive.registerXpGain();
    xp.gainXp(total);
    workouts.logXp(total);
    return total;
  }

  return {
    ...xp,
    ...boss,
    ...offensive,
    ...inventory,
    ...rewards,
    history: workouts.history,
    logMission: workouts.logMission,
    stats,
    setStats,
    fitness,
    setFitness,
    combat: getCombatStats(xp.level, stats, inventory.equipmentBonus),
    gainXp
  };
}
