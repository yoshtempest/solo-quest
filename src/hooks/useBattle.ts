import { useState } from "react";
import type { BossMission } from "@/core/constants/missions/types";
import type { Potion } from "@/core/constants/items";
import { BREATH_HEAL, type SkillId } from "@/core/constants/skills";
import { getPotionHeal, guardDamage, rollCounterAttack, type CounterAttack } from "@/core/utils/combat";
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
    /** Chamado quando o jogador caiu e se levanta. */
    onRetry?: () => void;
};

/** Resultado do último golpe, para as animações. */
export type Strike = {
    /** Cresce a cada golpe. */
    id: number;
    crit: boolean;
    /** Parte da vida do inimigo tirada pelo golpe. */
    percent: number;
    /** Vida que o jogador perdeu no contra-ataque. */
    damage: number;
};

const NEW_BATTLE: SavedBattle = { completedIds: [], damageTaken: 0 };

/**
 * Cada missão concluída é um golpe; concluir todas derrota o inimigo.
 * Enquanto está de pé, ele revida cada golpe. Sem vida, o jogador recomeça a luta.
 */
export function useBattle({
    fight, missions, enemyName, enemyAttack, rewardClaimed, onVictory, onRetry,
}: Params) {
    const { combat, inventory, consumeItem, logMission } = usePlayer();
    const [saved] = useState(() => loadBattle(fight));
    const [battle, setBattle] = useState(saved ?? NEW_BATTLE);
    const [strike, setStrike] = useState<Strike | null>(null);
    const [log, setLog] = useState(() => {
        if (saved) return "Você voltou à luta de onde parou";
        if (rewardClaimed) return "Treino livre: a recompensa de hoje já é sua";
        return "Conclua uma missão para atacar";
    });

    const { completedIds, damageTaken, progress = {}, skill, isCharged = false } = battle;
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
        const percent = Math.round(100 / missions.length);

        if (updated.length === missions.length) {
            // a vitória fica na tela, mas a próxima visita começa uma luta nova
            setBattle({ ...battle, completedIds: updated });
            clearBattle(fight);
            setStrike({ id: updated.length, crit: isCharged, percent, damage: 0 });
            setLog(`${enemyName} foi derrotado!`);
            playSound("victory");
            onVictory();
            return;
        }

        const counter: CounterAttack = isCharged
            ? { type: "crit" }
            : rollCounterAttack(enemyAttack, combat, updated.length);
        const taken = counter.type === "hit" ? counter.damage : 0;
        const damage = skill === "guarda" ? guardDamage(taken) : taken;
        const falls = damage >= playerHp;
        update({ completedIds: updated, damageTaken: damageTaken + damage, isCharged: false });
        setStrike({ id: updated.length, crit: counter.type === "crit", percent, damage });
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

    const canUseSkill = !skill && !isPlayerDefeated && !isEnemyDefeated;

    function castSkill(id: SkillId) {
        if (!canUseSkill || (id === "folego" && !canHeal)) return;
        const healed = id === "folego" ? Math.min(Math.round((combat.maxHp * BREATH_HEAL) / 100), damageTaken) : 0;
        update({ skill: id, isCharged: id === "golpe", damageTaken: damageTaken - healed });
        setLog({
            golpe: "Golpe especial pronto: conclua uma missão",
            guarda: "Guarda erguida: metade do dano até o fim",
            folego: `Você recuperou o fôlego: +${healed} de vida`,
        }[id]);
    }

    function retry() {
        setBattle(NEW_BATTLE);
        clearBattle(fight);
        setStrike(null);
        setLog("Você se levantou. O inimigo também recuperou o fôlego");
        onRetry?.();
    }

    return {
        strike,
        completedIds,
        progress,
        setProgress,
        enemyHpPercent: 100 - (completedIds.length / missions.length) * 100,
        playerHp,
        playerMaxHp: combat.maxHp,
        isPlayerDefeated,
        canHeal,
        drinkPotion,
        canUseSkill,
        castSkill,
        log,
        retry,
    };
}

export type Battle = ReturnType<typeof useBattle>;
