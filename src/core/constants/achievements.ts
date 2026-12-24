import type { LucideIcon } from "lucide-react";
import {
  BicepsFlexed, BookOpenCheck, CalendarCheck, CalendarHeart, CalendarClock, Castle, Crown, Dumbbell, Flame, Footprints, Gem,
  Hammer, Map, MoonStar, Mountain, PackageOpen, Shield, Sparkles, Star, Timer,
} from "lucide-react";
import { TOTAL_BATTLES } from "@/core/constants/campaign/chapters";
import { SLOTS } from "@/core/constants/items";
import { MAX_UPGRADE } from "@/core/utils/upgrade";
import type { Journey } from "@/core/utils/journey";

export type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  goal: number;
  progress: (journey: Journey) => number;
};

/** O `id` fica salvo no progresso do jogador: não renomeie. */
export const ACHIEVEMENTS: Achievement[] = [
  { id: "primeira-batalha", name: "Primeiro Passo", description: "Vença uma batalha da campanha", icon: Map, goal: 1, progress: j => j.battlesWon },
  { id: "capitulo-1", name: "Das Cinzas", description: "Conclua o capítulo 1", icon: Flame, goal: 1, progress: j => j.chaptersWon },
  { id: "capitulo-2", name: "Fora da Mata", description: "Conclua o capítulo 2", icon: Mountain, goal: 2, progress: j => j.chaptersWon },
  { id: "capitulo-3", name: "De Pé", description: "Conclua o capítulo 3", icon: BookOpenCheck, goal: 3, progress: j => j.chaptersWon },
  { id: "capitulo-4", name: "O Trono Vazio", description: "Conclua a campanha", icon: Crown, goal: 4, progress: j => j.chaptersWon },
  { id: "pesadelo", name: "Sem Dormir", description: "Vença todas as batalhas no Pesadelo", icon: MoonStar, goal: TOTAL_BATTLES, progress: j => j.nightmaresWon },

  { id: "torre-10", name: "Vista Bonita", description: "Vença o andar 10 da torre", icon: Castle, goal: 10, progress: j => j.towerBest },
  { id: "torre-50", name: "Acima das Nuvens", description: "Vença o andar 50 da torre", icon: Castle, goal: 50, progress: j => j.towerBest },

  { id: "ofensiva-3", name: "Aquecendo", description: "Treine 3 dias seguidos", icon: CalendarCheck, goal: 3, progress: j => j.streak },
  { id: "ofensiva-7", name: "Semana Cheia", description: "Treine 7 dias seguidos", icon: CalendarCheck, goal: 7, progress: j => j.streak },
  { id: "ofensiva-30", name: "Virou Hábito", description: "Treine 30 dias seguidos", icon: CalendarHeart, goal: 30, progress: j => j.streak },

  { id: "nivel-10", name: "Deixou de Ser Frango", description: "Chegue ao nível 10", icon: Star, goal: 10, progress: j => j.level },
  { id: "nivel-50", name: "Meio Caminho", description: "Chegue ao nível 50", icon: Star, goal: 50, progress: j => j.level },
  { id: "nivel-100", name: "Lenda Suprema", description: "Chegue ao nível 100", icon: Sparkles, goal: 100, progress: j => j.level },

  { id: "equipado", name: "Pronto para Tudo", description: "Use um item em cada espaço", icon: Shield, goal: SLOTS.length, progress: j => j.slotsFilled },
  { id: "lendario", name: "Achado Raro", description: "Encontre um item lendário", icon: Gem, goal: 1, progress: j => j.legendaries },
  { id: "melhoria", name: "Mão de Ferreiro", description: `Leve um equipamento ao +${MAX_UPGRADE}`, icon: Hammer, goal: MAX_UPGRADE, progress: j => j.bestUpgrade },
  { id: "colecao", name: "Colecionador", description: "Tenha 10 equipamentos diferentes", icon: PackageOpen, goal: 10, progress: j => j.equipmentOwned },

  { id: "evento-1", name: "Hora Marcada", description: "Vença um evento", icon: CalendarClock, goal: 1, progress: j => j.eventsWon },
  { id: "evento-10", name: "Presença Confirmada", description: "Vença 10 eventos", icon: CalendarClock, goal: 10, progress: j => j.eventsWon },

  { id: "missoes-50", name: "Suor Diário", description: "Conclua 50 missões", icon: Dumbbell, goal: 50, progress: j => j.missions },
  { id: "repeticoes-5000", name: "Cinco Mil", description: "Some 5.000 repetições", icon: BicepsFlexed, goal: 5000, progress: j => j.reps },
  { id: "distancia-42", name: "Maratona", description: "Some 42 km", icon: Footprints, goal: 42, progress: j => j.km },
  { id: "tempo-10h", name: "Dez Horas", description: "Some 10 horas de treino cronometrado", icon: Timer, goal: 10, progress: j => j.hours },
];
