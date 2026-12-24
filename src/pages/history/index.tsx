import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import FreeWorkout from "@/components/FreeWorkout";
import ReturnHome from "@/components/ReturnHome";
import { getTodayKey, toDateKey } from "@/core/utils/date";
import { EMPTY_DAY, getMonthGrid, getWeeks, sumDays, type DayLog } from "@/core/utils/history";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

const WEEKS = 8;
const WEEKDAYS = ["S", "T", "Q", "Q", "S", "S", "D"];

const shortDate = (date: Date) => date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

const plural = (count: number, one: string, many: string) =>
    `${count.toLocaleString("pt-BR")} ${count === 1 ? one : many}`;

function describe({ missions, reps, seconds, km, xp }: DayLog) {
    return [
        plural(missions, "missão", "missões"),
        reps > 0 && `${reps.toLocaleString("pt-BR")} repetições`,
        seconds > 0 && plural(Math.round(seconds / 60), "minuto", "minutos"),
        km > 0 && `${km.toLocaleString("pt-BR")} km`,
        `${xp.toLocaleString("pt-BR")} XP`,
    ].filter(Boolean).join(" · ");
}

export default function HistoryPage() {
    const { history } = usePlayer();
    const total = sumDays(Object.values(history));
    const activeDays = Object.values(history).filter(day => day.missions > 0).length;

    return (
        <div className="page">
            <div className="rowContainer">
                <ReturnHome />
                <h2>Histórico</h2>
                <FreeWorkout />
            </div>
            <div className={styles.totals}>
                <Total value={activeDays} label="dias de treino" />
                <Total value={total.missions} label="missões" />
                <Total value={total.reps} label="repetições" />
                <Total value={Math.round(total.seconds / 60)} label="minutos" />
            </div>
            <div className={styles.panels}>
                <Calendar />
                <WeeklyChart />
            </div>
        </div>
    );
}

function Total({ value, label }: { value: number; label: string }) {
    return (
        <div className={styles.total}>
            <strong>{value.toLocaleString("pt-BR")}</strong>
            <small>{label}</small>
        </div>
    );
}

function Calendar() {
    const { history } = usePlayer();
    const today = getTodayKey();
    const [month, setMonth] = useState(() => {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), 1);
    });
    const [selected, setSelected] = useState(today);

    const move = (change: number) =>
        setMonth(new Date(month.getFullYear(), month.getMonth() + change, 1));

    return (
        <section className={styles.panel} aria-label="Calendário de treinos">
            <div className={styles.monthRow}>
                <button className={styles.arrow} aria-label="Mês anterior" onClick={() => move(-1)}>
                    <ChevronLeft />
                </button>
                <h3>{month.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</h3>
                <button
                    className={styles.arrow}
                    aria-label="Próximo mês"
                    disabled={toDateKey(month).slice(0, 7) >= today.slice(0, 7)}
                    onClick={() => move(1)}
                >
                    <ChevronRight />
                </button>
            </div>
            <div className={styles.grid}>
                {WEEKDAYS.map((day, index) => <small key={index} aria-hidden>{day}</small>)}
                {getMonthGrid(month.getFullYear(), month.getMonth()).map((date, index) => {
                    if (!date) return <span key={`blank-${index}`} />;
                    const key = toDateKey(date);
                    const day = history[key] ?? EMPTY_DAY;
                    return (
                        <button
                            key={key}
                            className={`${styles.day} ${day.missions > 0 ? styles.active : ""} ${key === selected ? styles.selected : ""}`}
                            aria-label={`${shortDate(date)}: ${describe(day)}`}
                            aria-pressed={key === selected}
                            onClick={() => setSelected(key)}
                        >
                            {date.getDate()}
                        </button>
                    );
                })}
            </div>
            <small aria-live="polite">
                {selected.split("-").reverse().slice(0, 2).join("/")}: {describe(history[selected] ?? EMPTY_DAY)}
            </small>
        </section>
    );
}

function WeeklyChart() {
    const { history } = usePlayer();
    const weeks = getWeeks(history, WEEKS);
    const max = Math.max(...weeks.map(week => week.missions), 1);
    const [active, setActive] = useState(WEEKS - 1);

    return (
        <section className={styles.panel} aria-label="Missões por semana">
            <h3>Missões por semana</h3>
            <div className={styles.chart}>
                {weeks.map((week, index) => (
                    <button
                        key={week.start.getTime()}
                        className={styles.column}
                        aria-label={`Semana de ${shortDate(week.start)}: ${describe(week)}`}
                        aria-pressed={index === active}
                        onMouseEnter={() => setActive(index)}
                        onFocus={() => setActive(index)}
                        onClick={() => setActive(index)}
                    >
                        <span className={styles.plot}>
                            <span className={styles.value}>{week.missions || ""}</span>
                            <span
                                className={styles.bar}
                                style={{ height: `${(week.missions / max) * 85}%` }}
                            />
                        </span>
                        <span className={styles.tick}>{shortDate(week.start)}</span>
                    </button>
                ))}
            </div>
            <small>Semana de {shortDate(weeks[active].start)}: {describe(weeks[active])}</small>
        </section>
    );
}
