import { useEffect, useState } from "react";
import Modal from "@/components/Modal";
import { usePopup } from "@/hooks/usePoppup";
import { useUser } from "@/hooks/useUser";
import {
    collectProgress, downloadProgress, hasUnsyncedChanges, syncProgress, uploadProgress,
} from "@/services/progress";

const INTERVAL = 15_000;

type Conflict = NonNullable<Awaited<ReturnType<typeof syncProgress>>>;

const levelOf = (progress: Record<string, unknown> | null) =>
    (progress?.xp as { level?: number } | undefined)?.level ?? 1;

/** Mantém o progresso igual ao da conta e pergunta quando os dois lados mudaram. */
export default function ProgressSync() {
    const { user } = useUser();
    const { open } = usePopup();
    const userId = user?.id;
    const [conflict, setConflict] = useState<Conflict | null>(null);
    // fechou sem escolher: nada é sincronizado até abrir o app de novo
    const [isPostponed, setIsPostponed] = useState(false);

    useEffect(() => {
        if (!userId || conflict || isPostponed) return;
        let isRunning = false;
        let isActive = true;

        async function sync(id: string) {
            if (isRunning) return;
            isRunning = true;
            try {
                const remote = await syncProgress(id);
                if (remote && isActive) setConflict(remote);
            } catch {
                // sem conexão, ou outro aparelho salvou no mesmo instante: a próxima rodada resolve
            }
            isRunning = false;
        }

        void sync(userId);
        const timer = setInterval(() => {
            if (hasUnsyncedChanges()) void sync(userId);
        }, INTERVAL);
        // ao sair, salva; ao voltar, busca o que outro aparelho fez
        const onVisibilityChange = () => void sync(userId);
        document.addEventListener("visibilitychange", onVisibilityChange);

        return () => {
            isActive = false;
            clearInterval(timer);
            document.removeEventListener("visibilitychange", onVisibilityChange);
        };
    }, [userId, conflict, isPostponed]);

    if (!conflict || !userId) return null;

    async function keepLocal(id: string, version: number) {
        try {
            await uploadProgress(id, version);
        } catch {
            open("Não foi possível salvar na conta agora", 1);
        }
        setConflict(null);
    }

    return (
        <Modal title="Qual progresso você quer manter?" onClose={() => {
            setIsPostponed(true);
            setConflict(null);
        }}>
            <h4>O outro será substituído. Se tiver dúvida, faça antes um backup no Perfil deste aparelho.</h4>
            <button onClick={() => keepLocal(userId, conflict.version)}>
                Deste aparelho (nível {levelOf(collectProgress())})
            </button>
            <button onClick={() => downloadProgress(userId, conflict)}>
                {conflict.data ? `Da conta (nível ${levelOf(conflict.data)})` : "Começar do zero nesta conta"}
            </button>
        </Modal>
    );
}
