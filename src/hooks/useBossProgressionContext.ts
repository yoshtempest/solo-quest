import { createContext, useContext } from "react";
import type { Difficulty } from "@/core/constants/difficulty";

export type BossProgress = {
  [bossId: string]: Partial<Record<Difficulty, true>>;
};

type BossProgressionContextType = {
    progress: BossProgress;
    completeDifficulty: (bossId: string, difficulty: Difficulty) => void;
    isDifficultyCompleted(bossId: string, difficulty: Difficulty): boolean;
};

export const BossProgressionContext = createContext<BossProgressionContextType | null>(null);

export function useBossProgressionContext() {
    const context = useContext(BossProgressionContext);
    if (!context) {
        throw new Error("useBossProgressionContext must be used within BossProgressionProvider");
    }
    return context;
}
