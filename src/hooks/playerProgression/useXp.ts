import { applyLevelUp } from "@/core/utils/levelUp";
import { getXpToNextLevel } from "@/core/utils/xp";
import { getRankByLevel } from "@/core/utils/rank";
import { usePersistentState } from "@/hooks/usePersistentState";
import { usePopup } from "../usePoppup";

type XpState = {
  level: number;
  currentXp: number;
  availablePoints: number;
  pendingXp?: number;
};

const INITIAL_XP: XpState = { level: 1, currentXp: 0, availablePoints: 0 };

export function useXp() {
  const poppup = usePopup();
  const [state, setState] = usePersistentState("xp", INITIAL_XP);
  const { level, currentXp, availablePoints } = state;

  const rank = getRankByLevel(level);
  const totalXpForLevel = getXpToNextLevel(level);
  const xpToNextLevel = Math.max(totalXpForLevel - currentXp, 0);
  const xpPercent = Math.min((currentXp / totalXpForLevel) * 100, 100);

  function gainXp(amount: number) {
    // versões antigas guardavam o XP em pendingXp até a visita à Home
    const result = applyLevelUp(level, currentXp + amount + (state.pendingXp ?? 0));
    const gainedLevels = result.level - level;

    setState({ ...result, availablePoints: availablePoints + gainedLevels });

    if (gainedLevels > 0) {
      poppup.open(
        `Você subiu para o nível ${String(result.level).padStart(2, "0")}!`,
        3,
        { title: "Subiu de nível!" }
      );
    }

    const newRank = getRankByLevel(result.level);
    if (newRank !== rank) {
      poppup.open(`Novo ranque alcançado: ${newRank}!`, 3, { title: "Novo ranque!" });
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
    availablePoints,
    formatLevel,
    gainXp,
    spendPoints
  };
}
