import { useCallback, useMemo, useState, type ReactNode } from "react";
import Poppup from "@/components/Poppup";
import { PopupContext, type OpenPopup } from "@/hooks/usePoppup";

interface Item {
    id: number;
    message: string;
    priority: number;
}

let nextId = 1;

export function PopupProvider({ children }: { children: ReactNode }) {
    // o primeiro da fila é o que está na tela
    const [queue, setQueue] = useState<Item[]>([]);
    const current = queue[0];

    const open = useCallback<OpenPopup>((message, priority = 2) => {
        const item = { id: nextId++, message, priority };
        setQueue(([shown, ...waiting]) =>
            shown
                ? [shown, ...[...waiting, item].sort((a, b) => a.priority - b.priority)]
                : [item]
        );
    }, []);

    const close = useCallback(() => setQueue(prev => prev.slice(1)), []);
    const value = useMemo(() => ({ open }), [open]);

    return (
        <PopupContext.Provider value={value}>
            {children}
            {current && <Poppup key={current.id} message={current.message} onClose={close} />}
        </PopupContext.Provider>
    );
}
