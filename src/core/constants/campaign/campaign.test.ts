import { expect, test } from "vitest";
import { CHAPTERS, getBattle, getEnemyAttack, TOTAL_BATTLES } from "./chapters";
import { CAMPAIGN_MODES } from "./modes";
import { CHAPTER_SCENES } from "./story";

test("são 4 capítulos de 12 batalhas, cada um com suas cenas", () => {
  expect(CHAPTERS).toHaveLength(4);
  expect(CHAPTER_SCENES).toHaveLength(4);
  for (const chapter of CHAPTERS) expect(chapter.enemies).toHaveLength(12);
  expect(getBattle(TOTAL_BATTLES - 1).enemy.name).toBe("O Coletor");
});

test("cada modo é mais forte que o anterior", () => {
  for (let battle = 0; battle < TOTAL_BATTLES; battle++) {
    const attacks = CAMPAIGN_MODES.map(mode => getEnemyAttack(battle, mode));
    expect(attacks).toEqual([...attacks].sort((a, b) => a - b));
  }
});
