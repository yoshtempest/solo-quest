import type { SkillId } from "@/core/constants/skills";

export type SavedBattle = {
  completedIds: number[];
  damageTaken: number;
  /** Progresso das missões ainda abertas, por id. */
  progress?: Record<number, number>;
  /** Habilidade já usada nesta luta. */
  skill?: SkillId;
  /** O próximo golpe é o especial. */
  isCharged?: boolean;
};

const KEY = "soloquest:battles";

function readAll(): Record<string, SavedBattle> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

/** Luta interrompida, ou undefined se não houver. */
export function loadBattle(fight: string): SavedBattle | undefined {
  return readAll()[fight];
}

export function saveBattle(fight: string, battle: SavedBattle) {
  localStorage.setItem(KEY, JSON.stringify({ ...readAll(), [fight]: battle }));
}

export function clearBattle(fight: string) {
  const battles = readAll();
  delete battles[fight];
  localStorage.setItem(KEY, JSON.stringify(battles));
}
