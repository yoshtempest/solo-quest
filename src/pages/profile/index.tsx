import { STAT_EFFECT, type Stats } from "@/core/utils/stats";
import Character from "@/components/Character";
import styles from './styles.module.css';
import ROUTES from '@/core/constants/routes';
import { useNavigate } from 'react-router';
import { useState } from "react";
import { ChartColumn, CircleHelp, Dumbbell, LogIn, LogOut, Plus, Minus, Users } from 'lucide-react';
import { hasAccounts } from "@/services/api";
import { useUser } from "@/hooks/useUser";
import { useStatsAllocation } from "@/hooks/useStatsAllocation";
import { usePlayer } from "@/hooks/usePlayer";
import Backup from "@/components/Backup";
import DeleteAccount from "@/components/DeleteAccount";
import Tutorial from "@/components/Tutorial";
import RestDays from "@/components/RestDays";
import FitnessPicker from "@/components/FitnessPicker";
import DailyReminder from "@/components/DailyReminder";
import { usePopup } from "@/hooks/usePoppup";

export default function ProfilePage() {
    const poppup = usePopup();
    const navigate = useNavigate();
    const { user, logout } = useUser();
    const { formatLevel, combat } = usePlayer();
    const {
        baseStats,
        tempStats,
        remainingPoints,
        increase,
        decrease,
        confirm,
    } = useStatsAllocation();

    const [isTutorialOpen, setIsTutorialOpen] = useState(false);
    const [isFitnessOpen, setIsFitnessOpen] = useState(false);

    return (
        <div className={`page ${styles.page}`}>
            <div className='rowContainer'>
                <div className="columnContainer">
                    <h2>{user?.username}</h2>
                    <Character className={styles.character} />
                <h3>Nível: {formatLevel()}</h3>
                </div>
                <div className={`columnContainer ${styles.spacement}`}>
                    {Object.entries(tempStats).map(([key, value]) => (
                        <div className={`rowContainer ${styles.alignment}`} key={key}>
                            <div>
                                <h3>{key}: {String(value).padStart(2, '0')}</h3>
                                <small className={styles.effect}>{STAT_EFFECT[key as keyof Stats]}</small>
                            </div>
                            <div className='rowContainer'>
                                <button
                                    className={`iconButton ${styles.icon}`}
                                    aria-label={`Tirar um ponto de ${key}`}
                                    disabled={value <= baseStats[key as keyof Stats]}
                                    onClick={() => decrease(key as keyof Stats)}
                                >
                                    <Minus />
                                </button>
                                <button
                                    className={`iconButton ${styles.icon}`}
                                    aria-label={`Pôr um ponto em ${key}`}
                                    disabled={remainingPoints <= 0}
                                    onClick={() => increase(key as keyof Stats)}
                                >
                                    <Plus />
                                </button>
                            </div>
                        </div>
                    ))}
                    <button onClick={confirm} className={styles.button}>Confirmar</button>
                </div>
            </div>
            <div className={styles.side}>
            <h3 aria-live="polite">Pontos disponíveis: {remainingPoints}</h3>
            <h4 className="textCenter">
                Vida {combat.maxHp} · Defesa {combat.defense} · Crítico {combat.crit}% · Esquiva {combat.dodge}%
            </h4>
            <button onClick={() => navigate(ROUTES.history)}>
                <div className='rowContainer'>
                    <ChartColumn />
                    Histórico de treinos
                </div>
            </button>
            <button onClick={() => setIsFitnessOpen(true)}>
                <div className='rowContainer'>
                    <Dumbbell />
                    Condicionamento
                </div>
            </button>
            {hasAccounts && (
                <button onClick={() => navigate(ROUTES.friends)}>
                    <div className='rowContainer'>
                        <Users />
                        Amigos
                    </div>
                </button>
            )}
            <RestDays />
            <DailyReminder onMessage={poppup.open} />
            <Backup />
            <button onClick={() => setIsTutorialOpen(true)}>
                <div className='rowContainer'>
                    <CircleHelp />
                    Como jogar
                </div>
            </button>
            {user && (
                <button onClick={logout}>
                    <div className='rowContainer'>
                        <LogOut />
                        Sair da conta
                    </div>
                </button>
            )}
            {user && <DeleteAccount />}
            {!user && hasAccounts && (
                <button onClick={() => navigate(ROUTES.auth.login)}>
                    <div className='rowContainer'>
                        <LogIn />
                        Entrar na conta
                    </div>
                </button>
            )}
            </div>
            {isTutorialOpen && <Tutorial onClose={() => setIsTutorialOpen(false)} />}
            {isFitnessOpen && <FitnessPicker onClose={() => setIsFitnessOpen(false)} />}
        </div>
    )
}
