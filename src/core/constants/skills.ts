import type { LucideIcon } from "lucide-react";
import { HeartPulse, ShieldHalf, Zap } from "lucide-react";

export type SkillId = "golpe" | "guarda" | "folego";

/** Parte da vida máxima recuperada pelo Fôlego, em %. */
export const BREATH_HEAL = 30;

/** Uma só por luta: escolher qual e quando é a decisão do jogador. */
export const SKILLS: { id: SkillId; name: string; icon: LucideIcon; hint: string }[] = [
  { id: "golpe", name: "Golpe especial", icon: Zap, hint: "O próximo golpe atordoa o inimigo, que não revida" },
  { id: "guarda", name: "Guarda", icon: ShieldHalf, hint: "Você sofre metade do dano até o fim da luta" },
  { id: "folego", name: "Fôlego", icon: HeartPulse, hint: `Recupera ${BREATH_HEAL}% da vida agora` },
];
