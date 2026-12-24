import { useEffect, type CSSProperties } from "react";
import type { Celebration } from "@/hooks/usePoppup";
import styles from "./styles.module.css";

const CONFETTI = Array.from({ length: 28 }, (_, index) => ({
    left: `${(index * 37) % 100}%`,
    animationDelay: `${(index % 7) * 0.12}s`,
    backgroundColor: ["#e02424", "#f0c33c", "#1f9d63", "#3b82d6", "#a855d8"][index % 5],
}));

interface Props {
    message: string;
    celebration?: Celebration;
    duration?: number; // ms
    onClose: () => void;
}

export default function Poppup({ message, celebration, duration = 3000, onClose }: Props) {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    if (celebration) {
        return (
            <div className={styles.celebration}>
                {CONFETTI.map((style, index) => <span key={index} className={styles.confetti} style={style} />)}
                <div
                    className={styles.card}
                    role="status"
                    style={{ "--accent": celebration.color ?? "#f0c33c" } as CSSProperties}
                >
                    <h2>{celebration.title}</h2>
                    <h3>{message}</h3>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.poppup} role="status">
            <h3>{message}</h3>
        </div>
    );
}
