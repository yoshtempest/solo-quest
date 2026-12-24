import { createContext, useContext } from "react";
import { CAMPAIGN_MODES, type CampaignModeId } from "@/core/constants/campaign/modes";
import { BATTLES_PER_CHAPTER } from "@/core/constants/campaign/chapters";
import { usePersistentState } from "@/hooks/usePersistentState";

/** Para cada batalha (índice global), quantos modos já foram vencidos em ordem. */
type Progress = Record<number, number>;

export function useCampaignProgress() {
  const [progress, setProgress] = usePersistentState<Progress>("campaign", {});

  const [seenScenes, setSeenScenes] = usePersistentState<string[]>("campaignScenes", []);

  const modesWon = (battle: number) => progress[battle] ?? 0;

  // vencer a batalha anterior, em qualquer modo, libera a próxima
  const isBattleUnlocked = (battle: number) => battle === 0 || modesWon(battle - 1) > 0;

  // cada modo precisa do anterior: Fácil → Normal → Difícil → Pesadelo
  const isModeUnlocked = (battle: number, modeId: CampaignModeId) =>
    isBattleUnlocked(battle) &&
    CAMPAIGN_MODES.findIndex(mode => mode.id === modeId) <= modesWon(battle);

  const isChapterUnlocked = (chapterIndex: number) =>
    isBattleUnlocked(chapterIndex * BATTLES_PER_CHAPTER);

  const isChapterCompleted = (chapterIndex: number) =>
    modesWon((chapterIndex + 1) * BATTLES_PER_CHAPTER - 1) > 0;

  function winBattle(battle: number, modeId: CampaignModeId) {
    const won = CAMPAIGN_MODES.findIndex(mode => mode.id === modeId) + 1;
    setProgress(prev => ({ ...prev, [battle]: Math.max(prev[battle] ?? 0, won) }));
  }

  const markSceneSeen = (title: string) =>
    setSeenScenes(prev => (prev.includes(title) ? prev : [...prev, title]));

  return {
    seenScenes,
    markSceneSeen,
    modesWon,
    isBattleUnlocked,
    isModeUnlocked,
    isChapterUnlocked,
    isChapterCompleted,
    winBattle,
  };
}

export const CampaignContext = createContext<ReturnType<typeof useCampaignProgress> | null>(null);

export function useCampaign() {
  const context = useContext(CampaignContext);
  if (!context) {
    throw new Error("useCampaign deve ser usado dentro de CampaignProvider");
  }
  return context;
}
