import { useState, useCallback } from "react";

interface Item {
    id: number;
    message: string;
    priority: number;
}

let nextId = 1;

export function usePopup() {
    // o primeiro da fila é o que está na tela
    const [queue, setQueue] = useState<Item[]>([]);
    const current = queue[0];

    const open = useCallback((message: string, priority = 2) => {
        const item = { id: nextId++, message, priority };
        setQueue(([shown, ...waiting]) =>
            shown
                ? [shown, ...[...waiting, item].sort((a, b) => a.priority - b.priority)]
                : [item]
        );
    }, []);

    const close = useCallback(() => {
        setQueue(prev => prev.slice(1));
    }, []);

    return {
        id: current?.id,
        visible: !!current,
        message: current?.message ?? "",
        open,
        close
    };
}
