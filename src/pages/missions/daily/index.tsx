import DAILY_MISSIONS from '@/core/constants/daily';
import MissionList from "@/components/MissionsList";
import ReturnHome from "@/components/ReturnHome";
import { adaptMissions } from "@/core/utils/fitness";
import { usePopup } from "@/hooks/usePoppup";
import { usePlayer } from "@/hooks/usePlayer";
import { getTodayKey } from "@/core/utils/date";

const DAILY_XP = 10;

export default function DailyPage() {
    const poppup = usePopup();
    const { gainXp, fitness } = usePlayer();
    return (
        <div className="page">
            <div className='rowContainer'>
                <ReturnHome />
                <h2>Missões Diárias</h2>
            </div>
            <MissionList
                missionsData={adaptMissions(DAILY_MISSIONS, fitness)}
                storageKey="dailyMissions"
                period={getTodayKey()}
                onMissionCompleted={(mission) => {
                    const xp = gainXp(DAILY_XP);
                    poppup.open(
                        `Missão "${mission.title}" concluída, você ganhou ${xp}xp`
                    );
                }}
            />
        </div>
    );
}