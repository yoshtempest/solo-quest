export const CAMPAIGN_MODES = [
  { id: "facil", name: "Fácil", repsMultiplier: 1, attackMultiplier: 1, xp: 20 },
  { id: "normal", name: "Normal", repsMultiplier: 1.5, attackMultiplier: 1.5, xp: 40 },
  { id: "dificil", name: "Difícil", repsMultiplier: 2, attackMultiplier: 2.2, xp: 70 },
  { id: "pesadelo", name: "Pesadelo", repsMultiplier: 3, attackMultiplier: 3, xp: 120 },
] as const;

export type CampaignMode = (typeof CAMPAIGN_MODES)[number];
export type CampaignModeId = CampaignMode["id"];
