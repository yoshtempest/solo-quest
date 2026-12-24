type Piece = {
  /** Posição do canto do desenho sobre o personagem, que mede 17x40 pixels. */
  x: number;
  y: number;
  rows: string[];
};

/** Desenho de cada equipamento, pelo id do item. As cores são as de SPRITE_COLORS. */
export const GEAR: Record<string, Piece[]> = {
  "faca-cega": [
    {
      x: 14, y: 16,
      rows: [
        "..#...", ".#g#..", ".#gg#.", ".#gg#.", ".#gg#.", ".#gG#.", "######", "..bb..",
        "..bb..", "..##..",
      ],
    },
  ],
  "machado-do-pai": [
    {
      x: 15, y: 9,
      rows: [
        "#b####..", "#bgwwg#.", "#bgwwwg#", "#bgwwwg#", "#bgwwg#.", "#b####..", "#b#.....",
        "#b#.....", "#b#.....", "#b#.....", "#b#.....", "#b#.....", "#b#.....", "#b#.....",
        "#b#.....", "#b#.....", "#b#.....", "###.....",
      ],
    },
  ],
  "laminas-gemeas": [
    {
      x: 14, y: 10,
      rows: [
        "..#..", ".#i#.", ".#pi#", ".#pi#", ".#pi#", ".#pi#", ".#pi#", ".#pi#", ".#pi#",
        ".#pi#", ".#pi#", ".#pi#", ".#pi#", "#####", "..b..", "..b..", "..#..",
      ],
    },
    {
      x: -3, y: 10,
      rows: [
        "..#..", ".#i#.", ".#pi#", ".#pi#", ".#pi#", ".#pi#", ".#pi#", ".#pi#", ".#pi#",
        ".#pi#", ".#pi#", ".#pi#", ".#pi#", "#####", "..b..", "..b..", "..#..",
      ],
    },
  ],
  "fim-do-inverno": [
    {
      x: 13, y: 4,
      rows: [
        "...#...", "..#w#..", ".#iwI#.", ".#iwI#.", ".#iwI#.", ".#iwI#.", ".#iwI#.",
        ".#iwI#.", ".#iwI#.", ".#iwI#.", ".#iwI#.", ".#iwI#.", ".#iwI#.", ".#iwI#.",
        ".#iwI#.", ".#iwI#.", ".#iwI#.", ".#iwI#.", "#######", "#yyyyy#", "#######",
        "..#b#..", "..#b#..", "..###..",
      ],
    },
  ],
  "capuz": [
    {
      x: 2, y: -1,
      rows: [
        "....######....", "..##BBBBBB##..", ".#BBBBBBBBBB#.", ".#BBBBBBBBBB#.",
        "#BBBB####BBBB#", "#BB##....##BB#", "#BB#......#BB#", "#BB#......#BB#",
        "#BB#......#BB#", "#BB#......#BB#", "#BB#......#BB#", "#BB#......#BB#",
        ".#BB#....#BB#.", "..##......##..",
      ],
    },
  ],
  "elmo-de-ferro": [
    {
      x: 2, y: -1,
      rows: [
        "....######....", "..##gggggg##..", ".#gwggggggGG#.", ".#gwggggggGG#.",
        "#ggggggggggGG#", "#GGGGGGGGGGGG#", "##############", "......##......",
      ],
    },
  ],
  "mascara-cinza": [
    {
      x: 4, y: 7,
      rows: [
        "##########", "#gggggggg#", "#g##gg##g#", "#gGggggGg#", "#ggg##ggg#", ".#gggggg#.",
        "..######..",
      ],
    },
  ],
  "coroa-oca": [
    {
      x: 3, y: -2,
      rows: [
        "y....yy....y", "yy..yyyy..yy", "yyyyyyyyyyyy", "yryyyrryyyry", "oooooooooooo",
        "############",
      ],
    },
  ],
  "gibao": [
    {
      x: 4, y: 14,
      rows: [
        "##.....##", "#bb###bb#", "#bbbBbbb#", "#bbBtBbb#", "#bbbBbbb#", "#bbBtBbb#",
        "#bbbBbbb#", "#BBByBBB#", "#bbbbbbb#", "#########",
      ],
    },
  ],
  "cota-de-malha": [
    {
      x: 4, y: 14,
      rows: [
        "##.....##", "#gg###gg#", "#gGgGgGg#", "#GgGgGgG#", "#gGgGgGg#", "#GgGgGgG#",
        "#gGgGgGg#", "#bbbybbb#", "#gGgGgGg#", "#########",
      ],
    },
  ],
  "placas-negras": [
    {
      x: 1, y: 14,
      rows: [
        "####", "#GG#", "#GG#", "####",
      ],
    },
    {
      x: 12, y: 14,
      rows: [
        "####", "#GG#", "#GG#", "####",
      ],
    },
    {
      x: 4, y: 14,
      rows: [
        "##.....##", "#GG###GG#", "#GgGGGGG#", "#G#####G#", "#GgGGGGG#", "#G#####G#",
        "#GgGGGGG#", "#G#####G#", "#GGGGGGG#", "#########",
      ],
    },
  ],
  "couraca-do-juramento": [
    {
      x: 1, y: 14,
      rows: [
        "####", "#yy#", "#oo#", "####",
      ],
    },
    {
      x: 12, y: 14,
      rows: [
        "####", "#yy#", "#oo#", "####",
      ],
    },
    {
      x: 4, y: 14,
      rows: [
        "##.....##", "#yy###yy#", "#ywyyyyo#", "#yyyryyo#", "#yyrrryo#", "#yyyryyo#",
        "#ywyyyyo#", "#ooooooo#", "#yoyoyoy#", "#########",
      ],
    },
  ],
  "botas-gastas": [
    {
      x: 0, y: 34,
      rows: [
        "..####", "..#bb#", "..#bB#", ".#bbB#", "#bbbB#", "######",
      ],
    },
    {
      x: 10, y: 34,
      rows: [
        "####..", "#bb#..", "#Bb#..", "#Bbb#.", "#Bbbb#", "######",
      ],
    },
  ],
  "botas-do-batedor": [
    {
      x: 0, y: 34,
      rows: [
        "..####", "..#vv#", "..#vV#", ".#vvV#", "#vvvV#", "######",
      ],
    },
    {
      x: 10, y: 34,
      rows: [
        "####..", "#vv#..", "#Vv#..", "#Vvv#.", "#Vvvv#", "######",
      ],
    },
  ],
  "passo-do-vento": [
    {
      x: 0, y: 34,
      rows: [
        "..####", "..#ii#", "..#iI#", ".#iiI#", "#iiiI#", "######",
      ],
    },
    {
      x: 10, y: 34,
      rows: [
        "####..", "#ii#..", "#Ii#..", "#Iii#.", "#Iiii#", "######",
      ],
    },
    {
      x: -3, y: 33,
      rows: [
        "w...", "ww..", ".www", "..ww",
      ],
    },
    {
      x: 16, y: 33,
      rows: [
        "...w", "..ww", "www.", "ww..",
      ],
    },
  ],
  "medalha": [
    {
      x: 6, y: 13,
      rows: [
        "b.....b", ".b...b.", "..b#b..", "..#g#..", ".#gGg#.", "..#g#..", "...#...",
      ],
    },
  ],
  "pedra-de-helena": [
    {
      x: 6, y: 13,
      rows: [
        "g.....g", ".g...g.", "..g#g..", "..#i#..", ".#iwI#.", "..#I#..", "...#...",
      ],
    },
  ],
  "fita-da-lia": [
    {
      x: 6, y: 13,
      rows: [
        "r.....r", ".r...r.", "#r#.#r#", "#rr#rr#", ".#rrr#.", "#rr#rr#", "##...##",
      ],
    },
  ],
};
