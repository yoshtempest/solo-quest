import { expect, test } from "vitest";
import { CHAPTERS, getBattle, getEnemyAttack, TOTAL_BATTLES } from "./chapters";
import { CAMPAIGN_MODES } from "./modes";
import { BOSS_SPRITES } from "@/core/constants/bosses/sprites";
import { ENEMY_SPRITES, SPRITE_COLORS } from "./sprites";
import { CHAPTER_SCENES } from "./story";
import { getSpritePaths, parseSprite } from "@/core/utils/sprite";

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

test("todo inimigo tem um desenho de 16x16, só com cores da paleta", () => {
  const names = CHAPTERS.flatMap(chapter => chapter.enemies.map(enemy => enemy.name));
  expect(Object.keys(ENEMY_SPRITES).sort()).toEqual([...names].sort());
  for (const [name, sprite] of Object.entries({ ...ENEMY_SPRITES, ...BOSS_SPRITES })) {
    const rows = parseSprite(sprite);
    expect(rows.map(row => row.length), name).toEqual(Array(16).fill(16));
    expect(Object.keys(getSpritePaths(rows)).filter(color => !(color in SPRITE_COLORS)), name).toEqual([]);
  }
});
