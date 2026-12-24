import { createContext, useContext } from "react";
import type { usePlayerProgression } from "@/hooks/playerProgression/usePlayerProgression";

export const PlayerProgressionContext = createContext<ReturnType<typeof usePlayerProgression> | null>(null);

export function usePlayer() {
    const context = useContext(PlayerProgressionContext);
    if (!context) {
        throw new Error("usePlayer deve ser usado dentro de PlayerProgressionProvider");
    }
    return context;
}
