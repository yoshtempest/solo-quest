import { useState, type ReactNode } from "react";
import Character from "@/components/Character";
import { hasAccounts } from "@/services/api";
import styles from "./styles.module.css";

interface Props {
    title: string;
    submitLabel: string;
    /** A mensagem do erro lançado aqui aparece no formulário. */
    onSubmit: () => Promise<void>;
    children: ReactNode;
    footer?: ReactNode;
}

/** Estrutura comum das telas de login e cadastro. */
export default function AccountForm({ title, submitLabel, onSubmit, children, footer }: Props) {
    const [error, setError] = useState("");
    const [isSending, setIsSending] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setIsSending(true);
        try {
            await onSubmit();
        } catch (reason) {
            setError(reason instanceof Error ? reason.message : "Algo deu errado");
            setIsSending(false);
        }
    }

    return (
        <div className="page">
            <h1>{title}</h1>
            <form onSubmit={handleSubmit}>
                {children}
                <Character className={styles.character} />
                <h4 role="alert" className={styles.error}>
                    {hasAccounts ? error : "As contas ainda não estão disponíveis. Seu progresso fica salvo neste aparelho."}
                </h4>
                <button type="submit" disabled={isSending || !hasAccounts}>{submitLabel}</button>
                {footer}
            </form>
        </div>
    );
}
