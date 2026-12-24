import { addDays, parseDateKey } from "@/core/utils/date";
import { EVENT_SPRITES } from "./sprites";

export type GameEvent = {
  /** Identifica esta edição: a recompensa sai uma vez por edição. */
  id: string;
  label: string;
  name: string;
  title: string;
  sprite: string;
  /** Último dia, YYYY-MM-DD. */
  endsOn: string;
};

type Boss = Pick<GameEvent, "name" | "title" | "sprite">;

/** Um por semana, em rodízio. */
export const WEEKLY_BOSSES: Boss[] = [
  { name: "Minotauro", title: "o que se perdeu primeiro", sprite: EVENT_SPRITES.minotauro },
  { name: "Hidra", title: "a que cresce a cada golpe", sprite: EVENT_SPRITES.hidra },
  { name: "Golem", title: "o que não conhece cansaço", sprite: EVENT_SPRITES.golem },
  { name: "Medusa", title: "a que espera você parar", sprite: EVENT_SPRITES.medusa },
  { name: "Dragão", title: "o dono do último fogo", sprite: EVENT_SPRITES.dragao },
  { name: "Lich", title: "o que adiou o descanso", sprite: EVENT_SPRITES.lich },
];

/** Datas no formato MM-DD, dentro do mesmo ano. */
export const SPECIAL_EVENTS: (Boss & { id: string; label: string; from: string; to: string })[] = [
  { id: "ano-novo", label: "Ano-Novo", from: "01-01", to: "01-07", name: "Meia-Noite", title: "a última hora do ano velho", sprite: EVENT_SPRITES["meia-noite"] },
  { id: "sao-joao", label: "Festa Junina", from: "06-13", to: "06-30", name: "Fogueira Viva", title: "a que pulou o jogador", sprite: EVENT_SPRITES.fogueira },
  { id: "folclore", label: "Mês do Folclore", from: "08-16", to: "08-31", name: "Saci", title: "o que ganha numa perna só", sprite: EVENT_SPRITES.saci },
  { id: "halloween", label: "Dia das Bruxas", from: "10-24", to: "11-02", name: "Rei Abóbora", title: "o que sorri no escuro", sprite: EVENT_SPRITES.abobora },
  { id: "natal", label: "Natal", from: "12-20", to: "12-31", name: "Krampus", title: "o que confere a lista", sprite: EVENT_SPRITES.krampus },
];

/** Evento do dia: uma data especial ou, no resto do ano, o chefão da semana. */
export function getEvent(today: string): GameEvent {
  const year = today.slice(0, 4);
  const day = today.slice(5);
  const special = SPECIAL_EVENTS.find(({ from, to }) => day >= from && day <= to);
  if (special) {
    const { id, label, name, title, sprite, to } = special;
    return { id: `${id}-${year}`, label, name, title, sprite, endsOn: `${year}-${to}` };
  }

  const monday = addDays(today, -((parseDateKey(today).getDay() + 6) % 7));
  const [y, m, d] = monday.split("-").map(Number);
  // em UTC toda semana tem 7 dias exatos, mesmo com horário de verão
  const week = Math.floor(Date.UTC(y, m - 1, d) / (7 * 24 * 60 * 60 * 1000));
  return {
    id: `semana-${monday}`,
    label: "Chefão da semana",
    ...WEEKLY_BOSSES[week % WEEKLY_BOSSES.length],
    endsOn: addDays(monday, 6),
  };
}

export const EVENT_REWARD = { xp: 300, coins: 100, tier: 3 };

/** Volume do evento, sobre o de uma batalha comum. */
export const EVENT_VOLUME = 2.5;

/** Acompanha o nível: dois golpes quase derrubam quem não usa equipamento, poção ou habilidade. */
export const getEventAttack = (level: number) => Math.round((100 + (level - 1) * 5) * 0.45);
