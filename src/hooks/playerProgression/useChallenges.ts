import { climb, fall, INITIAL_TOWER, type Tower } from "@/core/utils/tower";
import { usePersistentState } from "@/hooks/usePersistentState";

/** Desafios fora da campanha. */
export function useChallenges() {
  const [eventsWon, setEventsWon] = usePersistentState<string[]>("eventsWon", []);

  const [tower, setTower] = usePersistentState<Tower>("tower", INITIAL_TOWER);

  /** Devolve false se este evento já tinha sido vencido. */
  function winEvent(id: string) {
    if (eventsWon.includes(id)) return false;
    setEventsWon([...eventsWon, id]);
    return true;
  }

  const climbTower = (floor: number) => setTower(prev => climb(prev, floor));
  const fallFromTower = () => setTower(fall);

  return { eventsWon, winEvent, tower, climbTower, fallFromTower };
}
