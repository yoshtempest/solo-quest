import { expect, test } from "vitest";
import { getStreak, trainToday } from "./streak";

const streak = { days: 5, lastDate: "2026-03-10" }; // uma terça

test("a ofensiva vale no dia do treino e no seguinte, e depois zera sozinha", () => {
  expect(getStreak(streak, "2026-03-10")).toBe(5);
  expect(getStreak(streak, "2026-03-11")).toBe(5);
  expect(getStreak(streak, "2026-03-12")).toBe(0);
  expect(getStreak({ days: 0, lastDate: null }, "2026-03-12")).toBe(0);
});

test("treinar soma um por dia, ou recomeça do 1", () => {
  expect(trainToday(streak, "2026-03-10")).toBe(streak);
  expect(trainToday(streak, "2026-03-11")).toEqual({ days: 6, lastDate: "2026-03-11" });
  expect(trainToday(streak, "2026-03-20")).toEqual({ days: 1, lastDate: "2026-03-20" });
});
