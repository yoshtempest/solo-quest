import { expect, test } from "vitest";
import { getSpritePaths, parseSprite } from "./sprite";

test("a metade de 8 letras é refletida, e a linha inteira fica como está", () => {
  expect(parseSprite(" .......r\n abcdefghijklmnop ")).toEqual([".......rr.......", "abcdefghijklmnop"]);
});

test("pixels vizinhos da mesma cor viram um só traço", () => {
  expect(getSpritePaths(["rr.b", ".r.."])).toEqual({
    r: "M0 0h2v1h-2zM1 1h1v1h-1z",
    b: "M3 0h1v1h-1z",
  });
});
