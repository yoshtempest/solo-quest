import WEEKLY_MISSIONS from '@/core/constants/weekly';
import MissionList from "@/components/MissionsList";
import ReturnHome from "@/components/ReturnHome"
import { adaptMissions } from "@/core/utils/fitness";
import { usePopup } from "@/hooks/usePoppup";
import { usePlayer } from "@/hooks/usePlayer";
import { getWeekKey } from "@/core/utils/date";

const WEEKLY_XP = 50;

export default function WeeklyPage() {
    const poppup = usePopup();
    const { gainXp, fitness } = usePlayer();
    return (
        <div className="page">
            <div className='rowContainer'>
                <ReturnHome />
                <h2>Missões Semanais</h2>
            </div>
            <MissionList 
                missionsData={adaptMissions(WEEKLY_MISSIONS, fitness)}
                storageKey="weeklyMissions"
                period={getWeekKey()}
                onMissionCompleted={(mission) => {
                    const xp = gainXp(WEEKLY_XP);
                    poppup.open(
                        `Missão "${mission.title}" concluída, você ganhou ${xp}xp`
                    );
                }}
            />
        </div>
    );
}