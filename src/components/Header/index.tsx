import styles from "./styles.module.css";
import { Sun, Moon, Volume2, VolumeX } from "lucide-react";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useTheme } from "@/hooks/useTheme";

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const [muted, setMuted] = usePersistentState("muted", false);

    return (
        <header className={styles.header}>
            <h1 className={styles.logoTitle}>SoloQuest</h1>
            <div className={styles.actions}>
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