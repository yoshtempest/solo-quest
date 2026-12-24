import type { LucideIcon } from "lucide-react";
import type { CampaignMode } from "./modes";
import {
  Anchor, Axe, Bell, Bird, Bone, Bug, Cat, Church, Coins, Crown, DoorClosed, Dog, Droplets, Ear, Eye,
  Feather, Flame, Gavel, Ghost, Hammer, HandMetal, HeartCrack, Hourglass, Key, Link, Moon, Mountain,
  PawPrint, Pickaxe, Rat, Scale, ScrollText, Shell, Shield, ShieldAlert, Skull, Snowflake, Squirrel,
  Swords, Target, TreeDeciduous, TreePine, Turtle, UserX, VenetianMask, Wheat, Wind, Worm,
} from "lucide-react";

export type Enemy = {
  name: string;
  title: string;
  icon: LucideIcon;
};

export type Chapter = {
  id: number;
  name: string;
  /** 12 batalhas; a última é o chefe do capítulo. */
  enemies: Enemy[];
};

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    name: "Cinzas",
    enemies: [
      { name: "Rato de Pira", title: "o que engordou no incêndio", icon: Rat },
      { name: "Cão sem Dono", title: "que ainda guarda a casa", icon: Dog },
      { name: "Saqueador", title: "o que voltou pelas alianças", icon: Coins },
      { name: "Corvo Gordo", title: "o que não tem mais fome", icon: Bird },
      { name: "Espantalho", title: "vestido com roupas conhecidas", icon: Wheat },
      { name: "Fogo-Fátuo", title: "a brasa que não apaga", icon: Flame },
      { name: "Coveiro", title: "o que cobra por corpo", icon: Pickaxe },
      { name: "Vizinho", title: "o que abriu o portão", icon: DoorClosed },
      { name: "Sineiro", title: "o que não tocou o sino", icon: Bell },
      { name: "Lenhador", title: "o que trancou as portas", icon: Axe },
      { name: "Sombra do Porão", title: "você, naquela noite", icon: Ghost },
      { name: "Varro", title: "o Portador da Tocha", icon: Skull },
    ],
  },
  {
    id: 2,
    name: "A Mata sem Pássaros",
    enemies: [
      { name: "Verme da Raiz", title: "o que cresce no escuro", icon: Worm },
      { name: "Lince Cego", title: "o que caça pelo medo", icon: Cat },
      { name: "Enxame", title: "a fome de mil bocas", icon: Bug },
      { name: "Rastreador", title: "o que conhece suas pegadas", icon: PawPrint },
      { name: "Casca Oca", title: "a árvore que respira", icon: TreeDeciduous },
      { name: "Escuta", title: "o que ouve você chorar", icon: Ear },
      { name: "Roedor de Ossos", title: "o que não deixa rastro", icon: Squirrel },
      { name: "Arqueiro Mudo", title: "o que nunca errou", icon: Target },
      { name: "Afogada", title: "a que pede companhia", icon: Droplets },
      { name: "Velho Casco", title: "o que esqueceu de morrer", icon: Turtle },
      { name: "Pinheiro dos Nomes", title: "onde penduram as listas", icon: TreePine },
      { name: "Irena", title: "a Caçadora de Órfãos", icon: Feather },
    ],
  },
  {
    id: 3,
    name: "A Cidade que Ajoelhou",
    enemies: [
      { name: "Porteiro", title: "o que escolhe quem entra", icon: Key },
      { name: "Cobrador", title: "o que aceita filhos", icon: Scale },
      { name: "Máscara Risonha", title: "a festa obrigatória", icon: VenetianMask },
      { name: "Escriba", title: "o que riscou seu sobrenome", icon: ScrollText },
      { name: "Ferreiro", title: "o que faz correntes pequenas", icon: Hammer },
      { name: "Vigia", title: "o que viu e não contou", icon: Eye },
      { name: "Devoto", title: "o que agradece a dor", icon: Church },
      { name: "Estivador", title: "o que carrega os caixotes", icon: Anchor },
      { name: "Guarda Partido", title: "o que já foi pai", icon: ShieldAlert },
      { name: "Carrasco", title: "o que dorme bem", icon: Gavel },
      { name: "Acorrentado", title: "o que não quer ser solto", icon: Link },
      { name: "Juiz Oren", title: "o que assinou a sua noite", icon: Swords },
    ],
  },
  {
    id: 4,
    name: "O Trono Oco",
    enemies: [
      { name: "Vento Norte", title: "o que apaga as fogueiras", icon: Wind },
      { name: "Sentinela de Gelo", title: "de pé desde o primeiro inverno", icon: Snowflake },
      { name: "Colosso", title: "a montanha que recusa", icon: Mountain },
      { name: "Casulo", title: "o que guarda vozes", icon: Shell },
      { name: "Lua Falsa", title: "a noite que não termina", icon: Moon },
      { name: "Ossário", title: "os que tentaram antes", icon: Bone },
      { name: "Punho Branco", title: "a última guarda", icon: HandMetal },
      { name: "Escudo do Rei", title: "o que nunca perguntou por quê", icon: Shield },
      { name: "Ampulheta", title: "os anos que você perdeu", icon: Hourglass },
      { name: "Eco da Mãe", title: "a voz que ele roubou", icon: HeartCrack },
      { name: "O Sem Rosto", title: "o que você pode virar", icon: UserX },
      { name: "O Coletor", title: "Rei do Trono Oco", icon: Crown },
    ],
  },
];

export const BATTLES_PER_CHAPTER = 12;
export const TOTAL_BATTLES = CHAPTERS.length * BATTLES_PER_CHAPTER;

/** `battle` é o índice global, de 0 a 47. */
export function getBattle(battle: number) {
  const chapter = CHAPTERS[Math.floor(battle / BATTLES_PER_CHAPTER)];
  const position = battle % BATTLES_PER_CHAPTER;
  return {
    chapter,
    number: position + 1,
    enemy: chapter.enemies[position],
    isChapterBoss: position === BATTLES_PER_CHAPTER - 1,
  };
}

/** Dano médio de cada contra-ataque: cresce a cada batalha, com um salto nos chefes. */
export function getEnemyAttack(battle: number, mode: CampaignMode) {
  const base = (8 + battle) * (getBattle(battle).isChapterBoss ? 1.3 : 1);
  return Math.round(base * mode.attackMultiplier);
}
