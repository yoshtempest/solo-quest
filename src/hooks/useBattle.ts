import { useState } from "react";
import type { BossMission } from "@/core/constants/missions/types";
import type { Potion } from "@/core/constants/items";
import { getPotionHeal, rollCounterAttack } from "@/core/utils/combat";
import { getGoal } from "@/core/utils/goal";
import { clearBattle, loadBattle, saveBattle, type SavedBattle } from "@/services/savedBattles";
import { playSound } from "@/services/sound";
import { usePlayer } from "@/hooks/usePlayer";

type Params = {
    /** Identifica a luta, para retomá-la se o jogador sair no meio. */
    fight: string;
    missions: BossMission[];
    enemyName: string;
    enemyAttack: number;
    /** A recompensa de hoje já foi recebida: a luta vale só como treino. */
    rewardClaimed: boolean;
    onVictory: () => void;
};

const NEW_BATTLE: SavedBattle = { completedIds: [], damageTaken: 0 };

/**
 * Cada missão concluída é um golpe; concluir todas derrota o inimigo.
 * Enquanto está de pé, ele revida cada golpe. Sem vida, o jogador recomeça a luta.
 */
export function useBattle({
    fight, missions, enemyName, enemyAttack, rewardClaimed, onVictory,
}: Params) {
    const { combat, inventory, consumeItem, logMission } = usePlayer();
    const [saved] = useState(() => loadBattle(fight));
    const [battle, setBattle] = useState(saved ?? NEW_BATTLE);
    const [log, setLog] = useState(() => {
        if (saved) return "Você voltou à luta de onde parou";
        if (rewardClaimed) return "Treino livre: a recompensa de hoje já é sua";
        return "Conclua uma missão para atacar";
    });

    const { completedIds, damageTaken, progress = {} } = battle;
    const playerHp = Math.max(combat.maxHp - damageTaken, 0);
    const isPlayerDefeated = playerHp === 0;
    const isEnemyDefeated = completedIds.length === missions.length;

    function update(changes: Partial<SavedBattle>) {
        const next = { ...battle, ...changes };
        setBattle(next);
        saveBattle(fight, next);
    }

    function completeMission(id: number) {
        if (isPlayerDefeated || completedIds.includes(id)) return;

        const updated = [...completedIds, id];

        if (updated.length === missions.length) {
            // a vitória fica na tela, mas a próxima visita começa uma luta nova
            setBattle({ ...battle, completedIds: updated });
            clearBattle(fight);
            setLog(`${enemyName} foi derrotado!`);
            playSound("victory");
            onVictory();
            return;
        }

        const counter = rollCounterAttack(enemyAttack, combat, updated.length);
        const damage = counter.type === "hit" ? counter.damage : 0;
        const falls = damage >= playerHp;
        update({ completedIds: updated, damageTaken: damageTaken + damage });
        playSound(falls ? "defeat" : counter.type === "crit" ? "crit" : "hit");

        if (counter.type === "crit") {
            setLog(`Golpe crítico! ${enemyName} ficou atordoado`);
        } else if (counter.type === "dodge") {
            setLog(`Você esquivou do ataque de ${enemyName}`);
        } else {
            setLog(falls ? `${enemyName} derrubou você` : `${enemyName} revidou: -${damage} de vida`);
        }
    }

    /** Avança uma missão; ao atingir a meta, ela vira um golpe. */
    function setProgress(id: number, value: number) {
        const mission = missions.find(item => item.id === id);
        if (!mission || isPlayerDefeated || completedIds.includes(id)) return;
        if (value >= getGoal(mission.total, mission.unit)) {
            logMission(mission);
            completeMission(id);
        } else update({ progress: { ...progress, [id]: value } });
    }

    const canHeal = damageTaken > 0 && !isPlayerDefeated && !isEnemyDefeated;

    function drinkPotion(potion: Potion) {
        if (!canHeal || !inventory[potion.id]) return;
        const healed = Math.min(getPotionHeal(potion.heal, combat), damageTaken);
        consumeItem(potion.id);
        update({ damageTaken: damageTaken - healed });
        setLog(`${potion.name}: +${healed} de vida`);
    }

    function retry() {
        setBattle(NEW_BATTLE);
        clearBattle(fight);
        setLog("Você se levantou. O inimigo também recuperou o fôlego");
    }

    return {
        completedIds,
        progress,
        setProgress,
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
