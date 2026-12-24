import styles from "./styles.module.css";
import type { BossMission } from "@/core/constants/missions/types";

interface Props {
    missions: BossMission[];
    completedIds: number[];
    disabled: boolean;
    onComplete: (id: number) => void;
};

export default function BossMissions({ missions, completedIds, disabled, onComplete }: Props) {
    return (
        <div className={styles.container}>
            {missions.map((mission) => {
                const Icon = mission.image;
                const completed = completedIds.includes(mission.id);
                const progress = completed
                    ? `${mission.total}/${mission.total}${mission.unit}`
                    : `0/${mission.total}${mission.unit}`;

                return (
                    <div
                        key={mission.id}
                        className={`columnContainer ${styles.justifyStart}`}
                    >
                        <div className="rowContainer spacement">
                            <div className="rowContainer">
                                <Icon size={32} className={styles.icon}/>
                                <h3>{mission.title}</h3>
                            </div>

                            <div className="rowContainer">
                                <h3>{progress}</h3>
                                <input
                                    type="checkbox"
                                    className={styles.checkBox}
                                    checked={completed}
                                    disabled={completed || disabled}
                                    onChange={() => onComplete(mission.id)}
                                />
                            </div>
                        </div>

                        {mission.tasks.map((task, index) => (
                            <h4 key={index}>
                                {index + 1} - {task}
                            </h4>
                        ))}
                    </div>
                );
            })}
        </div>
    );
}
