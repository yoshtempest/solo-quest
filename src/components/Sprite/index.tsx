import { SPRITE_COLORS } from "@/core/constants/campaign/sprites";
import { getSpritePaths, parseSprite } from "@/core/utils/sprite";

interface Props {
    /** Desenho de 16x16, no formato de campaign/sprites.ts. */
    art: string;
    className?: string;
}

/** Pixel art. O nome já aparece ao lado, então o desenho é só decorativo. */
export default function Sprite({ art, className }: Props) {
    const paths = getSpritePaths(parseSprite(art));
    return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden>
            {Object.entries(paths).map(([color, path]) => (
                <path key={color} d={path} fill={SPRITE_COLORS[color]} />
            ))}
        </svg>
    );
}
