import { createContext, useContext } from "react";

/** Momento especial: o aviso ocupa o centro da tela, com confete. */
export type Celebration = { title: string; color?: string };

export type OpenPopup = (message: string, priority?: number, celebration?: Celebration) => void;

export const PopupContext = createContext<{ open: OpenPopup } | null>(null);

/** Avisos do app, exibidos um por vez. Menor prioridade aparece antes. */
export function usePopup() {
    const context = useContext(PopupContext);
    if (!context) {
        throw new Error("usePopup deve ser usado dentro de PopupProvider");
    }
    return context;
}
