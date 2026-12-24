import Character from "@/components/Character";
import styles from './styles.module.css';
import { useState } from "react";
import { CircleFadingArrowUp, Flame, Award, Skull, CalendarClock, CalendarFold, Annoyed, Backpack, Trophy, Map as MapIcon } from 'lucide-react';
import ROUTES from '@/core/constants/routes';
import { useNavigate } from 'react-router';
import Tutorial from "@/components/Tutorial";
import VolumeCheck from "@/components/VolumeCheck";
import FitnessPicker from "@/components/FitnessPicker";
import InstallApp from "@/components/InstallApp";
import { getEvent } from "@/core/constants/events";
import { getTodayKey } from "@/core/utils/date";
import { usePlayer } from "@/hooks/usePlayer";
import { useBossProgressionContext } from "@/hooks/useBossProgressionContext";
import { useAchievements } from "@/hooks/useAchievements";
import { useUser } from "@/hooks/useUser";

export default function HomePage() {
    const navigate = useNavigate();
    const { user } = useUser();
    const [isNewPlayer, setIsNewPlayer] = useState(false);
    const { progress } = useBossProgressionContext();
    const { earnedCount } = useAchievements();
    // cada dificuldade de chefão vencida também conta
    const conquests = Object.values(progress)
        .reduce((total, difficulties) => total + Object.keys(difficulties).length, earnedCount);

    const {
        rank,
        xpToNextLevel,
        xpPercent,
        formatLevel,
        bossesDefeated,
        offensiveDays,
        isRestToday,
        fitness
    } = usePlayer();

    return (
        <div className="page">
            {fitness === null ? <FitnessPicker onClose={() => setIsNewPlayer(true)} /> : <VolumeCheck />}
            {isNewPlayer && <Tutorial onClose={() => setIsNewPlayer(false)} />}
            <div className="rowContainer">
                <div className="columnContainer">
                    <h2>{user?.username}</h2>
                    <Character className={styles.character} />
                </div>
                <div className={styles.characterInfos}>
                    <h3>Nível: {formatLevel()}</h3>
                    <div className='rowContainer'>
                        <Award />
                        <h4>Ranque: {rank}</h4>
                    </div>
                    <div className='rowContainer'>
                        <Flame />
                        <h4>Ofensiva: {offensiveDays}{isRestToday && " (descanso)"}</h4>
                    </div>
                    <div className='rowContainer'>
                        <Skull />
                        <h4>Bosses derrotados: {bossesDefeated}</h4>
                    </div>
                    <h4>{xpToNextLevel} de XP para o próximo nível</h4>
                    <div className="rowContainer">
                        <h3>EXP</h3>
                        <div className={styles.xpBar}>
                            <div
                                className={styles.xpFill}
                                style={{ width: `${xpPercent}%` }}
                            />
                            <CircleFadingArrowUp className={styles.icon}/>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.actions}>
            <button onClick={() => navigate(ROUTES.campaign)}>
                <div className='rowContainer'>
                    <MapIcon />
                    Campanha
                </div>
            </button>
            <button onClick={() => navigate(ROUTES.event)}>
                <div className='rowContainer'>
                    <CalendarClock />
                    Evento: {getEvent(getTodayKey()).name}
                </div>
            </button>
            <button onClick={() => navigate(ROUTES.inventory)}>
                <div className='rowContainer'>
                    <Backpack />
                    Inventário
                </div>
            </button>
            <button onClick={() => navigate(ROUTES.missions.daily)}>
                <div className='rowContainer'>
                    <CalendarFold />
                    Missões Diárias
                </div>
            </button>
            <button onClick={() => navigate(ROUTES.missions.weekly)}>
                <div className='rowContainer'>
                    <CalendarFold />
                    Missões Semanais
                </div>
            </button>
            <InstallApp />
            </div>
            <h2>Conquistas Adquiridas</h2>
            {conquests > 0 ? (
                <>
                    <Trophy className={styles.face}/>
                    <h3 className='textCenter'>Você já tem {conquests} {conquests === 1 ? "conquista" : "conquistas"}</h3>
                </>
            ) : (
                <>
                    <Annoyed className={styles.face}/>
                    <h3 className='textCenter'>Você ainda não adquiriu nenhuma conquista</h3>
                </>
            )}
        </div>
    )
}