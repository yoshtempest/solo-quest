import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { daysBetween, getTodayKey, getWeekKey } from "./date";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

test("o dia segue o horário local até a meia-noite", () => {
  vi.setSystemTime(new Date(2026, 11, 24, 23, 59));
  expect(getTodayKey()).toBe("2026-12-24");
});

test("a semana começa na segunda, inclusive vista do domingo", () => {
  vi.setSystemTime(new Date(2026, 11, 27, 12)); // domingo
  expect(getWeekKey()).toBe("2026-12-21");
  vi.setSystemTime(new Date(2026, 11, 28, 12)); // segunda
  expect(getWeekKey()).toBe("2026-12-28");
});

test("conta dias na virada do ano", () => {
  expect(daysBetween("2026-12-31", "2027-01-01")).toBe(1);
});
