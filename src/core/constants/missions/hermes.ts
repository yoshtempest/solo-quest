import type { BossMission } from "./types";
import { Zap, ZapOff, Footprints } from "lucide-react";

export const HERMES_MISSIONS: BossMission[] = [
  {
    id: 1,
    title: "Viajante Persistente",
    image: Zap,
    demo: "jumpingJack",
    total: 50,
    unit: "rep",
    tasks: [
      "Polichinelo em ritmo acelerado",
      "Aterrisse sempre com os pés leves",
      "Movimento contínuo, sem pausas longas"
    ]
  },
  {
    id: 2,
    title: "Arranque Celestial",
    image: ZapOff,
    demo: "squat",
    total: 50,
    unit: "rep",
    tasks: [
      "Agachamento com salto",
      "Salte o mais rápido possível após tocar o chão",
      "Use os braços para impulsão"
    ]
  },
  {
    id: 3,
    title: "Passos do mensageiro",
    image: Footprints,
    demo: "run",
    total: 50,
    unit: "rep",
    tasks: [
      "Skips (joelhos altos alternados)",
      "Contato rápido dos pés com o chão",
      "Mantenha o tronco relaxado"
    ]
  }
];
