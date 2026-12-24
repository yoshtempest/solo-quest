import { applyLevelUp } from "@/core/utils/levelUp";
import { getXpToNextLevel } from "@/core/utils/xp";
import { getRankByLevel } from "@/core/utils/rank";
import { usePersistentState } from "@/hooks/usePersistentState";
import { usePopup } from "../usePoppup";

const INITIAL_XP = {
  level: 1,
  currentXp: 0,
  pendingXp: 0,
  availablePoints: 0,
};

export function useXp() {
  const poppup = usePopup();
  const [state, setState] = usePersistentState("xp", INITIAL_XP);
  const { level, currentXp, pendingXp, availablePoints } = state;

  const rank = getRankByLevel(level);
  const totalXpForLevel = getXpToNextLevel(level);
  const xpToNextLevel = Math.max(totalXpForLevel - currentXp, 0);
  const xpPercent = Math.min((currentXp / totalXpForLevel) * 100, 100);

  function gainXp(amount: number) {
    if (amount <= 0) return;
    setState(prev => ({ ...prev, pendingXp: prev.pendingXp + amount }));
  }

  // o XP ganho só é aplicado na Home, onde o jogador vê a barra subir
  function consumePendingXp() {
    if (pendingXp <= 0) return;

    const result = applyLevelUp(level, currentXp + pendingXp);
    const gainedLevels = result.level - level;

    setState(prev => ({
      ...result,
      pendingXp: 0,
      availablePoints: prev.availablePoints + gainedLevels,
    }));

    if (gainedLevels > 0) {
      poppup.open(
        `Você subiu para o nível ${String(result.level).padStart(2, "0")}!`,
        1
      );
    }

    const newRank = getRankByLevel(result.level);
    if (newRank !== rank) {
      poppup.open(`Novo ranque alcançado: ${newRank}!`, 2);
    }
  }

  function formatLevel() {
    return String(level).padStart(2, "0");
  }

  function spendPoints(amount: number) {
    setState(prev => ({
      ...prev,
      availablePoints: Math.max(prev.availablePoints - amount, 0),
    }));
  }

  return {
    level,
    rank,
    currentXp,
    xpToNextLevel,
    xpPercent,
    pendingXp,
    availablePoints,
    formatLevel,
    gainXp,
    consumePendingXp,
    spendPoints,
    poppup
  };
}
