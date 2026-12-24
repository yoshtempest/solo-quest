import type { ReactNode } from "react";
import type { Strike } from "@/hooks/useBattle";
import styles from "./styles.module.css";

interface Props {
    /** Último golpe do jogador; cada `id` novo repete a animação. */
    strike: Strike | null;
    children: ReactNode;
}

/** Palco do inimigo: treme e recebe o corte a cada missão concluída. */
export default function EnemyStage({ strike, children }: Props) {
    return (
        <div className={styles.stage}>
            <div key={strike?.id} className={strike ? styles.hit : ""}>{children}</div>
            {strike && (
                <div key={`corte-${strike.id}`} className={styles.effects} data-testid="golpe" aria-hidden>
                    <svg viewBox="0 0 100 100" className={`${styles.slash} ${strike.crit ? styles.crit : ""}`}>
                        <path d="M8 88Q46 56 94 8Q60 60 8 88z" />
                        {strike.crit && <path d="M92 88Q54 56 6 8Q40 60 92 88z" />}
                    </svg>
                    <strong className={`${styles.damage} ${strike.crit ? styles.crit : ""}`}>
                        {strike.crit ? `Crítico! -${strike.percent}%` : `-${strike.percent}%`}
                    </strong>
                </div>
            )}
        </div>
    );
}
