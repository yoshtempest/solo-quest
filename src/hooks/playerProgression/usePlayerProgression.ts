import { INITIAL_STATS, type Stats } from "@/core/utils/stats";
import { getCombatStats } from "@/core/utils/combat";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useXp } from "./useXp";
import { useBossStats } from "./useBossStats";
import { useDailyRewards } from "./useDailyRewards";
import { useInventory } from "./useInventory";
import { useOffensiveStreak } from "./useOffensiveStreak";

export function usePlayerProgression() {
  const xp = useXp();
  const boss = useBossStats();
  const offensive = useOffensiveStreak();
  const rewards = useDailyRewards();
  const inventory = useInventory();
  const [stats, setStats] = usePersistentState<Stats>("stats", INITIAL_STATS);

  function gainXp(amount: number) {
    offensive.registerXpGain();
    xp.gainXp(amount);
  }

  return {
    ...xp,
    ...boss,
    ...offensive,
    ...inventory,
    ...rewards,
    stats,
    setStats,
    combat: getCombatStats(xp.level, stats, inventory.equipmentBonus),
    gainXp
  };
}
