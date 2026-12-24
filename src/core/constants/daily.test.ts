import { expect, test } from "vitest";
import { getDailyMissions } from "./daily";

const days = Array.from({ length: 60 }, (_, i) => new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10));
const ids = (day: string) => getDailyMissions(day).map(mission => mission.id);

test("o mesmo dia sempre tem as mesmas cinco missões", () => {
  for (const day of days) {
    expect(ids(day)).toEqual(ids(day));
    expect(new Set(ids(day)).size).toBe(5);
  }
});

test("as missões variam e todas aparecem ao longo do tempo", () => {
  const repeated = days.slice(1).filter((day, i) => ids(day).join() === ids(days[i]).join());
  expect(repeated.length).toBeLessThan(5);
  expect(new Set(days.flatMap(ids)).size).toBe(16);
});
