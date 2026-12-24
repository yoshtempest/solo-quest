import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { Flag, SquareArrowLeft, Trophy } from "lucide-react";
import Duel from "@/components/Duel";
import { CHAPTERS } from "@/core/constants/campaign/chapters";
import { pickMissions } from "@/core/constants/campaign/missions";
import { ENEMY_SPRITES } from "@/core/constants/campaign/sprites";
import ROUTES from "@/core/constants/routes";
import { getCheckpoint, getFloor } from "@/core/utils/tower";
import { useCampaign } from "@/hooks/useCampaign";
import { useLootNotice } from "@/hooks/useLootNotice";
import { usePlayer } from "@/hooks/usePlayer";
import { usePopup } from "@/hooks/usePoppup";
import styles from "./styles.module.css";

/** Andares sem fim, liberados para quem concluiu a campanha. */
export default function TowerPage() {
    const { isChapterCompleted } = useCampaign();
    if (!isChapterCompleted(CHAPTERS.length - 1)) return <Navigate to={ROUTES.campaign} replace />;
    return <TowerClimb />;
}

function TowerClimb() {
    const navigate = useNavigate();
    const { open } = usePopup();
    const announceLoot = useLootNotice();
    const { tower, climbTower, fallFromTower, gainXp, earnCoins, lootEnemy, prepareMissions } = usePlayer();
    // o andar na tela só muda quando o jogador segue adiante, para ele ver a vitória
    const [floor, setFloor] = useState(tower.floor);
    const { enemy, isBoss, volume, attack, xp, coins, tier } = getFloor(floor);
    const isCleared = tower.floor > floor;

    function handleVictory() {
        const isRecord = floor > tower.best;
        climbTower(floor);
        if (!isRecord) return;
        // só andares inéditos pagam: cair e subir de novo não rende
        const gained = gainXp(xp);
        earnCoins(coins);
        open(`Andar ${floor} vencido! +${gained}xp e ${coins} moedas`, 2);
        announceLoot(lootEnemy(tier, isBoss));
    }

    return (
        <div className="page">
            <div className="rowContainer">
                <button
                    className="iconButton"
                    aria-label="Voltar para a campanha"
                    onClick={() => navigate(ROUTES.campaign)}
                >
                    <SquareArrowLeft size={32} />
                </button>
                <h2>Torre: andar {floor}</h2>
            </div>
            <Duel
                key={floor}
                fight={`tower:${floor}`}
                enemy={enemy}
                art={ENEMY_SPRITES[enemy.name]}
                missions={prepareMissions(pickMissions(floor, volume), "campaign")}
                attack={attack}
                rewardClaimed={floor <= tower.best}
                onVictory={handleVictory}
                onRetry={() => {
                    fallFromTower();
                    setFloor(getCheckpoint(floor));
                }}
            >
                <div className={styles.info}>
                    <h4><Trophy size={18} /> Recorde: {tower.best === 0 ? "nenhum andar" : `andar ${tower.best}`}</h4>
                    <h4><Flag size={18} /> Se cair, você volta ao andar {getCheckpoint(floor)}</h4>
                </div>
                {isCleared && (
                    <button className={styles.next} onClick={() => setFloor(tower.floor)}>Próximo andar</button>
                )}
            </Duel>
        </div>
    );
}
