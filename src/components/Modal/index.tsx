import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import styles from "./styles.module.css";

interface Props {
    title: string;
    onClose: () => void;
    children: ReactNode;
}

/** Janela sobre a tela. O <dialog> nativo cuida do foco e da tecla Esc. */
export default function Modal({ title, onClose, children }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className={styles.modal}
            aria-label={title}
            onCancel={event => {
                event.preventDefault();
                onClose();
            }}
            onClick={event => {
                if (event.target === dialogRef.current) onClose();
            }}
        >
            <div className={styles.content}>
                <div className={styles.header}>
                    <h2>{title}</h2>
                    <button className={styles.close} aria-label="Fechar" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>
                {children}
            </div>
        </dialog>
    );
}
