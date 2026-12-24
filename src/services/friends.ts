import { getWeekKey } from "@/core/utils/date";
import { apiFetch } from "./api";

type Player = { id: string; username: string };

export type Friends = {
  /** Código que o jogador passa aos amigos. */
  code: string;
  /** O jogador e os amigos, do maior para o menor XP da semana. */
  ranking: (Player & { level: number; weekXp: number })[];
  requests: Player[];
  sent: Player[];
};

export const getFriends = () => apiFetch<Friends>(`/friends?week=${getWeekKey()}`);

const send = (method: string, body: object) =>
  apiFetch<void>("/friends", { method, body: JSON.stringify(body) });

export const inviteFriend = (code: string) => send("POST", { code });
export const acceptFriend = (id: string) => send("PUT", { id });
export const removeFriend = (id: string) => send("DELETE", { id });
