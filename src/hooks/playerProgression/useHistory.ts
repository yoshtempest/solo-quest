import { getTodayKey } from "@/core/utils/date";
import type { Unit } from "@/core/utils/goal";
import { addToDay, missionToLog, type History } from "@/core/utils/history";
import { usePersistentState } from "@/hooks/usePersistentState";

export function useHistory() {
  const [history, setHistory] = usePersistentState<History>("history", {});

  function logMission({ total, unit }: { total: number; unit: Unit }) {
    setHistory(prev => addToDay(prev, getTodayKey(), missionToLog(total, unit)));
  }

  function logXp(xp: number) {
    setHistory(prev => addToDay(prev, getTodayKey(), { xp }));
  }

  return { history, logMission, logXp };
}
