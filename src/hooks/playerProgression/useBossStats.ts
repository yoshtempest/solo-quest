import { usePersistentState } from "@/hooks/usePersistentState";

export function useBossStats() {
  const [bossesDefeated, setBossesDefeated] = usePersistentState("bossesDefeated", 0);

  function onBossDefeated() {
    setBossesDefeated(prev => prev + 1);
  }

  return {
    bossesDefeated,
    onBossDefeated
  };
}
