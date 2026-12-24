import { ACHIEVEMENTS } from "@/core/constants/achievements";
import { useAchievements } from "@/hooks/useAchievements";
import styles from "./styles.module.css";

export default function AchievementList() {
    const { journey, isEarned } = useAchievements();

    return (
        <ul className={styles.list}>
            {ACHIEVEMENTS.map(({ id, name, description, icon: Icon, goal, progress }) => {
                const earned = isEarned(id);
                const value = earned ? goal : Math.min(Math.floor(progress(journey)), goal);
                return (
                    <li key={id} className={`${styles.item} ${earned ? styles.earned : ""}`} data-earned={earned}>
                        <Icon size={28} className={styles.icon} />
                        <div className={styles.text}>
                            <strong>{name}</strong>
                            <small>{description}</small>
                        </div>
                        <small className={styles.value}>
                            {earned ? "Feita" : `${value.toLocaleString("pt-BR")}/${goal.toLocaleString("pt-BR")}`}
                        </small>
                    </li>
                );
            })}
        </ul>
    );
}
