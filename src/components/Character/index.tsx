import character from "@/assets/character.webp";
import { SPRITE_COLORS } from "@/core/constants/campaign/sprites";
import { GEAR } from "@/core/constants/gear";
import type { Slot } from "@/core/constants/items";
import { getSpritePaths } from "@/core/utils/sprite";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

/** Ordem em que as peças são vestidas: as últimas ficam por cima. */
const LAYERS: Slot[] = ["corpo", "pés", "amuleto", "cabeça", "arma"];

/** O personagem com os equipamentos em uso. */
export default function Character({ className = "" }: { className?: string }) {
    const { equipped } = usePlayer();

    return (
        <div className={`${styles.character} ${className}`}>
            <img src={character} alt="character" />
            <svg viewBox="0 0 17 40" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden>
                {LAYERS.map(slot => (
                    <g key={slot} data-slot={equipped[slot] && slot}>
                        {GEAR[equipped[slot] ?? ""]?.map(({ x, y, rows }) => (
                            <g key={x} transform={`translate(${x} ${y})`}>
                                {Object.entries(getSpritePaths(rows)).map(([color, path]) => (
                                    <path key={color} d={path} fill={SPRITE_COLORS[color]} />
                                ))}
                            </g>
                        ))}
                    </g>
                ))}
            </svg>
        </div>
    );
}
