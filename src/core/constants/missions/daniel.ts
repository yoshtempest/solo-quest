import type { BossMission } from "./types";
import { Ruler, Target, Scale } from "lucide-react";

export const DANIEL_MISSIONS: BossMission[] = [
  {
    id: 1,
    title: "Forma Absoluta",
    image: Ruler,
    demo: "pushup",
    total: 50,
    unit: "rep",
    tasks: [
      "Flexão tradicional com descida lenta (3s)",
      "Pausa de 1s no ponto mais baixo",
      "Suba mantendo o corpo completamente alinhado"
    ]
  },
  {
    id: 2,
    title: "Controle no Vazio",
    image: Target,
    demo: "pullup",
    total: 50,
    unit: "rep",
    tasks: [
      "Barra tradicional",
      "Segure 1s no topo antes de descer",
      "Desça de forma controlada, sem soltar o corpo"
    ]
  },
  {
    id: 3,
    title: "Equilíbrio Perfeito",
    image: Scale,
    demo: "squat",
    total: 50,
    unit: "rep",
    tasks: [
      "Agachamento unilateral assistido (pistol assistido)",
      "Controle total na descida",
      "Troque a perna a cada repetição"
    ]
  }
];
