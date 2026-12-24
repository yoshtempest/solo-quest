import { expect, test } from "vitest";
import { addToDay, getMonthGrid, getWeeks, missionToLog, type History } from "./history";

test("soma missões do mesmo dia por unidade", () => {
  let history: History = {};
  history = addToDay(history, "2026-12-24", missionToLog(50, "rep"));
  history = addToDay(history, "2026-12-24", missionToLog(5, "min"));
  history = addToDay(history, "2026-12-24", { xp: 30 });
  expect(history["2026-12-24"]).toEqual({ missions: 2, reps: 50, seconds: 300, km: 0, xp: 30 });
});

test("semanas vão de segunda a domingo e terminam na atual", () => {
  const history = {
    ...addToDay({}, "2026-12-20", { missions: 1 }), // domingo: semana anterior
    ...addToDay({}, "2026-12-21", { missions: 2 }), // segunda
    ...addToDay({}, "2026-12-27", { missions: 3 }), // domingo
  };
  const weeks = getWeeks(history, 2, new Date(2026, 11, 24, 15));
  expect(weeks.map(week => week.missions)).toEqual([1, 5]);
});

test("o calendário alinha o dia 1 ao dia da semana", () => {
  const grid = getMonthGrid(2026, 11); // 1º de dezembro de 2026 é terça
  expect(grid.indexOf(null)).toBe(0);
  expect(grid[1]?.getDate()).toBe(1);
  expect(grid).toHaveLength(32);
});
