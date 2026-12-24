import type { Unit } from "@/core/utils/goal";
import IMAGES from "@/core/constants/images";

export {};

declare global {
    interface Mission {
        id: string;
        title: string;
        image: keyof typeof IMAGES;
        total: number;
        unit: Unit;
        tasks: string[];
    };
}