import { Heart } from "lucide-react";
import type { Battle } from "@/hooks/useBattle";
import styles from "./styles.module.css";

export default function PlayerHp({ battle }: { battle: Battle }) {
    const { playerHp, playerMaxHp, isPlayerDefeated, log, retry } = battle;

    return (
        <div className={styles.container}>
            <div className={styles.row}>
                <Heart size={28} fill="currentColor" className={styles.heart} />
                <div
                    className={styles.bar}
                    role="progressbar"
                    aria-label="Sua vida"
                    aria-valuenow={playerHp}
                    aria-valuemax={playerMaxHp}
                >
                    <div className={styles.fill} style={{ width: `${(playerHp / playerMaxHp) * 100}%` }} />
                    <span className={styles.value}>{playerHp}/{playerMaxHp}</span>
                </div>
            </div>
            <h4 className={styles.log} aria-live="polite">{log}</h4>
            {isPlayerDefeated && (
                <button className={styles.retry} onClick={retry}>Levantar e tentar de novo</button>
            )}
        </div>
    );
}
