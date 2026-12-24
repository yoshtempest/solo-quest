import { ENEMY_SPRITES, SPRITE_COLORS } from "@/core/constants/campaign/sprites";
import { getSpritePaths, parseSprite } from "@/core/utils/sprite";

interface Props {
    name: string;
    className?: string;
}

/** Desenho do inimigo. O nome já aparece ao lado, então ele é só decorativo. */
export default function EnemySprite({ name, className }: Props) {
    const paths = getSpritePaths(parseSprite(ENEMY_SPRITES[name]));
    return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden>
            {Object.entries(paths).map(([color, path]) => (
                <path key={color} d={path} fill={SPRITE_COLORS[color]} />
            ))}
        </svg>
    );
}
