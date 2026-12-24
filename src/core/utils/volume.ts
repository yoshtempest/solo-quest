/** Ajuste pessoal do volume, sobre o do condicionamento. */
export type Volume = {
  factor: number;
  /** Total de missões concluídas quando o jogador respondeu pela última vez. */
  askedAt: number;
};

export const INITIAL_VOLUME: Volume = { factor: 1, askedAt: 0 };

/** Missões entre uma pergunta e outra: cerca de uma semana de treino. */
const ASK_EVERY = 20;
const MIN = 0.5;
const MAX = 2;

export type Feeling = "facil" | "certo" | "pesado";
const STEP: Record<Feeling, number> = { facil: 0.1, certo: 0, pesado: -0.1 };

export const shouldAskVolume = (volume: Volume, missions: number) => missions - volume.askedAt >= ASK_EVERY;

export function adjustVolume({ factor }: Volume, feeling: Feeling, missions: number): Volume {
  const next = Math.min(Math.max(factor + STEP[feeling], MIN), MAX);
  return { factor: Math.round(next * 10) / 10, askedAt: missions };
}
