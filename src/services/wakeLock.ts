/** Mantém a tela ligada até chamar a função devolvida. Sem suporte, não faz nada. */
export function keepScreenOn() {
  let lock: WakeLockSentinel | null = null;
  let isActive = true;

  async function request() {
    if (document.visibilityState !== "visible") return;
    try {
      const next = await navigator.wakeLock?.request("screen");
      if (isActive) lock = next;
      else void next?.release();
    } catch {
      // bateria fraca ou permissão negada: a tela segue a regra do aparelho
    }
  }

  // o navegador solta a trava quando o app sai da tela
  const onVisibilityChange = () => void request();
  document.addEventListener("visibilitychange", onVisibilityChange);
  void request();

  return () => {
    isActive = false;
    document.removeEventListener("visibilitychange", onVisibilityChange);
    void lock?.release();
  };
}
