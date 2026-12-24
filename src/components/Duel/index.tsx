import type { ReactNode } from "react";
import BossHp from "@/components/BossHp";
import BossMissions from "@/components/BossMissions";
import EnemyStage from "@/components/EnemyStage";
import PlayerHp from "@/components/PlayerHp";
import Sprite from "@/components/Sprite";
import type { BossMission } from "@/core/constants/missions/types";
import { useBattle } from "@/hooks/useBattle";
import styles from "./styles.module.css";

interface Props {
    /** Identifica a luta, para retomá-la depois. Troque a `key` junto. */
    fight: string;
    enemy: { name: string; title: string };
    art: string;
    missions: BossMission[];
    attack: number;
    rewardClaimed: boolean;
    onVictory: () => void;
    /** Chamado quando o jogador caiu e se levanta. */
    onRetry?: () => void;
    /** Ações extras, exibidas junto do inimigo no desktop. */
    children?: ReactNode;
}

/** Inimigo de um lado, vida e missões do outro. */
export default function Duel({
    fight, enemy, art, missions, attack, rewardClaimed, onVictory, onRetry, children,
}: Props) {
    const battle = useBattle({
        fight,
        missions,
        enemyName: enemy.name,
        enemyAttack: attack,
        rewardClaimed,
        onVictory,
        onRetry,
    });
    const { enemyHpPercent } = battle;

    return (
        <div className="battle">
            <div className="battleSide">
                <div className="columnContainer">
                    <h3 className="textCenter">{enemy.name}, {enemy.title}</h3>
                    <BossHp percentage={enemyHpPercent} />
                    <EnemyStage strike={battle.strike}>
                        <div className={`${styles.enemy} ${enemyHpPercent === 0 ? styles.defeated : ""}`}>
                            <Sprite art={art} />
                        </div>
                    </EnemyStage>
                </div>
                {children}
            </div>
            <div className="battleSide">
                <PlayerHp battle={battle} />
                <BossMissions missions={missions} battle={battle} />
            </div>
        </div>
    );
}
