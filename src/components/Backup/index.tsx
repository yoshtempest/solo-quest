import { useState } from "react";
import { Save } from "lucide-react";
import Modal from "@/components/Modal";
import { exportBackup, readBackup, replaceProgress } from "@/services/progress";
import styles from "./styles.module.css";

type Progress = NonNullable<Awaited<ReturnType<typeof readBackup>>>;

/** Guarda o progresso em um arquivo e o traz de volta, sem precisar de conta. */
export default function Backup() {
    const [isOpen, setIsOpen] = useState(false);
    const [backup, setBackup] = useState<Progress | null>(null);
    const [error, setError] = useState("");

    async function handleFile(file: File | undefined) {
        if (!file) return;
        const progress = await readBackup(file);
        setBackup(progress);
        setError(progress ? "" : "Este arquivo não é um backup do SoloQuest");
    }

    function close() {
        setIsOpen(false);
        setBackup(null);
        setError("");
    }

    return (
        <>
            <button onClick={() => setIsOpen(true)}>
                <div className="rowContainer">
                    <Save />
                    Backup do progresso
                </div>
            </button>
            {isOpen && (
                <Modal title="Backup do progresso" onClose={close}>
                    <h4>Baixe um arquivo com todo o seu progresso para guardar ou levar a outro aparelho.</h4>
                    <button className={styles.action} onClick={exportBackup}>Baixar backup</button>
                    <label className={styles.file}>
                        Restaurar um backup
                        <input
                            type="file"
                            accept="application/json,.json"
                            onChange={event => handleFile(event.target.files?.[0])}
                        />
                    </label>
                    {error && <h4 role="alert">{error}</h4>}
                    {backup && (
                        <>
                            <h4 role="alert">
                                O progresso deste aparelho será substituído pelo do arquivo, no nível{" "}
                                {(backup.xp as { level: number }).level}.
                            </h4>
                            <button className={styles.action} onClick={() => replaceProgress(backup)}>
                                Substituir meu progresso
                            </button>
                        </>
                    )}
                </Modal>
            )}
        </>
    );
}
