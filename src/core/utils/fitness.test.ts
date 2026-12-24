import { expect, test } from "vitest";
import { DIFFICULTY_ORDER, DIFFICULTY_VOLUME } from "@/core/constants/difficulty";
import { adaptMissions } from "./fitness";

const adapt = (total: number, unit: "rep" | "km" | "min" | "h", level: Parameters<typeof adaptMissions>[1]) =>
  adaptMissions([{ total, unit }], level)[0].total;

test("o volume cresce com o condicionamento e o avançado mantém o original", () => {
  expect(adapt(100, "rep", "iniciante")).toBe(30);
  expect(adapt(100, "rep", "intermediario")).toBe(60);
  expect(adapt(100, "rep", "avancado")).toBe(100);
  expect(adapt(10, "km", "iniciante")).toBe(3);
});

test("sem resposta, usa o nível mais leve", () => {
  expect(adapt(100, "rep", null)).toBe(adapt(100, "rep", "iniciante"));
});

test("nenhuma meta chega a zero", () => {
  expect(adapt(1, "min", "iniciante")).toBe(1);
  expect(adapt(0.5, "h", "iniciante")).toBe(0.5);
});

test("a dificuldade do chefão aumenta o volume", () => {
  const volumes = DIFFICULTY_ORDER.map(difficulty =>
    adaptMissions([{ total: 50, unit: "rep" as const }], "intermediario", "volume", DIFFICULTY_VOLUME[difficulty])[0].total
  );
  expect(volumes).toEqual([30, 40, 45, 60, 75]);
});
