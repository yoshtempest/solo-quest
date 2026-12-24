import type { ReactNode } from "react";
import { CampaignContext, useCampaignProgress } from "@/hooks/useCampaign";

export function CampaignProvider({ children }: { children: ReactNode }) {
  const campaign = useCampaignProgress();
  return (
    <CampaignContext.Provider value={campaign}>
      {children}
    </CampaignContext.Provider>
  );
}
