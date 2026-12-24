import type { DemoId } from "@/core/constants/demos";
import type { Unit } from "@/core/utils/goal";
import IMAGES from "@/core/constants/images";

export {};

declare global {
    interface Mission {
        id: string;
        title: string;
        image: keyof typeof IMAGES;
        demo: DemoId;
        /** Movimento antes de o jogador trocar o exercício. */
        original?: DemoId;
        total: number;
        unit: Unit;
        tasks: string[];
    };
}