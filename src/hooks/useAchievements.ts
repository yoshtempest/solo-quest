import { createContext, useContext, useEffect } from "react";
import { ACHIEVEMENTS } from "@/core/constants/achievements";
import { getJourney } from "@/core/utils/journey";
import { useCampaign } from "@/hooks/useCampaign";
import { usePersistentState } from "@/hooks/usePersistentState";
import { usePlayer } from "@/hooks/usePlayer";
import { usePopup } from "@/hooks/usePoppup";

/** Conquista ganha é para sempre, mesmo que a ofensiva acabe ou o item seja gasto. */
export function useAchievementsProgress() {
  const { open } = usePopup();
  const { modesWon } = useCampaign();
  const player = usePlayer();
  const [saved, setSaved] = usePersistentState<string[] | null>("achievements", null);

  const journey = getJourney({ ...player, modesWon });
  const earned = ACHIEVEMENTS
    .filter(item => saved?.includes(item.id) || item.progress(journey) >= item.goal)
    .map(item => item.id);
  const hasNew = saved === null || earned.length > saved.length;

  useEffect(() => {
    if (!hasNew) return;
    setSaved(earned);
    // quem já jogava antes das conquistas existirem não recebe uma fila de avisos
    if (saved === null) return;
    for (const { id, name } of ACHIEVEMENTS) {
      if (earned.includes(id) && !saved.includes(id)) open(`Conquista: ${name}!`, 5);
    }
  }, [hasNew, earned, saved, setSaved, open]);

  return { journey, isEarned: (id: string) => earned.includes(id), earnedCount: earned.length };
}

export const AchievementsContext = createContext<ReturnType<typeof useAchievementsProgress> | null>(null);

export function useAchievements() {
  const context = useContext(AchievementsContext);
  if (!context) {
    throw new Error("useAchievements deve ser usado dentro de AchievementsProvider");
  }
  return context;
}
