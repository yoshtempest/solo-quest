import { useEffect } from "react";
import styles from "./styles.module.css";

interface Props {
    message: string;
    duration?: number; // ms
    onClose: () => void;
}

export default function Poppup({ message, duration = 3000, onClose }: Props) {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className={styles.poppup} role="status">
            <h3>{message}</h3>
        </div>
    );
}
