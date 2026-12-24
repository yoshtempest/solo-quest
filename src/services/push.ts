import { apiFetch } from "./api";
import { hasSession } from "./auth";
import { updateReminder } from "./reminder";

async function getPushManager() {
  if (!("serviceWorker" in navigator)) return undefined;
  const registration = await navigator.serviceWorker.getRegistration();
  return registration?.pushManager;
}

const toBytes = (text: string) =>
  Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), letter => letter.charCodeAt(0));

const isSameKey = (used: ArrayBuffer | null, key: Uint8Array) =>
  used !== null && String(new Uint8Array(used)) === String(key);

/**
 * Pede ao servidor para lembrar na hora certa, mesmo com o app fechado.
 * Precisa de conta; sem ela, ou se falhar, vale só o lembrete do próprio aparelho.
 */
export async function schedulePush(hour: number): Promise<boolean> {
  if (!hasSession()) return false;
  try {
    const manager = await getPushManager();
    if (!manager) return false;
    const { publicKey } = await apiFetch<{ publicKey: string }>("/reminder");
    const key = toBytes(publicKey);
    let subscription = await manager.getSubscription();
    // feita com a chave de outro servidor: não receberia nada deste
    if (subscription && !isSameKey(subscription.options.applicationServerKey, key)) {
      await subscription.unsubscribe();
      subscription = null;
    }
    const { endpoint } = subscription ??
      await manager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    await apiFetch<void>("/reminder", {
      method: "PUT",
      body: JSON.stringify({ endpoint, hour, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone }),
    });
    await updateReminder({ isRemote: true });
    return true;
  } catch {
    return false;
  }
}

/** Cancela o aviso do servidor neste aparelho. */
export async function cancelPush() {
  try {
    const subscription = await (await getPushManager())?.getSubscription();
    if (!subscription) return;
    await updateReminder({ isRemote: false });
    const { endpoint } = subscription;
    // sem inscrição o navegador recusa o aviso, mesmo que o servidor não receba o pedido abaixo
    await subscription.unsubscribe();
    await apiFetch<void>("/reminder", { method: "DELETE", body: JSON.stringify({ endpoint }) });
  } catch {
    // sem conexão: o servidor apaga a inscrição quando o navegador a recusar
  }
}
