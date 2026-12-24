import { usePersistentState } from "@/hooks/usePersistentState";

/** Desafios fora da campanha. */
export function useChallenges() {
  const [eventsWon, setEventsWon] = usePersistentState<string[]>("eventsWon", []);

  /** Devolve false se este evento já tinha sido vencido. */
  function winEvent(id: string) {
    if (eventsWon.includes(id)) return false;
    setEventsWon([...eventsWon, id]);
    return true;
  }

  return { eventsWon, winEvent };
}
