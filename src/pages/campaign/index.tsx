import { useState } from "react";
import { useNavigate } from "react-router";
import { LockKeyhole, Star } from "lucide-react";
import ReturnHome from "@/components/ReturnHome";
import { BATTLES_PER_CHAPTER, CHAPTERS } from "@/core/constants/campaign/chapters";
import { CAMPAIGN_MODES } from "@/core/constants/campaign/modes";
import ROUTES from "@/core/constants/routes";
import { useCampaign } from "@/hooks/useCampaign";
import styles from "./styles.module.css";

export default function CampaignPage() {
    const navigate = useNavigate();
    const campaign = useCampaign();

    // abre no capítulo mais avançado
    const [chapterIndex, setChapterIndex] = useState(() =>
        CHAPTERS.findLastIndex((_, index) => campaign.isChapterUnlocked(index))
    );
    const chapter = CHAPTERS[chapterIndex];

    return (
        <div className="page">
            <div className="rowContainer">
                <ReturnHome />
                <h2>Campanha</h2>
            </div>

            <div className={styles.chapters}>
                {CHAPTERS.map((item, index) => (
                    <button
                        key={item.id}
                        className={`${styles.chapterTab} ${index === chapterIndex ? styles.selected : ""}`}
                        disabled={!campaign.isChapterUnlocked(index)}
                        aria-label={`Capítulo ${item.id}`}
                        onClick={() => setChapterIndex(index)}
                    >
                        {campaign.isChapterUnlocked(index) ? item.id : <LockKeyhole />}
                    </button>
                ))}
            </div>

            <h3 className="textCenter">Capítulo {chapter.id}: {chapter.name}</h3>

            <div className={styles.battles}>
                {chapter.enemies.map((enemy, position) => {
                    const battle = chapterIndex * BATTLES_PER_CHAPTER + position;
                    const unlocked = campaign.isBattleUnlocked(battle);
                    const Icon = unlocked ? enemy.icon : LockKeyhole;

                    return (
                        <button
                            key={enemy.name}
                            className={styles.battle}
                            disabled={!unlocked}
                            onClick={() => navigate(`${ROUTES.campaign}/${battle + 1}`)}
                        >
                            <Icon size={36} className={styles.battleIcon} />
                            <span className={styles.battleText}>
                                <strong>{position + 1}. {unlocked ? enemy.name : "???"}</strong>
                                {unlocked && <small>{enemy.title}</small>}
                            </span>
                            <span
                                className={styles.stars}
                                aria-label={`${campaign.modesWon(battle)} de ${CAMPAIGN_MODES.length} modos vencidos`}
                            >
                                {CAMPAIGN_MODES.map((mode, index) => (
                                    <Star
                                        key={mode.id}
                                        size={14}
                                        fill={index < campaign.modesWon(battle) ? "currentColor" : "none"}
                                    />
                                ))}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
