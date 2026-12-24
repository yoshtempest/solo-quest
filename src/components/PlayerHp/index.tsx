import { Heart } from "lucide-react";
import { POTIONS } from "@/core/constants/items";
import type { Battle } from "@/hooks/useBattle";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

export default function PlayerHp({ battle }: { battle: Battle }) {
    const { playerHp, playerMaxHp, isPlayerDefeated, canHeal, drinkPotion, log, retry } = battle;
    const { inventory } = usePlayer();
    const potions = POTIONS.filter(potion => inventory[potion.id] > 0);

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
            {potions.length > 0 && !isPlayerDefeated && (
                <div className={styles.potions}>
                    {potions.map(potion => (
                        <button
                            key={potion.id}
                            className={styles.potion}
                            disabled={!canHeal}
                            aria-label={`Usar ${potion.name}`}
                            onClick={() => drinkPotion(potion)}
                        >
                            <potion.icon size={20} /> +{potion.heal}% (x{inventory[potion.id]})
                        </button>
                    ))}
                </div>
            )}
            {isPlayerDefeated && (
                <button className={styles.retry} onClick={retry}>Levantar e tentar de novo</button>
            )}
        </div>
    );
}
