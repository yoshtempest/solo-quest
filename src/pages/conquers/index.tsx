import { useState } from 'react'
import AchievementList from '@/components/AchievementList'
import { ACHIEVEMENTS } from '@/core/constants/achievements'
import { useAchievements } from '@/hooks/useAchievements'
import styles from './styles.module.css'
import { DIFFICULTY_ORDER } from '@/core/constants/difficulty'
import { useBossProgressionContext } from "@/hooks/useBossProgressionContext";
import { DAILY_BOSSES } from "@/core/constants/bosses";


export default function ConquersPage() {
    const { isDifficultyCompleted } = useBossProgressionContext();

    const bosses = Object.values(DAILY_BOSSES);

    const { earnedCount } = useAchievements();
    const [tab, setTab] = useState<"jornada" | "chefoes">("jornada");

    return (
    <div className={styles.conquersPage}>
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${tab === "jornada" ? styles.selected : ""}`}
          aria-pressed={tab === "jornada"}
          onClick={() => setTab("jornada")}
        >
          Jornada {earnedCount}/{ACHIEVEMENTS.length}
        </button>
        <button
          className={`${styles.tab} ${tab === "chefoes" ? styles.selected : ""}`}
          aria-pressed={tab === "chefoes"}
          onClick={() => setTab("chefoes")}
        >
          Chefões
        </button>
      </div>
      {tab === "jornada" ? <AchievementList /> : (
      <div className={styles.bosses}>
      {bosses.map((boss) => {
        const anyCompleted = DIFFICULTY_ORDER.some(difficulty =>
          isDifficultyCompleted(boss.id, difficulty)
        );

        return (
          <div key={boss.id} className={styles.rowContainer}>
            <div
              className={`${styles.moreBig} ${
                anyCompleted ? styles.completed : ""
              }`}
            >
              <img
                src={boss.image}
                alt="Chefão"
                className={styles.icon}
              />
            </div>

            <div className={styles.columnContainer}>
              <div className={styles.difficulties}>
                {DIFFICULTY_ORDER.map((difficulty) => {
                  const completed = isDifficultyCompleted(
                    boss.id,
                    difficulty
                  );

                  return (
                    <h4
                      key={difficulty}
                      className={`${styles.text} ${
                        completed ? styles.completed : ""
                      }`}
                    >
                      {difficulty}
                    </h4>
                  );
                })}
              </div>

              <div
                className={`${styles.item} ${
                  anyCompleted ? styles.completed : ""
                }`}
              >
                <h3>
                  Derrote {boss.name}, {boss.title} no modo{" "}
                  {DIFFICULTY_ORDER[0]}
                </h3>
              </div>
            </div>
          </div>
        );
      })}
      </div>
      )}
    </div>
  );
}
