import { useEffect, useState } from "react";
import { Hourglass } from "lucide-react";
import Modal from "@/components/Modal";
import { playSound } from "@/services/sound";
import { keepScreenOn } from "@/services/wakeLock";
import styles from "./styles.module.css";

const OPTIONS = [30, 60, 90, 120];

const format = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

const endIn = (seconds: number) => Date.now() + seconds * 1000;

/** Contagem do descanso entre séries. Fica no cabeçalho e segue contando ao trocar de tela. */
export default function RestTimer({ className }: { className: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [endsAt, setEndsAt] = useState<number | null>(null);
    const [left, setLeft] = useState(0);

    useEffect(() => {
        if (endsAt === null) return;
        const allowSleep = keepScreenOn();
        const timer = setInterval(() => {
            const seconds = Math.ceil((endsAt - Date.now()) / 1000);
            setLeft(Math.max(seconds, 0));
            if (seconds > 0) return;
            setEndsAt(null);
            playSound("rest");
            navigator.vibrate?.([200, 100, 200]);
        }, 250);
        return () => {
            clearInterval(timer);
            allowSleep();
        };
    }, [endsAt]);

    function start(seconds: number) {
        setLeft(seconds);
        setEndsAt(endIn(seconds));
        setIsOpen(false);
    }

    if (endsAt !== null) {
        return (
            <button
                className={`${className} ${styles.running}`}
                aria-label={`Parar descanso: faltam ${left} segundos`}
                onClick={() => setEndsAt(null)}
            >
                {format(left)}
            </button>
        );
    }

    return (
        <>
            <button className={className} aria-label="Descansar entre séries" onClick={() => setIsOpen(true)}>
                <Hourglass size={32} />
            </button>
            {isOpen && (
                <Modal title="Descanso entre séries" onClose={() => setIsOpen(false)}>
                    <h4>O tempo aparece no cabeçalho, e um som avisa quando acabar.</h4>
                    <div className={styles.options}>
                        {OPTIONS.map(seconds => (
                            <button key={seconds} onClick={() => start(seconds)}>{seconds} segundos</button>
                        ))}
                    </div>
                </Modal>
            )}
        </>
    );
}
