import { createContext, useContext } from "react";

export type OpenPopup = (message: string, priority?: number) => void;

export const PopupContext = createContext<{ open: OpenPopup } | null>(null);

/** Avisos do app, exibidos um por vez. Menor prioridade aparece antes. */
export function usePopup() {
    const context = useContext(PopupContext);
    if (!context) {
        throw new Error("usePopup deve ser usado dentro de PopupProvider");
    }
    return context;
}
