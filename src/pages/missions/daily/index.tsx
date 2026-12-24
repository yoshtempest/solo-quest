import { getDailyMissions } from '@/core/constants/daily';
import MissionList from "@/components/MissionsList";
import ReturnHome from "@/components/ReturnHome";
import { usePopup } from "@/hooks/usePoppup";
import { usePlayer } from "@/hooks/usePlayer";
import { getTodayKey } from "@/core/utils/date";

const DAILY_XP = 10;

export default function DailyPage() {
    const poppup = usePopup();
    const { gainXp, prepareMissions } = usePlayer();
    const today = getTodayKey();

    return (
        <div className="page">
            <div className='rowContainer'>
                <ReturnHome />
                <h2>Missões Diárias</h2>
            </div>
            <MissionList
                missionsData={prepareMissions(getDailyMissions(today))}
                storageKey="dailyMissions"
                period={today}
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