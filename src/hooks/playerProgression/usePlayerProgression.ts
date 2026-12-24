import { INITIAL_STATS, type Stats } from "@/core/utils/stats";
import { applyXpBonus, getCombatStats } from "@/core/utils/combat";
import type { Swaps } from "@/core/constants/alternatives";
import type { DemoId } from "@/core/constants/demos";
import { adaptMissions, type Fitness } from "@/core/utils/fitness";
import type { Unit } from "@/core/utils/goal";
import { swapExercises } from "@/core/utils/swap";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useXp } from "./useXp";
import { useBossStats } from "./useBossStats";
import { useDailyRewards } from "./useDailyRewards";
import { useHistory } from "./useHistory";
import { useInventory } from "./useInventory";
import { useOffensiveStreak } from "./useOffensiveStreak";

type PlannedMission = { title: string; demo: DemoId; total: number; unit: Unit; tasks: string[]; original?: DemoId };

export function usePlayerProgression() {
  const xp = useXp();
  const boss = useBossStats();
  const offensive = useOffensiveStreak();
  const rewards = useDailyRewards();
  const workouts = useHistory();
  const inventory = useInventory();
  const [fitness, setFitness] = usePersistentState<Fitness | null>("fitness", null);
  const [stats, setStats] = usePersistentState<Stats>("stats", INITIAL_STATS);

  const [swaps, setSwaps] = usePersistentState<Swaps>("swaps", {});

  /** Missões como este jogador deve vê-las: com as trocas e no volume do condicionamento. */
  function prepareMissions<T extends PlannedMission>(
    missions: T[],
    ...options: [kind?: "volume" | "campaign", factor?: number]
  ) {
    return adaptMissions(swapExercises(missions, swaps), fitness, ...options);
  }

  /** Troca um movimento em todas as missões; sem `id`, volta ao original. */
  function swapExercise(demo: DemoId, id?: string) {
    setSwaps(prev => ({ ...prev, [demo]: id }));
  }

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
    prepareMissions,
    swapExercise,
    combat: getCombatStats(xp.level, stats, inventory.equipmentBonus),
    gainXp
  };
}
