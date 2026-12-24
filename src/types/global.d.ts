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
        total: number;
        unit: Unit;
        tasks: string[];
    };
}