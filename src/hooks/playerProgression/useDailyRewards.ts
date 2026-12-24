import { getTodayKey } from "@/core/utils/date";
import { usePersistentState } from "@/hooks/usePersistentState";

/** Cada luta (chefão + dificuldade, batalha + modo) dá recompensa uma vez por dia. */
export function useDailyRewards() {
  const [claimed, setClaimed] = usePersistentState("dailyRewards", { day: "", fights: [] as string[] });
  const today = getTodayKey();
  const fights = claimed.day === today ? claimed.fights : [];

  const isRewardClaimed = (fight: string) => fights.includes(fight);

  /** Devolve false se a recompensa de hoje já tinha sido recebida. */
  function claimReward(fight: string) {
    if (isRewardClaimed(fight)) return false;
    setClaimed({ day: today, fights: [...fights, fight] });
    return true;
  }

  return { isRewardClaimed, claimReward };
}
