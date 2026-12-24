import { useState, type ReactNode } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { LockKeyhole, SquareArrowLeft } from "lucide-react";
import EnemyStage from "@/components/EnemyStage";
import Sprite from "@/components/Sprite";
import { ENEMY_SPRITES } from "@/core/constants/campaign/sprites";
import StoryScene from "@/components/StoryScene";
import BossHp from "@/components/BossHp";
import BossMissions from "@/components/BossMissions";
import PlayerHp from "@/components/PlayerHp";
import { CHAPTER_SCENES } from "@/core/constants/campaign/story";
import { getBattle, getEnemyAttack, TOTAL_BATTLES } from "@/core/constants/campaign/chapters";
import { getCampaignMissions } from "@/core/constants/campaign/missions";
import { CAMPAIGN_MODES, type CampaignMode } from "@/core/constants/campaign/modes";
import ROUTES from "@/core/constants/routes";
import { useBattle } from "@/hooks/useBattle";
import { useCampaign } from "@/hooks/useCampaign";
import { usePlayer } from "@/hooks/usePlayer";
import { useLootNotice } from "@/hooks/useLootNotice";
import { usePopup } from "@/hooks/usePoppup";
import styles from "./styles.module.css";

export default function CampaignBattlePage() {
    const battle = Number(useParams().battle) - 1;
    const { isBattleUnlocked } = useCampaign();

    const exists = Number.isInteger(battle) && battle >= 0 && battle < TOTAL_BATTLES;
    if (!exists || !isBattleUnlocked(battle)) {
        return <Navigate to={ROUTES.campaign} replace />;
    }
    return <CampaignBattle key={battle} battle={battle} />;
}

function CampaignBattle({ battle }: { battle: number }) {
    const navigate = useNavigate();
    const poppup = usePopup();
    const announceLoot = useLootNotice();
    const { gainXp, lootEnemy, claimReward, isRewardClaimed } = usePlayer();
    const { isModeUnlocked, modesWon, winBattle, seenScenes, markSceneSeen } = useCampaign();
    const { chapter, number, enemy, isChapterBoss } = getBattle(battle);

    // começa no modo mais alto já liberado
    const [mode, setMode] = useState<CampaignMode>(
        () => CAMPAIGN_MODES[Math.min(modesWon(battle), CAMPAIGN_MODES.length - 1)]
    );

    const fightKey = `campaign:${battle}:${mode.id}`;

    function handleVictory() {
        winBattle(battle, mode.id);

        if (!claimReward(fightKey)) {
            poppup.open(`${enemy.name} caiu de novo! A recompensa de hoje já é sua`, 1);
            return;
        }

        const xp = gainXp(mode.xp * (isChapterBoss ? 2 : 1));
        poppup.open(`${enemy.name} foi derrotado! +${xp}xp`, 1);

        // chefes de capítulo sempre deixam um item, e de um nível acima
        const tier = CAMPAIGN_MODES.indexOf(mode) + (isChapterBoss ? 1 : 0);
        announceLoot(lootEnemy(tier, isChapterBoss));
    }

    const { ending } = CHAPTER_SCENES[chapter.id - 1];
    const showEnding =
        isChapterBoss && modesWon(battle) > 0 && !seenScenes.includes(ending.title);

    const isLast = battle === TOTAL_BATTLES - 1;

    return (
        <div className="page">
            {showEnding && <StoryScene scene={ending} onClose={() => markSceneSeen(ending.title)} />}
            <div className="rowContainer">
                <button
                    className="iconButton"
                    aria-label="Voltar para a campanha"
                    onClick={() => navigate(ROUTES.campaign)}
                >
                    <SquareArrowLeft size={32} />
                </button>
                <h3>Capítulo {chapter.id} - Batalha {number}</h3>
            </div>

            <div className={styles.modes}>
                {CAMPAIGN_MODES.map(item => (
                    <button
                        key={item.id}
                        className={`${styles.mode} ${item.id === mode.id ? styles.selected : ""}`}
                        disabled={!isModeUnlocked(battle, item.id)}
                        onClick={() => setMode(item)}
                    >
                        {item.name}
                        {!isModeUnlocked(battle, item.id) && <LockKeyhole size={14} />}
                    </button>
                ))}
            </div>

            <Fight
                key={mode.id}
                battle={battle}
                mode={mode}
                fightKey={fightKey}
                rewardClaimed={isRewardClaimed(fightKey)}
                onVictory={handleVictory}
            >
            {modesWon(battle) > 0 && !isLast && (
                <button
                    className={styles.next}
                    onClick={() => navigate(
                        // o mapa mostra a abertura do capítulo seguinte
                        isChapterBoss ? ROUTES.campaign : `${ROUTES.campaign}/${battle + 2}`
                    )}
                >
                    {isChapterBoss ? "Próximo capítulo" : "Próxima batalha"}
                </button>
            )}
            </Fight>

        </div>
    );
}

interface FightProps {
    battle: number;
    mode: CampaignMode;
    fightKey: string;
    rewardClaimed: boolean;
    onVictory: () => void;
    /** Ações extras, exibidas junto do inimigo no desktop. */
    children: ReactNode;
}

function Fight({ battle, mode, fightKey, rewardClaimed, onVictory, children }: FightProps) {
    const { enemy } = getBattle(battle);
    const { prepareMissions } = usePlayer();
    const missions = prepareMissions(getCampaignMissions(battle, mode), "campaign");
    const fight = useBattle({
        fight: fightKey,
        missions,
        enemyName: enemy.name,
        enemyAttack: getEnemyAttack(battle, mode),
        rewardClaimed,
        onVictory,
    });
    const { enemyHpPercent } = fight;

    return (
        <div className="battle">
            <div className="battleSide">
            <div className="columnContainer">
                <h3 className="textCenter">{enemy.name}, {enemy.title}</h3>
                <BossHp percentage={enemyHpPercent} />
                <EnemyStage strike={fight.strike}>
                    <div className={`${styles.enemy} ${enemyHpPercent === 0 ? styles.defeated : ""}`}>
                        <Sprite art={ENEMY_SPRITES[enemy.name]} />
                    </div>
                </EnemyStage>
            </div>
            {children}
            </div>
            <div className="battleSide">
            <PlayerHp battle={fight} />
            <BossMissions missions={missions} battle={fight} />
            </div>
        </div>
    );
}
