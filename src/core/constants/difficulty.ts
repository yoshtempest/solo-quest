export const DIFFICULTY_ORDER = [
    "Fácil",
    "Médio",
    "Difícil",
    "Insano",
    "Impossível"
] as const;

export type Difficulty = typeof DIFFICULTY_ORDER[number];

export const DIFFICULTY_LEVEL: Record<Difficulty, number> = {
    Fácil: 10,
    Médio: 25,
    Difícil: 50,
    Insano: 75,
    Impossível: 99
};

/** Volume dos exercícios em cada dificuldade. */
export const DIFFICULTY_VOLUME: Record<Difficulty, number> = {
    Fácil: 1,
    Médio: 1.25,
    Difícil: 1.5,
    Insano: 2,
    Impossível: 2.5
};

/** Dano médio de cada contra-ataque do chefão. */
export const DIFFICULTY_ATTACK: Record<Difficulty, number> = {
    Fácil: 20,
    Médio: 35,
    Difícil: 55,
    Insano: 75,
    Impossível: 100
};
