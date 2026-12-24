import { useEffect, useState } from "react";
import { Check, Pause, Play } from "lucide-react";
import { formatStep, getGoal, getSteps, isTimed, type Unit } from "@/core/utils/goal";
import { keepScreenOn } from "@/services/wakeLock";
import styles from "./styles.module.css";

interface Props {
    title: string;
    total: number;
    unit: Unit;
    value: number;
    done: boolean;
    disabled?: boolean;
    /** Recebe o novo valor, já limitado à meta. */
    onProgress: (value: number) => void;
}

const startAt = (base: number) => ({ startedAt: Date.now(), base });

/** Contador de repetições ou cronômetro. A missão termina ao atingir a meta. */
export default function MissionProgress({
    title, total, unit, value, done, disabled = false, onProgress,
}: Props) {
    const goal = getGoal(total, unit);
    // guarda o instante do início: contar "ticks" atrasaria com a tela apagada
    const [timer, setTimer] = useState<{ startedAt: number; base: number } | null>(null);
    const isRunning = timer !== null && !done && !disabled;

    useEffect(() => {
        if (!isRunning) return;
        const interval = setInterval(() => {
            const elapsed = (Date.now() - timer.startedAt) / 1000;
            onProgress(Math.min(timer.base + elapsed, goal));
        }, 500);
        return () => clearInterval(interval);
    }, [isRunning, timer, goal, onProgress]);

    useEffect(() => (isRunning ? keepScreenOn() : undefined), [isRunning]);

    function add(step: number) {
        const next = Math.min(value + step, goal);
        if (timer) setTimer(startAt(next));
        onProgress(next);
    }

    if (done) {
        return <span className={styles.done}><Check size={18} /> Concluída</span>;
    }

    return (
        <div className={styles.controls}>
            {isTimed(unit) && (
                <button
                    className={styles.step}
                    disabled={disabled}
                    aria-label={`${isRunning ? "Pausar" : "Iniciar"} cronômetro: ${title}`}
                    onClick={() => setTimer(isRunning ? null : startAt(value))}
                >
                    {isRunning ? <Pause size={18} /> : <Play size={18} />}
                </button>
            )}
            {getSteps(total, unit).map(step => (
                <button
                    key={step}
                    className={styles.step}
                    disabled={disabled}
                    aria-label={`Somar ${formatStep(step, unit)}: ${title}`}
                    onClick={() => add(step)}
                >
                    +{formatStep(step, unit)}
                </button>
            ))}
        </div>
    );
}
