import { useEffect, useState } from "react";
import { DAILY_BOSSES } from "@/core/constants/bosses";
import {
  readReminder, remindIfNeeded, REMINDER_TAG, updateReminder, type Reminder,
} from "@/services/reminder";
import { cancelPush, schedulePush } from "@/services/push";
import { useUser } from "@/hooks/useUser";

const CHECK_INTERVAL = 60_000;

const isSupported =
  "Notification" in window && "serviceWorker" in navigator && "caches" in window;

type PeriodicSync = {
  register: (tag: string, options: { minInterval: number }) => Promise<void>;
  unregister: (tag: string) => Promise<void>;
};

function getPeriodicSync(registration: ServiceWorkerRegistration) {
  return (registration as ServiceWorkerRegistration & { periodicSync?: PeriodicSync }).periodicSync;
}

/** Com o app aberto em segundo plano, confere a cada minuto se já é hora de lembrar. */
export function useReminderCheck() {
  useEffect(() => {
    if (!isSupported) return;

    const timer = setInterval(async () => {
      if (document.visibilityState === "visible") return;
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration) await remindIfNeeded(registration);
    }, CHECK_INTERVAL);

    return () => clearInterval(timer);
  }, []);
}

/** Preferências do lembrete. `enable` devolve a mensagem de erro, se houver. */
export function useDailyReminder() {
  const { user } = useUser();
  const [reminder, setReminder] = useState<Reminder | null>(null);

  useEffect(() => {
    if (!isSupported) return;
    readReminder().then(async saved => {
      setReminder(saved);
      // ativou antes de entrar na conta, ou sem conexão: completa agora
      if (saved.enabled && !saved.isRemote && await schedulePush(saved.hour)) setReminder(await readReminder());
    });
  }, [user?.id]);

  async function enable(): Promise<string | null> {
    if ((await Notification.requestPermission()) !== "granted") {
      return "Permita as notificações nas configurações do navegador";
    }
    const registration = await navigator.serviceWorker.getRegistration();
    if (!registration) return "Notificações indisponíveis nesta versão do app";

    const bosses = Object.values(DAILY_BOSSES).map(boss => boss.name);
    const { hour } = await updateReminder({ enabled: true, bosses });
    await schedulePush(hour);
    setReminder(await readReminder());

    try {
      await getPeriodicSync(registration)?.register(REMINDER_TAG, {
        minInterval: 12 * 60 * 60 * 1000,
      });
    } catch {
      // só apps instalados recebem essa permissão; sem ela, o lembrete depende do app aberto
    }
    return null;
  }

  async function disable() {
    await cancelPush();
    setReminder(await updateReminder({ enabled: false }));
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration) await getPeriodicSync(registration)?.unregister(REMINDER_TAG);
  }

  async function changeHour(hour: number) {
    setReminder(await updateReminder({ hour }));
    if (await schedulePush(hour)) setReminder(await readReminder());
  }

  return { reminder, enable, disable, changeHour };
}
