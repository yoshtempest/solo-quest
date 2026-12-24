import { expect, test } from "vitest";
import { SPRITE_COLORS } from "@/core/constants/campaign/sprites";
import { addDays } from "@/core/utils/date";
import { getSpritePaths, parseSprite } from "@/core/utils/sprite";
import { getEvent, WEEKLY_BOSSES } from ".";
import { EVENT_SPRITES } from "./sprites";

test("o chefão da semana vale de segunda a domingo e depois muda", () => {
  const monday = getEvent("2026-03-02");
  expect(monday).toMatchObject({ id: "semana-2026-03-02", endsOn: "2026-03-08" });
  expect(getEvent("2026-03-08")).toEqual(monday);
  const names = WEEKLY_BOSSES.map((_, week) => getEvent(addDays("2026-03-02", week * 7)).name);
  expect(new Set(names).size).toBe(WEEKLY_BOSSES.length);
});

test("datas especiais tomam o lugar do chefão da semana, uma edição por ano", () => {
  expect(getEvent("2026-12-19").name).not.toBe("Krampus");
  expect(getEvent("2026-12-20")).toMatchObject({ id: "natal-2026", name: "Krampus", endsOn: "2026-12-31" });
  expect(getEvent("2027-01-01").id).toBe("ano-novo-2027");
  expect(getEvent("2027-12-25").id).toBe("natal-2027");
});

test("todo inimigo de evento tem um desenho de 16x16, só com cores da paleta", () => {
  for (const [name, sprite] of Object.entries(EVENT_SPRITES)) {
    const rows = parseSprite(sprite);
    expect(rows.map(row => row.length), name).toEqual(Array(16).fill(16));
    expect(Object.keys(getSpritePaths(rows)).filter(color => !(color in SPRITE_COLORS)), name).toEqual([]);
  }
});
