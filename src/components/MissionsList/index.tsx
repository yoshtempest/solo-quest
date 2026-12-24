import ExerciseDemo from "@/components/ExerciseDemo";
import MissionProgress from "@/components/MissionProgress";
import IMAGES from "@/core/constants/images";
import { formatProgress, getGoal } from "@/core/utils/goal";
import { usePersistentState } from "@/hooks/usePersistentState";
import { usePlayer } from "@/hooks/usePlayer";
import { playSound } from "@/services/sound";

interface Props {
    missionsData: Mission[];
    storageKey: string;
    /** Dia ou semana atual: quando muda, as missões voltam a ficar pendentes. */
    period: string;
    onMissionCompleted?: (mission: Mission) => void;
};

type Saved = {
    period: string;
    ids: string[];
    progress?: Record<string, number>;
};

export default function MissionList({
    missionsData,
    storageKey,
    period,
    onMissionCompleted
}: Props) {
    const { logMission } = usePlayer();
    const [stored, setSaved] = usePersistentState<Saved>(storageKey, { period, ids: [] });
    const saved: Saved = stored.period === period ? stored : { period, ids: [] };

    function setProgress(mission: Mission, value: number) {
        if (saved.ids.includes(mission.id)) return;
        const done = value >= getGoal(mission.total, mission.unit);

        setSaved({
            period,
            ids: done ? [...saved.ids, mission.id] : saved.ids,
            progress: { ...saved.progress, [mission.id]: value },
        });
        if (done) {
            playSound("hit");
            logMission(mission);
            onMissionCompleted?.(mission);
        }
    }

    return (
        <div className="missionGrid">
            {missionsData.map(mission => {
                const done = saved.ids.includes(mission.id);
                const value = done
                    ? getGoal(mission.total, mission.unit)
                    : saved.progress?.[mission.id] ?? 0;

                return (
                    <section
                        key={mission.id}
                        className="columnContainer justifyStart"
                        aria-label={mission.title}
                        data-done={done}
                    >
                        <div className="rowContainer spacement">
                            <div className="rowContainer">
                                <img
                                    className="darkInvert"
                                    src={IMAGES[mission.image] ?? IMAGES.abs}
                                    alt=""
                                />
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
                                onProgress={next => setProgress(mission, next)}
                            />
                        </div>
                        <hr />
                    </section>
                );
            })}
        </div>
    );
}
