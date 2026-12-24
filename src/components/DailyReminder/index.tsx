import { Bell, BellOff } from "lucide-react";
import { useDailyReminder } from "@/hooks/useDailyReminder";
import styles from "./styles.module.css";

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);

export default function DailyReminder({ onMessage }: { onMessage: (message: string) => void }) {
    const { reminder, enable, disable, changeHour } = useDailyReminder();
    if (!reminder) return null;

    async function handleEnable() {
        const error = await enable();
        onMessage(error ?? "Lembrete diário ativado");
    }

    if (!reminder.enabled) {
        return (
            <button onClick={handleEnable}>
                <div className="rowContainer">
                    <Bell />
                    Ativar lembrete diário
                </div>
            </button>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.row}>
                <h4><label className={styles.label} htmlFor="reminderHour">Lembrar do chefão às</label></h4>
                <select
                    id="reminderHour"
                    className={styles.select}
                    value={reminder.hour}
                    onChange={event => changeHour(Number(event.target.value))}
                >
                    {HOURS.map(hour => (
                        <option key={hour} value={hour}>{String(hour).padStart(2, "0")}:00</option>
                    ))}
                </select>
            </div>
            <small className={styles.hint}>
                {reminder.isRemote
                    ? "Chega na hora mesmo com o app fechado, menos nos dias em que você já treinou ou descansa."
                    : "Com o app fechado, o horário é aproximado e exige o app instalado no Chrome ou Edge."}
            </small>
            <button onClick={disable}>
                <div className="rowContainer">
                    <BellOff />
                    Desativar lembrete
                </div>
            </button>
        </div>
    );
}
