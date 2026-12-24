import { useState } from "react";
import { useNavigate } from "react-router";
import { BookOpen, Castle, LockKeyhole, Star } from "lucide-react";
import Sprite from "@/components/Sprite";
import { ENEMY_SPRITES } from "@/core/constants/campaign/sprites";
import StoryScene from "@/components/StoryScene";
import ReturnHome from "@/components/ReturnHome";
import { BATTLES_PER_CHAPTER, CHAPTERS } from "@/core/constants/campaign/chapters";
import { CHAPTER_SCENES, PROLOGUE, type Scene } from "@/core/constants/campaign/story";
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

    const { opening, ending } = CHAPTER_SCENES[chapterIndex];
    const available: Scene[] = [
        ...(chapterIndex === 0 ? [PROLOGUE] : []),
        opening,
        ...(campaign.isChapterCompleted(chapterIndex) ? [ending] : []),
    ];

    // cenas inéditas abrem sozinhas; as já vistas podem ser relidas
    const [replay, setReplay] = useState<Scene | null>(null);
    const scene = replay ?? available.find(({ title }) => !campaign.seenScenes.includes(title));

    function closeScene() {
        if (scene) campaign.markSceneSeen(scene.title);
        setReplay(null);
    }

    return (
        <div className="page">
            {scene && <StoryScene key={scene.title} scene={scene} onClose={closeScene} />}
            <div className="rowContainer">
                <ReturnHome />
                <h2>Campanha</h2>
                <button
                    className={styles.tower}
                    disabled={!campaign.isChapterCompleted(CHAPTERS.length - 1)}
                    title="Liberada ao concluir a campanha"
                    onClick={() => navigate(ROUTES.tower)}
                >
                    {campaign.isChapterCompleted(CHAPTERS.length - 1) ? <Castle size={18} /> : <LockKeyhole size={18} />}
                    Torre infinita
                </button>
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

            <div className={styles.scenes}>
                {available.map(item => (
                    <button key={item.title} className={styles.scene} onClick={() => setReplay(item)}>
                        <BookOpen size={18} /> {item.title}
                    </button>
                ))}
            </div>

            <div className={styles.battles}>
                {chapter.enemies.map((enemy, position) => {
                    const battle = chapterIndex * BATTLES_PER_CHAPTER + position;
                    const unlocked = campaign.isBattleUnlocked(battle);

                    return (
                        <button
                            key={enemy.name}
                            className={styles.battle}
                            disabled={!unlocked}
                            onClick={() => navigate(`${ROUTES.campaign}/${battle + 1}`)}
                        >
                            {unlocked
                                ? <Sprite art={ENEMY_SPRITES[enemy.name]} className={styles.battleIcon} />
                                : <LockKeyhole className={styles.battleIcon} />}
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
