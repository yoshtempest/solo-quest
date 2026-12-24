import ExerciseDemo from "@/components/ExerciseDemo";
import MissionProgress from "@/components/MissionProgress";
import type { BossMission } from "@/core/constants/missions/types";
import { formatProgress, getGoal } from "@/core/utils/goal";
import type { Battle } from "@/hooks/useBattle";
import styles from "./styles.module.css";

interface Props {
    missions: BossMission[];
    battle: Battle;
};

export default function BossMissions({ missions, battle }: Props) {
    const { completedIds, progress, isPlayerDefeated, setProgress } = battle;

    return (
        <div className={styles.container}>
            {missions.map(mission => {
                const Icon = mission.image;
                const done = completedIds.includes(mission.id);
                const value = done ? getGoal(mission.total, mission.unit) : progress[mission.id] ?? 0;

                return (
                    <section
                        key={mission.id}
                        className={`columnContainer ${styles.justifyStart}`}
                        aria-label={mission.title}
                        data-done={done}
                    >
                        <div className="rowContainer spacement">
                            <div className="rowContainer">
                                <Icon size={32} className={styles.icon}/>
                                <h3>{mission.title}</h3>
                                <ExerciseDemo title={mission.title} demo={mission.demo} tasks={mission.tasks} />
                            </div>
                            <h3 className="missionValue">
                                {formatProgress(value, mission.total, mission.unit)}
                            </h3>
                        </div>
                        <div className="missionBody">
                            <div className="missionTasks">
                                {mission.tasks.map((task, index) => (
                                    <h4 key={task}>{index + 1} - {task}</h4>
                                ))}
                            </div>
                            <MissionProgress
                                title={mission.title}
                                total={mission.total}
                                unit={mission.unit}
                                value={value}
                                done={done}
                                disabled={isPlayerDefeated}
                                onProgress={next => setProgress(mission.id, next)}
                            />
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
