import { expect, test } from "vitest";
import { getStreak, MAX_REST_DAYS, NO_REST, toggleRestDay, trainToday, type Rest } from "./streak";

const streak = { days: 5, lastDate: "2026-03-10" }; // uma terça
const rest = (...days: number[]): Rest => ({ days });

test("a ofensiva vale no dia do treino e no seguinte, e depois zera sozinha", () => {
  expect(getStreak(streak, NO_REST, "2026-03-10")).toBe(5);
  expect(getStreak(streak, NO_REST, "2026-03-11")).toBe(5);
  expect(getStreak(streak, NO_REST, "2026-03-12")).toBe(0);
  expect(getStreak({ days: 0, lastDate: null }, NO_REST, "2026-03-12")).toBe(0);
});

test("treinar soma um por dia, ou recomeça do 1", () => {
  expect(trainToday(streak, NO_REST, "2026-03-10")).toBe(streak);
  expect(trainToday(streak, NO_REST, "2026-03-11")).toEqual({ days: 6, lastDate: "2026-03-11" });
  expect(trainToday(streak, NO_REST, "2026-03-20")).toEqual({ days: 1, lastDate: "2026-03-20" });
});

test("dias de descanso seguidos não quebram a ofensiva, mas o próximo dia sim", () => {
  const thursdayToSaturday = rest(3, 4, 5); // quarta a sexta
  expect(getStreak(streak, thursdayToSaturday, "2026-03-14")).toBe(5); // sábado
  expect(getStreak(streak, thursdayToSaturday, "2026-03-15")).toBe(0); // domingo
  expect(trainToday(streak, thursdayToSaturday, "2026-03-14").days).toBe(6);
});

test("no máximo três dias de descanso", () => {
  expect(MAX_REST_DAYS).toBe(3);
  const full = rest(1, 2, 3);
  expect(toggleRestDay(streak, full, 5, "2026-03-11").rest).toBe(full);
  expect(toggleRestDay(streak, full, 2, "2026-03-11").rest.days).toEqual([1, 3]);
});

test("marcar o descanso depois não recupera a ofensiva perdida", () => {
  const late = toggleRestDay(streak, NO_REST, 3, "2026-03-12"); // a quarta já tinha passado
  expect(getStreak(late.streak, late.rest, "2026-03-12")).toBe(0);
});

test("marcar o descanso a tempo protege a ofensiva", () => {
  const inTime = toggleRestDay(streak, NO_REST, 3, "2026-03-11"); // na própria quarta
  expect(getStreak(inTime.streak, inTime.rest, "2026-03-12")).toBe(5);
});

test("desmarcar um descanso já aproveitado não derruba a ofensiva", () => {
  const changed = toggleRestDay(streak, rest(3), 3, "2026-03-12");
  expect(changed.rest.days).toEqual([]);
  expect(getStreak(changed.streak, changed.rest, "2026-03-12")).toBe(5);
  expect(getStreak(changed.streak, changed.rest, "2026-03-13")).toBe(0);
});
