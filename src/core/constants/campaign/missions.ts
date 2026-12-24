import type { LucideIcon } from "lucide-react";
import { Dumbbell, Flame, Footprints } from "lucide-react";
import type { BossMission } from "@/core/constants/missions/types";
import type { CampaignMode } from "./modes";

type Exercise = Omit<BossMission, "id" | "image">;

const UPPER: Exercise[] = [
  { title: "Flexão", demo: "pushup", total: 10, unit: "rep", tasks: ["Flexão tradicional", "Corpo reto da cabeça aos pés", "Use os joelhos se precisar"] },
  { title: "Dips no banco", demo: "dips", total: 10, unit: "rep", tasks: ["Mãos apoiadas em um banco firme", "Desça até os cotovelos formarem 90°", "Suba sem travar os cotovelos"] },
  { title: "Flexão aberta", demo: "pushup", total: 8, unit: "rep", tasks: ["Mãos além da largura dos ombros", "Desça de forma controlada", "Contraia o peito na subida"] },
  { title: "Flexão diamante", demo: "pushup", total: 6, unit: "rep", tasks: ["Mãos juntas sob o peito", "Cotovelos próximos ao corpo", "Use os joelhos se precisar"] },
];

const CORE: Exercise[] = [
  { title: "Prancha", demo: "plank", total: 30, unit: "sec", tasks: ["Antebraços no chão", "Abdômen e glúteos contraídos", "Pode dividir em blocos"] },
  { title: "Abdominal", demo: "crunch", total: 15, unit: "rep", tasks: ["Abdominal tradicional", "Não puxe o pescoço", "Expire na subida"] },
  { title: "Elevação de pernas", demo: "legRaise", total: 10, unit: "rep", tasks: ["Deitado, pernas estendidas", "Desça sem encostar no chão", "Lombar colada no chão"] },
];

const LEGS: Exercise[] = [
  { title: "Agachamento", demo: "squat", total: 15, unit: "rep", tasks: ["Agachamento tradicional", "Calcanhares no chão", "Tronco ereto"] },
  { title: "Avanço", demo: "lunge", total: 12, unit: "rep", tasks: ["Alterne as pernas", "Joelho de trás próximo ao chão", "Passada firme e estável"] },
  { title: "Ponte de glúteo", demo: "bridge", total: 15, unit: "rep", tasks: ["Deitado, pés no chão", "Suba o quadril e segure 1s", "Desça devagar"] },
  { title: "Panturrilha em pé", demo: "calfRaise", total: 20, unit: "rep", tasks: ["Suba na ponta dos pés", "Pausa no topo", "Desça de forma controlada"] },
  { title: "Polichinelo", demo: "jumpingJack", total: 25, unit: "rep", tasks: ["Ritmo constante", "Aterrisse com suavidade", "Respire pelo nariz"] },
];

/** Três exercícios (superior, core e inferior) que variam com `seed`, no volume pedido. */
export function pickMissions(seed: number, factor: number): BossMission[] {
  const picks: [Exercise, LucideIcon][] = [
    [UPPER[seed % UPPER.length], Dumbbell],
    [CORE[seed % CORE.length], Flame],
    [LEGS[seed % LEGS.length], Footprints],
  ];

  return picks.map(([exercise, image], index) => ({
    ...exercise,
    id: index + 1,
    image,
    total: Math.round(exercise.total * factor),
  }));
}

/** +10% de volume a cada 4 batalhas, além do modo. */
export const getCampaignMissions = (battle: number, mode: CampaignMode) =>
  pickMissions(battle, (1 + Math.floor(battle / 4) * 0.1) * mode.repsMultiplier);
