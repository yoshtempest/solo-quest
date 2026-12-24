// Usado pela página e pelo service worker (src/sw.js), por isso só importa caminhos relativos.
// O estado fica no Cache Storage porque o service worker não acessa o localStorage.
import { getTodayKey } from "../core/utils/date";

export const REMINDER_TAG = "boss-do-dia";

const CACHE = "soloquest-reminder";
const KEY = "/reminder.json";
// com o app fechado, o navegador escolhe a hora de acordar: evita a madrugada
const EARLIEST_BACKGROUND_HOUR = 8;

export type Reminder = {
  enabled: boolean;
  /** Hora local, de 0 a 23. */
  hour: number;
  /** Nome do chefão de cada dia da semana, começando no domingo. */
  bosses: string[];
  /** O servidor avisa na hora certa, mesmo com o app fechado. */
  isRemote?: boolean;
  lastShown?: string;
  lastFight?: string;
};

const DEFAULT: Reminder = { enabled: false, hour: 19, bosses: [] };

export async function readReminder(): Promise<Reminder> {
  const cache = await caches.open(CACHE);
  const stored = await cache.match(KEY);
  return stored ? { ...DEFAULT, ...(await stored.json()) } : DEFAULT;
}

export async function updateReminder(changes: Partial<Reminder>) {
  const reminder = { ...(await readReminder()), ...changes };
  const cache = await caches.open(CACHE);
  await cache.put(KEY, new Response(JSON.stringify(reminder)));
  return reminder;
}

/** Notifica no máximo uma vez por dia, e só se o chefão de hoje ainda estiver de pé. */
export async function remindIfNeeded(
  registration: ServiceWorkerRegistration,
  { inBackground = false } = {}
) {
  const reminder = await readReminder();
  if (inBackground && reminder.isRemote) return;
  const today = getTodayKey();
  const now = new Date();
  const earliest = inBackground ? EARLIEST_BACKGROUND_HOUR : reminder.hour;

  if (!reminder.enabled || now.getHours() < earliest) return;
  if (reminder.lastShown === today || reminder.lastFight === today) return;

  await showReminder(registration, reminder);
}

/** Mostra o lembrete. Um aviso do servidor sempre precisa virar notificação, por regra dos navegadores. */
export async function showReminder(registration: ServiceWorkerRegistration, { bosses }: Reminder) {
  const boss = bosses[new Date().getDay()] ?? "O chefão do dia";
  await registration.showNotification(`${boss} está esperando`, {
    body: "O chefão de hoje ainda está de pé. Entre e lute antes que o dia acabe.",
    icon: new URL("icon-192.png", registration.scope).href,
    tag: REMINDER_TAG,
    data: { url: new URL("boss", registration.scope).href },
  });
  await updateReminder({ lastShown: getTodayKey() });
}
