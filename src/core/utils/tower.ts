import { CHAPTERS, type Enemy } from "@/core/constants/campaign/chapters";

export type Tower = {
  /** Andar em que o jogador está. */
  floor: number;
  /** Andar mais alto já vencido. */
  best: number;
};

export const INITIAL_TOWER: Tower = { floor: 1, best: 0 };

/** A cada 10 andares há um chefe; vencê-lo guarda a subida até ali. */
export const FLOORS_PER_STAGE = 10;
const MAX_VOLUME = 3;

const BOSSES = CHAPTERS.map(chapter => chapter.enemies[chapter.enemies.length - 1]);
const COMMON = CHAPTERS.flatMap(chapter => chapter.enemies.slice(0, -1));

export function getFloor(floor: number) {
  const isBoss = floor % FLOORS_PER_STAGE === 0;
  // de 7 em 7, a lista toda aparece antes de repetir, sem vizinhos seguidos
  const enemy: Enemy = isBoss
    ? BOSSES[(floor / FLOORS_PER_STAGE - 1) % BOSSES.length]
    : COMMON[(floor * 7) % COMMON.length];

  return {
    enemy,
    isBoss,
    /** O volume para de crescer; daí em diante só o ataque aumenta. */
    volume: Math.min(1.5 + (floor - 1) * 0.03, MAX_VOLUME),
    attack: Math.round((40 + floor * 2) * (isBoss ? 1.3 : 1)),
    xp: Math.min(60 + floor * 2, 200) * (isBoss ? 2 : 1),
    coins: isBoss ? 60 : 15,
    /** Nível do item deixado pelo inimigo. */
    tier: Math.min(1 + Math.floor(floor / 20), 4),
  };
}

/** Primeiro andar do trecho: é para lá que o jogador volta ao cair. */
export const getCheckpoint = (floor: number) =>
  Math.floor((floor - 1) / FLOORS_PER_STAGE) * FLOORS_PER_STAGE + 1;

export const climb = ({ best }: Tower, floor: number): Tower => ({ floor: floor + 1, best: Math.max(best, floor) });
export const fall = (tower: Tower): Tower => ({ ...tower, floor: getCheckpoint(tower.floor) });
