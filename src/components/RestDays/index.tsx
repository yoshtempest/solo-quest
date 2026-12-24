import { useState } from "react";
import { BedDouble } from "lucide-react";
import Modal from "@/components/Modal";
import { MAX_REST_DAYS } from "@/core/utils/streak";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

/** Começa na segunda; o número é o de Date.getDay(). */
const WEEK = [
    [1, "Segunda"], [2, "Terça"], [3, "Quarta"], [4, "Quinta"], [5, "Sexta"], [6, "Sábado"], [0, "Domingo"],
] as const;

/** Escolha dos dias da semana em que não treinar não quebra a ofensiva. */
export default function RestDays() {
    const [isOpen, setIsOpen] = useState(false);
    const { restDays, changeRestDay } = usePlayer();
    const isFull = restDays.length >= MAX_REST_DAYS;

    return (
        <>
            <button onClick={() => setIsOpen(true)}>
                <div className="rowContainer">
                    <BedDouble />
                    Dias de descanso
                </div>
            </button>
            {isOpen && (
                <Modal title="Dias de descanso" onClose={() => setIsOpen(false)}>
                    <h4>
                        Nos dias marcados, a ofensiva não se perde se você não entrar no jogo.
                        Escolha até {MAX_REST_DAYS} por semana.
                    </h4>
                    <div className={styles.week}>
                        {WEEK.map(([day, name]) => {
                            const isMarked = restDays.includes(day);
                            return (
                                <button
                                    key={day}
                                    className={`${styles.day} ${isMarked ? styles.marked : ""}`}
                                    aria-pressed={isMarked}
                                    disabled={!isMarked && isFull}
                                    onClick={() => changeRestDay(day)}
                                >
                                    {name}
                                </button>
                            );
                        })}
                    </div>
                    <small aria-live="polite">
                        {restDays.length} de {MAX_REST_DAYS} marcados. A mudança vale de hoje em diante.
                        Se quiser treinar em um dia de descanso, ele conta normalmente.
                    </small>
                </Modal>
            )}
        </>
    );
}
