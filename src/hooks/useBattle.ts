import { useState } from "react";
import type { BossMission } from "@/core/constants/missions/types";

type Params = {
    missions: BossMission[];
    onVictory: () => void;
};

/** Cada missão concluída é um golpe; concluir todas derrota o inimigo. */
export function useBattle({ missions, onVictory }: Params) {
    const [completedIds, setCompletedIds] = useState<number[]>([]);

    function completeMission(id: number) {
        if (completedIds.includes(id)) return;

        const updated = [...completedIds, id];
        setCompletedIds(updated);

        if (updated.length === missions.length) onVictory();
    }

    return {
        completedIds,
        completeMission,
        enemyHpPercent: 100 - (completedIds.length / missions.length) * 100,
    };
}
