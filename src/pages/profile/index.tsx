import userIcon from "@/assets/usericon.svg";
import { STAT_EFFECT, type Stats } from "@/core/utils/stats";
import character from "@/assets/character.svg";
import styles from './styles.module.css';
import ROUTES from '@/core/constants/routes';
import { useNavigate } from 'react-router';
import { useState } from "react";
import { ChartColumn, Dumbbell, LogOut, Plus, UserPlus, Minus, XSquare } from 'lucide-react';
import IMAGES from "@/core/constants/images"
import { useUser } from "@/hooks/useUser";
import { useStatsAllocation } from "@/hooks/useStatsAllocation";
import { usePlayer } from "@/hooks/usePlayer";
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

    const [isFitnessOpen, setIsFitnessOpen] = useState(false);
    const [isAddFriendOpen, setIsAddFriendOpen] = useState(false);
    const mockUsers = [
        { id: 1, username: "ShadowWolf" },
        { id: 2, username: "LunaX" },
        { id: 3, username: "IronFist" },
        { id: 4, username: "Nyx" },
        { id: 5, username: "Blaze" },
        { id: 6, username: "Vortex" },
        { id: 7, username: "RogueStar" },
        { id: 8, username: "Phantom" },
        { id: 9, username: "CrimsonHawk" },
        { id: 10, username: "FrostByte" },
    ];
    const [friendName, setFriendName] = useState("");


    return (
        <div className={`page ${styles.page}`}>
            <div className='rowContainer'>
                <div className="columnContainer">
                    <h2>{user?.username}</h2>
                    <img
                        src={character}
                        alt="character"
                        className={styles.character}
                    />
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
            <DailyReminder onMessage={poppup.open} />
            <button>
                <div className='rowContainer'>
                    <img src={IMAGES.guild} alt="" />
                    Criar uma guilda
                </div>
            </button>
            <button onClick={() => setIsAddFriendOpen(true)}>
                <div className='rowContainer'>
                    <UserPlus /> 
                    Adicionar Amigo
                </div>
            </button>
            <button onClick={() => {
                logout();
                navigate(ROUTES.auth.login);
            }}>
                <div className='rowContainer'>
                    <LogOut />
                    Sair
                </div>
            </button>
            </div>
            {isFitnessOpen && <FitnessPicker onClose={() => setIsFitnessOpen(false)} />}
            {isAddFriendOpen && (
            <div className={styles.overlay}>
                <div className={styles.modal}>
                    <div className='rowContainer'>
                        <input
                            type="text"
                            placeholder="Nome do usuário"
                            value={friendName}
                            className={styles.input}
                            onChange={(e) => setFriendName(e.target.value)}
                        />
                        <button
                            className={styles.closeButton}
                            onClick={() => setIsAddFriendOpen(false)}
                        >
                            <XSquare size={40} />
                        </button>
                    </div>
 
                    <div className={styles.userList}>

                        {mockUsers.map(user => (
                            <div
                                key={user.id}
                                className={styles.userItem}
                                onClick={() => setFriendName(user.username)}
                            >
                                <img
                                    src={userIcon}
                                    alt={user.username}
                                    className={styles.avatar}
                                />
                                <h4>{user.username}</h4>
                            </div>
                        ))}
                    </div>

                    <button className={styles.button} onClick={() => poppup.open(`Pedido de amizade enviado para ${friendName}`)}>
                        Enviar convite
                    </button>
                </div>
            </div>
        )}
        </div>
    )
}