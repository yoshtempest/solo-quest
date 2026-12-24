import { expect, test } from "vitest";
import { formatProgress, formatStep, getGoal, getSteps } from "./goal";

test("tempo é contado em segundos", () => {
  expect(getGoal(5, "min")).toBe(300);
  expect(getGoal(5, "h")).toBe(18000);
  expect(getGoal(50, "rep")).toBe(50);
});

test("mostra relógio para tempo e número para o resto", () => {
  expect(formatProgress(65, 5, "min")).toBe("01:05/05:00");
  expect(formatProgress(3600, 5, "h")).toBe("1:00:00/5:00:00");
  expect(formatProgress(12, 50, "rep")).toBe("12/50 rep");
  expect(formatProgress(1.5, 10, "km")).toBe("1,5/10 km");
});

test("os atalhos usam a medida da meta", () => {
  expect(getSteps(5, "h").map(step => formatStep(step, "h"))).toEqual(["30 min"]);
  expect(getSteps(500, "rep")).toEqual([10, 50]);
});
