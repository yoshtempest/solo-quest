import type { Slot } from "@/core/constants/items";

type Gear = {
  /** Posição do canto do desenho sobre o personagem, que mede 17x40 pixels. */
  x: number;
  y: number;
  rows: string[];
};

/** Letras: c = cor da raridade, d = a mesma cor mais escura, w = brilho, b = couro. */
export const GEAR_COLORS: Record<string, string> = {
  "#": "#0b0b0d",
  w: "#ffffff",
  b: "#6b4226",
  c: "var(--rarity)",
  d: "color-mix(in srgb, var(--rarity) 65%, black)",
};

/** Desenho de cada espaço, na ordem em que são vestidos. */
export const GEAR: [Slot, Gear[]][] = [
  ["corpo", [{
    x: 4, y: 14,
    rows: [
      "##.....##", "#cc###cc#", "#ccccccc#", "#cwccccd#", "#cwccccd#",
      "#ccccccd#", "#dddwddd#", "#ccccccd#", "#ccccccd#", "#########",
    ],
  }]],
  ["pés", [
    { x: 0, y: 34, rows: ["..####", "..#cc#", "..#cd#", ".#ccd#", "#cccd#", "######"] },
    { x: 10, y: 34, rows: ["####..", "#cc#..", "#dc#..", "#dcc#.", "#dccc#", "######"] },
  ]],
  ["amuleto", [{ x: 6, y: 13, rows: ["b.....b", ".b...b.", "..b#b..", "..#c#..", ".#cwc#.", "..#c#..", "...#..."] }]],
  ["cabeça", [{
    x: 2, y: -1,
    rows: [
      "....######....", "..##cccccc##..", ".#ccwccccccd#.", ".#cwcccccccd#.",
      "#cccccccccccd#", "#dddddddddddd#", "##############",
    ],
  }]],
  ["arma", [{
    x: 14, y: 8,
    rows: [
      "..#..", ".#w#.", ".#wc#", ".#wc#", ".#wc#", ".#wc#", ".#wc#", ".#wc#", ".#wc#", ".#wc#", ".#wc#",
      ".#wc#", ".#wc#", ".#wc#", "######", "#dddd#", "######", "..bb.", "..bb.", "..##.",
    ],
  }]],
];
