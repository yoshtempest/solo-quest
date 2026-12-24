import type { LucideIcon } from "lucide-react";
import { Dumbbell, Flame, Footprints } from "lucide-react";
import type { BossMission } from "@/core/constants/missions/types";
import type { CampaignMode } from "./modes";

type Exercise = Omit<BossMission, "id" | "image">;

const UPPER: Exercise[] = [
  { title: "Flexão", total: 10, unit: "rep", tasks: ["Flexão tradicional", "Corpo reto da cabeça aos pés", "Use os joelhos se precisar"] },
  { title: "Dips no banco", total: 10, unit: "rep", tasks: ["Mãos apoiadas em um banco firme", "Desça até os cotovelos formarem 90°", "Suba sem travar os cotovelos"] },
  { title: "Flexão aberta", total: 8, unit: "rep", tasks: ["Mãos além da largura dos ombros", "Desça de forma controlada", "Contraia o peito na subida"] },
  { title: "Flexão diamante", total: 6, unit: "rep", tasks: ["Mãos juntas sob o peito", "Cotovelos próximos ao corpo", "Use os joelhos se precisar"] },
];

const CORE: Exercise[] = [
  { title: "Prancha", total: 30, unit: "sec", tasks: ["Antebraços no chão", "Abdômen e glúteos contraídos", "Pode dividir em blocos"] },
  { title: "Abdominal", total: 15, unit: "rep", tasks: ["Abdominal tradicional", "Não puxe o pescoço", "Expire na subida"] },
  { title: "Elevação de pernas", total: 10, unit: "rep", tasks: ["Deitado, pernas estendidas", "Desça sem encostar no chão", "Lombar colada no chão"] },
];

const LEGS: Exercise[] = [
  { title: "Agachamento", total: 15, unit: "rep", tasks: ["Agachamento tradicional", "Calcanhares no chão", "Tronco ereto"] },
  { title: "Avanço", total: 12, unit: "rep", tasks: ["Alterne as pernas", "Joelho de trás próximo ao chão", "Passada firme e estável"] },
  { title: "Ponte de glúteo", total: 15, unit: "rep", tasks: ["Deitado, pés no chão", "Suba o quadril e segure 1s", "Desça devagar"] },
  { title: "Panturrilha em pé", total: 20, unit: "rep", tasks: ["Suba na ponta dos pés", "Pausa no topo", "Desça de forma controlada"] },
  { title: "Polichinelo", total: 25, unit: "rep", tasks: ["Ritmo constante", "Aterrisse com suavidade", "Respire pelo nariz"] },
];

// +10% de volume a cada 4 batalhas
function volume(total: number, battle: number, mode: CampaignMode) {
  return Math.round(total * (1 + Math.floor(battle / 4) * 0.1) * mode.repsMultiplier);
}

/** Três exercícios (superior, core e inferior) que variam a cada batalha. */
export function getCampaignMissions(battle: number, mode: CampaignMode): BossMission[] {
  const picks: [Exercise, LucideIcon][] = [
    [UPPER[battle % UPPER.length], Dumbbell],
    [CORE[battle % CORE.length], Flame],
    [LEGS[battle % LEGS.length], Footprints],
  ];

  return picks.map(([exercise, image], index) => ({
    ...exercise,
    id: index + 1,
    image,
    total: volume(exercise.total, battle, mode),
  }));
}
