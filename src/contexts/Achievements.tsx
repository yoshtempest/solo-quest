import type { ReactNode } from "react";
import { AchievementsContext, useAchievementsProgress } from "@/hooks/useAchievements";

export function AchievementsProvider({ children }: { children: ReactNode }) {
  const achievements = useAchievementsProgress();
  return (
    <AchievementsContext.Provider value={achievements}>
      {children}
    </AchievementsContext.Provider>
  );
}
