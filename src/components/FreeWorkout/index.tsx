import { useState, type FormEvent } from "react";
import { NotebookPen } from "lucide-react";
import Modal from "@/components/Modal";
import type { Unit } from "@/core/utils/goal";
import { usePlayer } from "@/hooks/usePlayer";
import { usePopup } from "@/hooks/usePoppup";
import styles from "./styles.module.css";

const XP = 10;

const KINDS: { unit: Unit; label: string; max: number; step: number }[] = [
    { unit: "rep", label: "Repetições", max: 2000, step: 1 },
    { unit: "min", label: "Minutos", max: 600, step: 1 },
    { unit: "km", label: "Quilômetros", max: 100, step: 0.1 },
];

/** Registra no histórico um treino feito fora do jogo. */
export default function FreeWorkout() {
    const { logMission, claimReward, gainXp } = usePlayer();
    const { open } = usePopup();
    const [isOpen, setIsOpen] = useState(false);
    const [kind, setKind] = useState(KINDS[0]);
    const [amount, setAmount] = useState("");

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        logMission({ total: Number(amount), unit: kind.unit });
        // o XP sai uma vez por dia, para o registro não virar atalho
        if (claimReward("livre")) open(`Treino registrado: +${gainXp(XP)}xp`);
        else open("Treino registrado");
        setAmount("");
        setIsOpen(false);
    }

    return (
        <>
            <button className={styles.open} onClick={() => setIsOpen(true)}>
                <NotebookPen size={18} /> Registrar treino
            </button>
            {isOpen && (
                <Modal title="Registrar treino" onClose={() => setIsOpen(false)}>
                    <h4>Treinou fora do jogo? Some ao seu histórico. O primeiro registro do dia dá XP.</h4>
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <label>
                            O que registrar
                            <select
                                value={kind.unit}
                                onChange={event => setKind(KINDS.find(({ unit }) => unit === event.target.value)!)}
                            >
                                {KINDS.map(({ unit, label }) => <option key={unit} value={unit}>{label}</option>)}
                            </select>
                        </label>
                        <label>
                            Quantidade
                            <input
                                type="number"
                                inputMode="decimal"
                                min={kind.step}
                                max={kind.max}
                                step={kind.step}
                                value={amount}
                                onChange={event => setAmount(event.target.value)}
                                required
                            />
                        </label>
                        <button type="submit">Registrar</button>
                    </form>
                </Modal>
            )}
        </>
    );
}
