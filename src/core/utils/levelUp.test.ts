import { expect, test } from "vitest";
import { applyLevelUp } from "./levelUp";

test("não sobe de nível sem XP suficiente", () => {
  expect(applyLevelUp(1, 9)).toEqual({ level: 1, currentXp: 9 });
});

test("um ganho grande sobe vários níveis e guarda o resto", () => {
  // 10 + 20 + 30 = 60
  expect(applyLevelUp(1, 65)).toEqual({ level: 4, currentXp: 5 });
});
