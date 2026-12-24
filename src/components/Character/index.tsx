import type { CSSProperties } from "react";
import character from "@/assets/character.svg";
import { GEAR, GEAR_COLORS } from "@/core/constants/gear";
import { getItem, RARITY_COLOR } from "@/core/constants/items";
import { getSpritePaths } from "@/core/utils/sprite";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

/** O personagem com os equipamentos em uso, na cor da raridade de cada um. */
export default function Character({ className = "" }: { className?: string }) {
    const { equipped } = usePlayer();

    return (
        <div className={`${styles.character} ${className}`}>
            <img src={character} alt="character" />
            <svg viewBox="0 0 17 40" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden>
                {GEAR.map(([slot, pieces]) => {
                    const item = getItem(equipped[slot] ?? "");
                    if (!item) return null;
                    return (
                        <g
                            key={slot}
                            data-slot={slot}
                            style={{ "--rarity": RARITY_COLOR[item.rarity] } as CSSProperties}
                        >
                            {pieces.map(({ x, y, rows }) => (
                                <g key={x} transform={`translate(${x} ${y})`}>
                                    {Object.entries(getSpritePaths(rows)).map(([color, path]) => (
                                        <path key={color} d={path} style={{ fill: GEAR_COLORS[color] }} />
                                    ))}
                                </g>
                            ))}
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}
