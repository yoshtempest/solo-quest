import {
  cleanProgress, decideSync, PROGRESS_FIELDS, type Progress, type SyncState,
} from "@/core/utils/sync";
import { apiFetch } from "@/services/api";

const PREFIX = "soloquest:";
const SYNC_KEY = `${PREFIX}sync`;

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

/** Todo o progresso deste aparelho. */
export function collectProgress(): Progress {
  const days = Number(localStorage.getItem("offensiveDays")) || 0;
  const lastDate = localStorage.getItem("lastXpDate");
  return cleanProgress({
    ...Object.fromEntries(PROGRESS_FIELDS.map(field => [field, read(PREFIX + field)])),
    // a ofensiva é anterior ao prefixo "soloquest:" e tem chaves próprias
    streak: lastDate ? { days, lastDate } : null,
  });
}

/** Troca o progresso do aparelho e reabre o app, para as telas lerem os dados novos. */
export function replaceProgress(data: Progress) {
  const { streak, ...fields } = cleanProgress(data);
  for (const field of PROGRESS_FIELDS) {
    if (field in fields) localStorage.setItem(PREFIX + field, JSON.stringify(fields[field]));
    else localStorage.removeItem(PREFIX + field);
  }
  const { days, lastDate } = (streak ?? {}) as { days?: number; lastDate?: string };
  if (days && lastDate) {
    localStorage.setItem("offensiveDays", String(days));
    localStorage.setItem("lastXpDate", lastDate);
  } else {
    localStorage.removeItem("offensiveDays");
    localStorage.removeItem("lastXpDate");
  }
  window.location.reload();
}

type Remote = { version: number; data: Progress | null };

const getLast = () => read(SYNC_KEY) as SyncState | null;

function remember(userId: string, version: number, progress: Progress) {
  const state: SyncState = { userId, version, saved: JSON.stringify(progress) };
  localStorage.setItem(SYNC_KEY, JSON.stringify(state));
}

export function hasUnsyncedChanges() {
  return getLast()?.saved !== JSON.stringify(collectProgress());
}

/** Envia o progresso do aparelho por cima da versão `version` da conta. */
export async function uploadProgress(userId: string, version: number) {
  const progress = collectProgress();
  const result = await apiFetch<{ version: number }>("/progress", {
    method: "PUT",
    body: JSON.stringify({ version, data: progress }),
  });
  remember(userId, result.version, progress);
}

/** O progresso deste aparelho deixa de pertencer a uma conta. */
export const forgetSync = () => localStorage.removeItem(SYNC_KEY);

/** Traz o progresso da conta. Sem nada salvo nela, começa um jogo novo. */
export function downloadProgress(userId: string, remote: Remote) {
  const data = cleanProgress(remote.data);
  remember(userId, remote.version, data);
  replaceProgress(data);
}

/** Sincroniza com a conta. Devolve o progresso dela se o jogador precisar escolher entre os dois. */
export async function syncProgress(userId: string): Promise<Remote | null> {
  const remote = await apiFetch<Remote>("/progress");
  const local = collectProgress();
  const action = decideSync({ userId, local, remote, last: getLast() });

  if (action === "ask") return remote;
  if (action === "upload") await uploadProgress(userId, remote.version);
  if (action === "download") downloadProgress(userId, remote);
  if (action === "nothing") remember(userId, remote.version, local);
  return null;
}

export function exportBackup() {
  const content = JSON.stringify({ app: "soloquest", progress: collectProgress() });
  const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "soloquest-backup.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Lê um backup, ou devolve null se o arquivo não for um. */
export async function readBackup(file: File): Promise<Progress | null> {
  try {
    const backup = JSON.parse(await file.text());
    const progress = cleanProgress(backup.progress);
    const level = (progress.xp as { level?: unknown } | undefined)?.level;
    return backup.app === "soloquest" && Number.isInteger(level) ? progress : null;
  } catch {
    return null;
  }
}
