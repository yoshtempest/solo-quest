import { useEffect, type ReactNode } from "react";
import { ThemeContext, type Theme } from "@/hooks/useTheme";
import { usePersistentState } from "@/hooks/usePersistentState";

export function ThemeProvider({ children }: { children: ReactNode }) {
  // chave nova: a antiga ("theme") era gravada sozinha como "light" mesmo sem o jogador escolher
  const [theme, setTheme] = usePersistentState<Theme>("theme", "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
