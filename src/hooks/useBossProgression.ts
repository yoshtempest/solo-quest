import { useState } from "react";
import { DIFFICULTY_ORDER } from "@/core/constants/difficulty";
import type { Difficulty } from "@/core/constants/difficulty";
import { useBossProgressionContext } from "@/hooks/useBossProgressionContext";

export function useBossProgression(bossId: string) {
    const { completeDifficulty, isDifficultyCompleted } = useBossProgressionContext();
    const [difficulty, setDifficulty] = useState<Difficulty>("Fácil");

    // a primeira dificuldade ainda não vencida é a última liberada
    const unlockedUntil =
        DIFFICULTY_ORDER.find(d => !isDifficultyCompleted(bossId, d)) ??
        DIFFICULTY_ORDER[DIFFICULTY_ORDER.length - 1];

    /** Registra a vitória e retorna a dificuldade recém-liberada, se houver. */
    function completeCurrent(): Difficulty | undefined {
        const isNew = !isDifficultyCompleted(bossId, difficulty);
        completeDifficulty(bossId, difficulty);
        return isNew
            ? DIFFICULTY_ORDER[DIFFICULTY_ORDER.indexOf(difficulty) + 1]
            : undefined;
    }

    return {
        difficulty,
        unlockedUntil,
        setDifficulty,
        completeCurrent,
    };
}
