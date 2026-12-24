import type { ReactNode } from "react";
import type { Difficulty } from "@/core/constants/difficulty";
import { BossProgressionContext, type BossProgress } from "@/hooks/useBossProgressionContext";
import { usePersistentState } from "@/hooks/usePersistentState";

export function BossProgressionProvider({ children }: { children: ReactNode }) {
    const [progress, setProgress] = usePersistentState<BossProgress>("bossProgress", {});

    function completeDifficulty(bossId: string, difficulty: Difficulty) {
        setProgress(prev => ({
            ...prev,
            [bossId]: {
                ...prev[bossId],
                [difficulty]: true
            }
        }));
    }

    function isDifficultyCompleted(bossId: string, difficulty: Difficulty) {
        return Boolean(progress[bossId]?.[difficulty]);
    }

    return (
        <BossProgressionContext.Provider
            value={{
                progress,
                completeDifficulty,
                isDifficultyCompleted
            }}
        >
            {children}
        </BossProgressionContext.Provider>
    );
}
