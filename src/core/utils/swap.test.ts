import { expect, test } from "vitest";
import { ALTERNATIVES } from "@/core/constants/alternatives";
import { getAlternatives, swapExercises } from "./swap";

const mission = { id: 7, title: "Barra", demo: "pullup" as const, total: 50, unit: "rep" as const, tasks: [] };

test("troca o exercício e guarda qual era o original", () => {
  const [swapped] = swapExercises([mission], { pullup: "remada-mesa" });
  expect(swapped).toMatchObject({ id: 7, title: "Remada na mesa", demo: "row", total: 50, original: "pullup" });
  expect(swapExercises([mission], { pullup: "nao-existe" })).toEqual([mission]);
});

test("a troca respeita a medida da missão", () => {
  expect(getAlternatives("run", "km").map(({ id }) => id)).toEqual(["caminhada"]);
  expect(getAlternatives("run", "rep").map(({ id }) => id)).toEqual(["marcha"]);
  expect(getAlternatives("breathe", "min")).toEqual([]);
});

test("barra e paralelas têm troca sem equipamento", () => {
  for (const demo of ["pullup", "dips"] as const) {
    expect(ALTERNATIVES[demo]?.every(item => item.demo !== "pullup" && item.demo !== "dips")).toBe(true);
  }
});
