import { usePlayerProgression } from "@/hooks/playerProgression/usePlayerProgression";
import { PlayerProgressionContext } from "@/hooks/usePlayer";

export function PlayerProgressionProvider({ children }: { children: React.ReactNode }) {
    const progression = usePlayerProgression();
    return (
        <PlayerProgressionContext.Provider value={progression}>
            {children}
        </PlayerProgressionContext.Provider>
    );
}
