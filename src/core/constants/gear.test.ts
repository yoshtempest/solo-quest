import { expect, test } from "vitest";
import { getSpritePaths } from "@/core/utils/sprite";
import { SPRITE_COLORS } from "./campaign/sprites";
import { GEAR } from "./gear";
import { ITEMS } from "./items";

test("todo equipamento tem um desenho próprio, só com cores da paleta", () => {
  const ids = ITEMS.filter(item => "slot" in item).map(item => item.id);
  expect(Object.keys(GEAR).sort()).toEqual([...ids].sort());
  expect(new Set(Object.values(GEAR).map(pieces => JSON.stringify(pieces))).size).toBe(ids.length);
  for (const [id, pieces] of Object.entries(GEAR)) {
    for (const { rows } of pieces) {
      expect(new Set(rows.map(row => row.length)).size, id).toBe(1);
      expect(Object.keys(getSpritePaths(rows)).filter(color => !(color in SPRITE_COLORS)), id).toEqual([]);
    }
  }
});
