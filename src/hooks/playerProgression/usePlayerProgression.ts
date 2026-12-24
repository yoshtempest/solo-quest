import { INITIAL_STATS, type Stats } from "@/core/utils/stats";
import { applyXpBonus, getCombatStats } from "@/core/utils/combat";
import type { Swaps } from "@/core/constants/alternatives";
import type { DemoId } from "@/core/constants/demos";
import { adaptMissions, type Fitness } from "@/core/utils/fitness";
import type { Unit } from "@/core/utils/goal";
import { swapExercises } from "@/core/utils/swap";
import { sumDays } from "@/core/utils/history";
import {
  adjustVolume, INITIAL_VOLUME, shouldAskVolume, type Feeling, type Volume,
} from "@/core/utils/volume";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useXp } from "./useXp";
import { useBossStats } from "./useBossStats";
import { useChallenges } from "./useChallenges";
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
  const challenges = useChallenges();
  const workouts = useHistory();
  const inventory = useInventory();
  const [fitness, setFitness] = usePersistentState<Fitness | null>("fitness", null);
  const [stats, setStats] = usePersistentState<Stats>("stats", INITIAL_STATS);

  const [volume, setVolume] = usePersistentState<Volume>("volume", INITIAL_VOLUME);
  const missionsDone = sumDays(Object.values(workouts.history)).missions;
  const [swaps, setSwaps] = usePersistentState<Swaps>("swaps", {});

  /** Missões como este jogador deve vê-las: com as trocas e no volume do condicionamento. */
  function prepareMissions<T extends PlannedMission>(
    missions: T[],
    kind?: "volume" | "campaign",
    factor = 1
  ) {
    return adaptMissions(swapExercises(missions, swaps), fitness, kind, factor * volume.factor);
  }

  /** Condicionamento novo recomeça o ajuste do zero. */
  function chooseFitness(next: Fitness) {
    setFitness(next);
    if (next !== fitness) setVolume({ factor: 1, askedAt: missionsDone });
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
    ...challenges,
    history: workouts.history,
    logMission: workouts.logMission,
    stats,
    setStats,
    fitness,
    setFitness: chooseFitness,
    volumeFactor: volume.factor,
    isVolumeDue: shouldAskVolume(volume, missionsDone),
    rateVolume: (feeling: Feeling) => setVolume(adjustVolume(volume, feeling, missionsDone)),
    prepareMissions,
    swapExercise,
    combat: getCombatStats(xp.level, stats, inventory.equipmentBonus),
    gainXp
  };
}
