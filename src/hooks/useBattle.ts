import { useState } from "react";
import type { BossMission } from "@/core/constants/missions/types";
import type { Potion } from "@/core/constants/items";
import { getPotionHeal, rollCounterAttack } from "@/core/utils/combat";
import { playSound } from "@/services/sound";
import { usePlayer } from "@/hooks/usePlayer";

type Params = {
    missions: BossMission[];
    enemyName: string;
    enemyAttack: number;
    /** A recompensa de hoje já foi recebida: a luta vale só como treino. */
    rewardClaimed: boolean;
    onVictory: () => void;
};

/**
 * Cada missão concluída é um golpe; concluir todas derrota o inimigo.
 * Enquanto está de pé, ele revida cada golpe. Sem vida, o jogador recomeça a luta.
 */
export function useBattle({ missions, enemyName, enemyAttack, rewardClaimed, onVictory }: Params) {
    const { combat, inventory, consumeItem } = usePlayer();
    const [completedIds, setCompletedIds] = useState<number[]>([]);
    const [damageTaken, setDamageTaken] = useState(0);
    const [log, setLog] = useState(
        rewardClaimed
            ? "Treino livre: a recompensa de hoje já é sua"
            : "Conclua uma missão para atacar"
    );

    const playerHp = Math.max(combat.maxHp - damageTaken, 0);
    const isPlayerDefeated = playerHp === 0;

    function completeMission(id: number) {
        if (isPlayerDefeated || completedIds.includes(id)) return;

        const updated = [...completedIds, id];
        setCompletedIds(updated);

        if (updated.length === missions.length) {
            setLog(`${enemyName} foi derrotado!`);
            playSound("victory");
            onVictory();
            return;
        }

        const counter = rollCounterAttack(enemyAttack, combat, updated.length);
        const falls = counter.type === "hit" && counter.damage >= playerHp;
        playSound(falls ? "defeat" : counter.type === "crit" ? "crit" : "hit");

        if (counter.type === "crit") {
            setLog(`Golpe crítico! ${enemyName} ficou atordoado`);
        } else if (counter.type === "dodge") {
            setLog(`Você esquivou do ataque de ${enemyName}`);
        } else {
            setDamageTaken(damageTaken + counter.damage);
            setLog(
                falls
                    ? `${enemyName} derrubou você`
                    : `${enemyName} revidou: -${counter.damage} de vida`
            );
        }
    }

    const isEnemyDefeated = completedIds.length === missions.length;
    const canHeal = damageTaken > 0 && !isPlayerDefeated && !isEnemyDefeated;

    function drinkPotion(potion: Potion) {
        if (!canHeal || !inventory[potion.id]) return;
        const healed = Math.min(getPotionHeal(potion.heal, combat), damageTaken);
        consumeItem(potion.id);
        setDamageTaken(damageTaken - healed);
        setLog(`${potion.name}: +${healed} de vida`);
    }

    function retry() {
        setCompletedIds([]);
        setDamageTaken(0);
        setLog("Você se levantou. O inimigo também recuperou o fôlego");
    }

    return {
        completedIds,
        completeMission,
        enemyHpPercent: 100 - (completedIds.length / missions.length) * 100,
        playerHp,
        playerMaxHp: combat.maxHp,
        isPlayerDefeated,
        canHeal,
        drinkPotion,
        log,
        retry,
    };
}

export type Battle = ReturnType<typeof useBattle>;
