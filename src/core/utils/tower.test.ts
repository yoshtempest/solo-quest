import { expect, test } from "vitest";
import { climb, fall, getCheckpoint, getFloor, INITIAL_TOWER } from "./tower";

test("há um chefe a cada 10 andares, e todos os inimigos aparecem antes de repetir", () => {
  const floors = Array.from({ length: 48 }, (_, i) => getFloor(i + 1));
  expect(floors.flatMap(({ isBoss }, i) => (isBoss ? [i + 1] : []))).toEqual([10, 20, 30, 40]);
  expect(getFloor(40).enemy.name).toBe("O Coletor");
  expect(new Set(floors.filter(floor => !floor.isBoss).map(floor => floor.enemy.name)).size).toBeGreaterThan(38);
});

test("a dificuldade sempre cresce, mas o volume de exercício tem teto", () => {
  expect(getFloor(51).volume).toBe(3);
  expect(getFloor(500).volume).toBe(3);
  expect(getFloor(501).attack).toBeGreaterThan(getFloor(499).attack);
});

test("cair volta ao começo do trecho, sem perder o recorde", () => {
  expect([1, 10, 11, 20, 21].map(getCheckpoint)).toEqual([1, 1, 11, 11, 21]);
  expect(climb(INITIAL_TOWER, 1)).toEqual({ floor: 2, best: 1 });
  expect(fall({ floor: 17, best: 16 })).toEqual({ floor: 11, best: 16 });
  // subir de novo não mexe no recorde
  expect(climb({ floor: 11, best: 16 }, 11)).toEqual({ floor: 12, best: 16 });
});
