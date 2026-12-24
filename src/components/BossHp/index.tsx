import bossHpFrame from "@/assets/boss-hp.webp";
import styles from "./styles.module.css";

// largura, em %, que a barra ocupa dentro da moldura do dragão
const BAR_WIDTH = 0.6;

type Props = {
    /** 0 a 100 */
    percentage: number;
};

export default function BossHp({ percentage }: Props) {
    return (
        <div className={styles.hpWrapper}>
            <div
                className={styles.hpBar}
                style={{
                    width: `${percentage * BAR_WIDTH}%`,
                    background:
                        percentage === 0
                            ? "linear-gradient(to left, #FF0000, var(--red))"
                            : "linear-gradient(to left, var(--red), var(--darkred))",
                }}
            />
            <img
                src={bossHpFrame}
                alt="Vida do Boss"
                className={styles.dragon}
            />
        </div>
    );
}
