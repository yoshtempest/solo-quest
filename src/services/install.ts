interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

// o evento pode chegar antes do React montar, por isso fica fora dos componentes
let promptEvent: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function update(event: InstallPromptEvent | null) {
  promptEvent = event;
  listeners.forEach(listener => listener());
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  update(event as InstallPromptEvent);
});
window.addEventListener("appinstalled", () => update(null));

export function subscribeInstall(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function canInstall() {
  return promptEvent !== null;
}

export async function installApp() {
  const event = promptEvent;
  update(null); // cada evento só pode ser usado uma vez
  await event?.prompt();
}

/** O iOS não dispara beforeinstallprompt: a instalação é manual. */
export function needsManualInstall() {
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  return isIos && !window.matchMedia("(display-mode: standalone)").matches;
}
