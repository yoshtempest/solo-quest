const CHECK_INTERVAL = 60 * 60 * 1000;

/** Avisa quando uma versão nova do app já foi baixada e só espera para assumir. */
export function watchForUpdate(onReady: (worker: ServiceWorker) => void) {
  if (!("serviceWorker" in navigator)) return () => {};
  let isActive = true;
  let registration: ServiceWorkerRegistration | undefined;

  const report = () => {
    // sem versão anterior no comando, é a primeira instalação
    if (isActive && registration?.waiting && registration.active) onReady(registration.waiting);
  };
  const check = () => {
    if (document.visibilityState === "visible") void registration?.update().catch(() => undefined);
  };
  const onUpdateFound = () => registration?.installing?.addEventListener("statechange", report);

  void navigator.serviceWorker.ready.then(ready => {
    if (!isActive) return;
    registration = ready;
    registration.addEventListener("updatefound", onUpdateFound);
    registration.installing?.addEventListener("statechange", report);
    report();
  });
  const timer = setInterval(check, CHECK_INTERVAL);
  document.addEventListener("visibilitychange", check);

  return () => {
    isActive = false;
    clearInterval(timer);
    document.removeEventListener("visibilitychange", check);
    registration?.removeEventListener("updatefound", onUpdateFound);
  };
}

/** Troca para a versão nova e reabre o app. A luta em andamento fica salva. */
export function applyUpdate(worker: ServiceWorker) {
  worker.addEventListener("statechange", () => {
    if (worker.state === "activated") window.location.reload();
  });
  worker.postMessage("SKIP_WAITING");
}
