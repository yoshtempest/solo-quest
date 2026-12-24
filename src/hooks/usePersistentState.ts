import { useEffect, useState } from "react";

function read<T>(key: string, initial: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? initial : (JSON.parse(stored) as T);
  } catch {
    return initial;
  }
}

/** useState que sobrevive a recarregar a página. */
export function usePersistentState<T>(name: string, initial: T) {
  const key = `soloquest:${name}`;
  const [value, setValue] = useState<T>(() => read(key, initial));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
