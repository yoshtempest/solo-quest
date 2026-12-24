import { useState } from "react";
import { CalendarClock, Gift } from "lucide-react";
import Duel from "@/components/Duel";
import ReturnHome from "@/components/ReturnHome";
import { pickMissions } from "@/core/constants/campaign/missions";
import { EVENT_REWARD, EVENT_VOLUME, getEvent, getEventAttack } from "@/core/constants/events";
import { getTodayKey, parseDateKey } from "@/core/utils/date";
import { useLootNotice } from "@/hooks/useLootNotice";
import { usePlayer } from "@/hooks/usePlayer";
import { usePopup } from "@/hooks/usePoppup";
import styles from "./styles.module.css";

export default function EventPage() {
    const { open } = usePopup();
    const announceLoot = useLootNotice();
    const { level, eventsWon, winEvent, gainXp, earnCoins, lootEnemy, prepareMissions } = usePlayer();
    // fixo enquanto a tela está aberta: a virada do dia não troca o inimigo no meio da luta
    const [event] = useState(() => getEvent(getTodayKey()));
    const [attack] = useState(() => getEventAttack(level));
    const isWon = eventsWon.includes(event.id);

    // cada edição sorteia seus exercícios, sempre os mesmos até ela acabar
    const seed = [...event.id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
    const missions = prepareMissions(pickMissions(seed, EVENT_VOLUME), "campaign");

    function handleVictory() {
        if (!winEvent(event.id)) {
            open(`${event.name} caiu de novo! A recompensa deste evento já é sua`, 1);
            return;
        }
        const xp = gainXp(EVENT_REWARD.xp);
        earnCoins(EVENT_REWARD.coins);
        open(`${event.name} foi derrotado! +${xp}xp e ${EVENT_REWARD.coins} moedas`, 2);
        announceLoot(lootEnemy(EVENT_REWARD.tier, true));
    }

    return (
        <div className="page">
            <div className="rowContainer">
                <ReturnHome />
                <h2>{event.label}</h2>
            </div>
            <Duel
                fight={`event:${event.id}`}
                enemy={event}
                art={event.sprite}
                missions={missions}
                attack={attack}
                rewardClaimed={isWon}
                onVictory={handleVictory}
            >
                <div className={styles.info}>
                    <h4>
                        <CalendarClock size={18} />
                        Até {parseDateKey(event.endsOn).toLocaleDateString("pt-BR", { day: "numeric", month: "long" })}
                    </h4>
                    <h4>
                        <Gift size={18} />
                        {isWon
                            ? "Recompensa recebida"
                            : `${EVENT_REWARD.xp} XP, ${EVENT_REWARD.coins} moedas e um item garantido`}
                    </h4>
                </div>
            </Duel>
        </div>
    );
}
