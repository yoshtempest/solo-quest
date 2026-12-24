import styles from './styles.module.css'
import BossMissions from '@/components/BossMissions'
import DifficultySelector from '@/components/DifficultySelector'
import PlayerHp from "@/components/PlayerHp";
import EnemyStage from '@/components/EnemyStage';
import Sprite from '@/components/Sprite';
import BossHp from '@/components/BossHp';
import { useBattle } from "@/hooks/useBattle"
import { useBossProgression } from '@/hooks/useBossProgression'
import { useLootNotice } from "@/hooks/useLootNotice";
import { usePopup } from '@/hooks/usePoppup'
import { usePlayer } from "@/hooks/usePlayer";
import { BOSS_XP_REWARD } from "@/core/constants/xpRewards";
import { DIFFICULTY_ATTACK, DIFFICULTY_LEVEL, DIFFICULTY_ORDER, DIFFICULTY_VOLUME } from "@/core/constants/difficulty";
import type { Difficulty } from "@/core/constants/difficulty";
import type { BossConfig } from "@/core/constants/bosses/types";
import { getTodayKey } from "@/core/utils/date";
import { updateReminder } from "@/services/reminder";
import { useDailyBoss } from "@/hooks/useDailyBoss";

export default function BossPage() {
    const poppup = usePopup();
    const announceLoot = useLootNotice();
    const boss = useDailyBoss();
    const { gainXp, onBossDefeated, lootEnemy, claimReward, isRewardClaimed } = usePlayer();
    const { difficulty, unlockedUntil, setDifficulty, completeCurrent } = useBossProgression(boss.id);

    const fight = `${boss.id}:${difficulty}`;

    function handleVictory() {
        // chefão vencido: não precisa do lembrete de hoje
        if ("caches" in window) void updateReminder({ lastFight: getTodayKey() });

        const unlocked = completeCurrent();
        if (unlocked) poppup.open(`Dificuldade liberada: ${unlocked}`, 1);

        if (!claimReward(fight)) {
            poppup.open("Vitória! A recompensa de hoje já tinha sido recebida", 1);
            return;
        }

        const xp = gainXp(BOSS_XP_REWARD[difficulty]);
        onBossDefeated();
        poppup.open(`Recompensa pela vitória: ${xp}xp`, 2);

        announceLoot(lootEnemy(DIFFICULTY_ORDER.indexOf(difficulty)));
    }

    return (
        <div className={styles.bossPage}>
            <BossBattle
                key={difficulty}
                boss={boss}
                difficulty={difficulty}
                fight={fight}
                rewardClaimed={isRewardClaimed(fight)}
                unlockedUntil={unlockedUntil}
                onDifficultyChange={setDifficulty}
                onVictory={handleVictory}
            />
        </div>
    );
}

interface BattleProps {
    boss: BossConfig;
    difficulty: Difficulty;
    fight: string;
    rewardClaimed: boolean;
    unlockedUntil: Difficulty;
    onDifficultyChange: (difficulty: Difficulty) => void;
    onVictory: () => void;
}

function BossBattle({ boss, difficulty, fight, rewardClaimed, unlockedUntil, onDifficultyChange, onVictory }: BattleProps) {
    const level = DIFFICULTY_LEVEL[difficulty];
    const { prepareMissions } = usePlayer();
    const missions = prepareMissions(boss.missions, "volume", DIFFICULTY_VOLUME[difficulty]);
    const battle = useBattle({
        fight,
        missions,
        enemyName: boss.name,
        enemyAttack: DIFFICULTY_ATTACK[difficulty],
        rewardClaimed,
        onVictory,
    });
    const { enemyHpPercent } = battle;

    return (
        <div className="battle">
            <div className="battleSide">
            <div className="columnContainer">
                <h3 className={styles.textCenter}>
                    {boss.name}, {boss.title} - Nv {level}
                </h3>
                <BossHp percentage={enemyHpPercent} />
                <EnemyStage strike={battle.strike}>
                    <div className={`${styles.boss} ${enemyHpPercent === 0 ? styles.defeated : ""}`}>
                        <Sprite art={boss.sprite} />
                    </div>
                </EnemyStage>
            </div>
            <h3 className={styles.textCenter}>Nível recomendado: {level}</h3>
            <DifficultySelector
                value={difficulty}
                unlockedUntil={unlockedUntil}
                onChange={onDifficultyChange}
            />
            </div>
            <div className="battleSide">
            <PlayerHp battle={battle} />
            <BossMissions missions={missions} battle={battle} />
            </div>
        </div>
    );
}
