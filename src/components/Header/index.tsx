import styles from "./styles.module.css";
import { Sun, Moon, Volume2, VolumeX } from "lucide-react";
import RestTimer from "@/components/RestTimer";
import { usePersistentState } from "@/hooks/usePersistentState";
import { usePlayer } from "@/hooks/usePlayer";
import { useTheme } from "@/hooks/useTheme";

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const { level, xpPercent } = usePlayer();
    const [muted, setMuted] = usePersistentState("muted", false);

    return (
        <header className={styles.header}>
            <div
                className={styles.xp}
                role="progressbar"
                aria-label={`Experiência do nível ${level}`}
                aria-valuenow={Math.round(xpPercent)}
                style={{ width: `${xpPercent}%` }}
            />
            <h1 className={styles.logoTitle}>SoloQuest</h1>
            <div className={styles.actions}>
                <RestTimer className={styles.action} />
                <button
                    className={styles.action}
                    aria-label={muted ? "Ativar sons" : "Silenciar sons"}
                    onClick={() => setMuted(!muted)}>
                    {muted ? <VolumeX size={32} /> : <Volume2 size={32} />}
                </button>
                <button
                    className={styles.action}
                    aria-label={theme === "light" ? "Usar tema escuro" : "Usar tema claro"}
                    onClick={toggleTheme}>
                    {theme === "light" ? <Moon size={32} /> : <Sun size={32} />}
                </button>
            </div>
        </header>
    )
};