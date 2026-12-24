import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { applyUpdate, watchForUpdate } from "@/services/update";
import styles from "./styles.module.css";

/** Faixa que oferece a versão nova assim que ela termina de baixar. */
export default function UpdateNotice() {
    const [worker, setWorker] = useState<ServiceWorker | null>(null);
    useEffect(() => watchForUpdate(setWorker), []);

    if (!worker) return null;
    return (
        <section className={styles.notice} aria-label="Atualização">
            <h4>Há uma versão nova do jogo</h4>
            <button className={styles.update} onClick={() => applyUpdate(worker)}>Atualizar</button>
            <button className="iconButton" aria-label="Agora não" onClick={() => setWorker(null)}>
                <X size={20} />
            </button>
        </section>
    );
}
