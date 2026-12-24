import type { LucideIcon } from "lucide-react";
import {
  Amphora, Axe, Crown, FlaskConical, FlaskRound, Footprints, Gem, HardHat, HatGlasses, Medal,
  Shield, ShieldCheck, ShieldHalf, Shirt, Sword, Swords, VenetianMask, Wind,
} from "lucide-react";

export type Rarity = "comum" | "raro" | "épico" | "lendário";
export const SLOTS = ["arma", "cabeça", "corpo", "pés", "amuleto"] as const;
export type Slot = (typeof SLOTS)[number];

export type Bonus = {
  maxHp?: number;
  defense?: number;
  crit?: number;
  dodge?: number;
};

type BaseItem = {
  id: string;
  name: string;
  icon: LucideIcon;
  rarity: Rarity;
};

export type Equipment = BaseItem & { slot: Slot; bonus: Bonus };
/** `heal` é a porcentagem da vida máxima recuperada. */
export type Potion = BaseItem & { heal: number };
export type Item = Equipment | Potion;

export const RARITY_COLOR: Record<Rarity, string> = {
  comum: "#8d8d8d",
  raro: "#3b82d6",
  épico: "#a855d8",
  lendário: "#e0a526",
};

export const ITEMS: Item[] = [
  { id: "pocao", name: "Poção de Vida", icon: FlaskConical, rarity: "comum", heal: 30 },
  { id: "pocao-grande", name: "Poção de Vida Grande", icon: FlaskRound, rarity: "raro", heal: 60 },
  { id: "elixir", name: "Elixir da Alvorada", icon: Amphora, rarity: "épico", heal: 100 },

  { id: "faca-cega", name: "Faca Cega", icon: Sword, rarity: "comum", slot: "arma", bonus: { crit: 3 } },
  { id: "machado-do-pai", name: "Machado do Pai", icon: Axe, rarity: "raro", slot: "arma", bonus: { crit: 7, maxHp: 10 } },
  { id: "laminas-gemeas", name: "Lâminas Gêmeas", icon: Swords, rarity: "épico", slot: "arma", bonus: { crit: 12, dodge: 3 } },
  { id: "fim-do-inverno", name: "Fim do Inverno", icon: Sword, rarity: "lendário", slot: "arma", bonus: { crit: 20, defense: 5 } },

  { id: "capuz", name: "Capuz de Viajante", icon: HatGlasses, rarity: "comum", slot: "cabeça", bonus: { maxHp: 10 } },
  { id: "elmo-de-ferro", name: "Elmo de Ferro", icon: HardHat, rarity: "raro", slot: "cabeça", bonus: { maxHp: 15, defense: 3 } },
  { id: "mascara-cinza", name: "Máscara Cinza", icon: VenetianMask, rarity: "épico", slot: "cabeça", bonus: { maxHp: 25, dodge: 5 } },
  { id: "coroa-oca", name: "Coroa Oca", icon: Crown, rarity: "lendário", slot: "cabeça", bonus: { maxHp: 50, defense: 6 } },

  { id: "gibao", name: "Gibão de Couro", icon: Shirt, rarity: "comum", slot: "corpo", bonus: { defense: 3 } },
  { id: "cota-de-malha", name: "Cota de Malha", icon: ShieldHalf, rarity: "raro", slot: "corpo", bonus: { defense: 7 } },
  { id: "placas-negras", name: "Placas Negras", icon: Shield, rarity: "épico", slot: "corpo", bonus: { defense: 12, maxHp: 10 } },
  { id: "couraca-do-juramento", name: "Couraça do Juramento", icon: ShieldCheck, rarity: "lendário", slot: "corpo", bonus: { defense: 18, maxHp: 30 } },

  { id: "botas-gastas", name: "Botas Gastas", icon: Footprints, rarity: "comum", slot: "pés", bonus: { dodge: 3 } },
  { id: "botas-do-batedor", name: "Botas do Batedor", icon: Footprints, rarity: "raro", slot: "pés", bonus: { dodge: 7 } },
  { id: "passo-do-vento", name: "Passo do Vento", icon: Wind, rarity: "épico", slot: "pés", bonus: { dodge: 12 } },

  { id: "medalha", name: "Medalha Riscada", icon: Medal, rarity: "comum", slot: "amuleto", bonus: { maxHp: 5, crit: 1 } },
  { id: "pedra-de-helena", name: "Pedra de Helena", icon: Gem, rarity: "raro", slot: "amuleto", bonus: { maxHp: 20, crit: 3 } },
  { id: "fita-da-lia", name: "Fita da Lia", icon: Gem, rarity: "lendário", slot: "amuleto", bonus: { maxHp: 40, crit: 8, dodge: 8 } },
];

export const POTIONS = ITEMS.filter(item => "heal" in item);

const ITEMS_BY_ID = new Map(ITEMS.map(item => [item.id, item]));

export function getItem(id: string) {
  return ITEMS_BY_ID.get(id);
}
