import IMAGES from "@/core/constants/images";
import { usePersistentState } from "@/hooks/usePersistentState";

interface Props {
    missionsData: Mission[];
    storageKey: string;
    /** Dia ou semana atual: quando muda, as missões voltam a ficar pendentes. */
    period: string;
    onMissionCompleted?: (mission: Mission) => void;
};

export default function MissionList({
    missionsData,
    storageKey,
    period,
    onMissionCompleted
}: Props) {
    const [saved, setSaved] = usePersistentState(storageKey, { period, ids: [] as string[] });
    const completedIds = saved.period === period ? saved.ids : [];

    function completeMission(mission: Mission) {
        if (completedIds.includes(mission.id)) return;
        setSaved({ period, ids: [...completedIds, mission.id] });
        onMissionCompleted?.(mission);
    }

    return (
        <div className="missionGrid">
            {missionsData.map((mission) => {
                const completed = completedIds.includes(mission.id);
                const progress = completed
                    ? `${mission.total}/${mission.total}${mission.unit}`
                    : `0/${mission.total}${mission.unit}`;

                const imageSrc = IMAGES[mission.image] ?? IMAGES.abs;
                return (
                    <div
                        key={mission.id}
                        className={`columnContainer justifyStart`}
                    >
                        <div className="rowContainer spacement">
                            <div className="rowContainer">
                                <img className="darkInvert" src={imageSrc} alt={mission.title} />
                                <h3>{mission.title}</h3>
                            </div>

                            <div className="rowContainer">
                                <h3>{progress}</h3>
                                <input
                                    type="checkbox"
                                    checked={completed}
                                    disabled={completed}
                                    onChange={() => completeMission(mission)}
                                />
                            </div>
                        </div>

                        {mission.tasks.map((task, index) => (
                            <h4 key={index}>
                                {index + 1} - {task}
                            </h4>
                        ))}

                        <hr />
                    </div>
                );
            })}
        </div>
    );
}
