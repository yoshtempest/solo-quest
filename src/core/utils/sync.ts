/** Progresso salvo, por chave do localStorage (sem o prefixo "soloquest:"). */
export type Progress = Record<string, unknown>;

type Kind = "object" | "array" | "number" | "string";

/** Tudo o que faz parte do progresso. Preferências do aparelho (som, tema) ficam de fora. */
const FIELDS: Record<string, Kind[]> = {
  achievements: ["array"],
  bossProgress: ["object"],
  bossesDefeated: ["number"],
  campaign: ["object"],
  campaignScenes: ["array"],
  coins: ["number"],
  dailyMissions: ["object"],
  dailyRewards: ["object"],
  equipped: ["object"],
  eventsWon: ["array"],
  fitness: ["string"],
  history: ["object"],
  inventory: ["object"],
  rest: ["object"],
  stats: ["object"],
  streak: ["object"],
  swaps: ["object"],
  tower: ["object"],
  upgrades: ["object"],
  volume: ["object"],
  weeklyMissions: ["object"],
  xp: ["object"],
};

export const PROGRESS_FIELDS = Object.keys(FIELDS);

function kindOf(value: unknown) {
  if (Array.isArray(value)) return "array";
  return value === null ? "null" : typeof value;
}

/** Mantém só os campos conhecidos e com o tipo certo, sempre na mesma ordem. */
export function cleanProgress(data: unknown): Progress {
  if (kindOf(data) !== "object") return {};
  const source = data as Progress;
  return Object.fromEntries(
    PROGRESS_FIELDS
      .filter(field => FIELDS[field].includes(kindOf(source[field]) as Kind))
      .map(field => [field, source[field]])
  );
}

/** Falso para quem acabou de abrir o jogo e ainda não tem o que perder. */
export function hasProgress(progress: Progress) {
  const xp = progress.xp as { level?: number; currentXp?: number } | undefined;
  return (xp?.level ?? 1) > 1 || (xp?.currentXp ?? 0) > 0 ||
    ["history", "campaign", "inventory", "bossProgress"].some(
      field => Object.keys((progress[field] as object | undefined) ?? {}).length > 0
    );
}

/** Última sincronização feita neste aparelho. */
export type SyncState = { userId: string; version: number; saved: string };

export type SyncAction = "nothing" | "upload" | "download" | "ask";

type Params = {
  userId: string;
  local: Progress;
  remote: { version: number; data: Progress | null };
  last: SyncState | null;
};

/** Decide o que fazer sem nunca descartar progresso sozinho: na dúvida, o jogador escolhe. */
export function decideSync({ userId, local, remote, last }: Params): SyncAction {
  const localText = JSON.stringify(local);
  if (remote.data && localText === JSON.stringify(remote.data)) return "nothing";

  if (last?.userId === userId) {
    const changed = localText !== last.saved;
    if (remote.version === last.version) return changed ? "upload" : "nothing";
    return changed ? "ask" : "download";
  }

  // primeira vez desta conta neste aparelho
  if (!hasProgress(local)) return remote.data ? "download" : "upload";
  // o progresso daqui é de outra conta, ou a conta já tem o seu
  return last || remote.data ? "ask" : "upload";
}
