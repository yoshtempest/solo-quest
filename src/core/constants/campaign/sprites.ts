/** Cores usadas nos desenhos. O ponto é transparente. */
export const SPRITE_COLORS: Record<string, string> = {
  "#": "#0b0b0d", G: "#3c3c45", g: "#7d7d88", w: "#ece6dc",
  r: "#e02424", R: "#7a1616", o: "#e2751c", y: "#f0c33c",
  b: "#8a5630", B: "#4a2c14", t: "#cbb489", s: "#dcab80", S: "#a5714a",
  v: "#4b8046", V: "#28492b", i: "#9fd2e8", I: "#3f7a9e", p: "#8458a6", P: "#41285a",
};

/**
 * Pixel art de 16x16 de cada inimigo, uma letra por pixel.
 * Linhas de 8 letras são só a metade esquerda: a direita é o reflexo dela.
 */
export const ENEMY_SPRITES: Record<string, string> = {
  "Rato de Pira": `
    ........ .##..... #bb#..## #bSb##bb
    .#bbbbbb ..#bbbbb ..#brrbb ..#bbbbb
    ...#bbbS #...#bb# .##..#bw ....#bbb
    ...#bbbB ...#bbBB ...#SS#b ....##.#`,
  "Cão sem Dono": `
    ........ .##..### #BB##bbb #BBbbbbb
    #BBbbbbb .#Bb#ybb ..#bbbbb ..#bbbtt
    ...#btt# ...#bttt ....#trr ...#bb##
    ..#bbbbt ..#bbbtt ..#bb#tt ..####.#`,
  "Saqueador": `
    .....### ...##GGG ..#GGGGG ..#GG###
    ..#G#sss ..#G#yss ..#G#### ..#GRRRR
    .#GGGRRR #GG#GGGG #G#GGGGy #G#GGyyG
    #s#GGGGG .##GG#GG ..#BB#.# ..####..`,
  "Corvo Gordo": `
    ........ ....#### ...#GGGG ..#GGGGG
    ..#GrrGG ..#GrrGy ...#GGyy ..#GGG#y
    .#GGGGG# #GGGGGGG #G#GGGGG #G#GGGGG
    .#G#GGGG ..##GGG# ....#y.. ...yyy..`,
  "Espantalho": `
    ....#### ...#bbbb ...#bbbb .#######
    ..#ttttt ..#t##tt ..#tt#tt ..#ttttt
    ..#t#t#t ###RRRRR ttbRRbRR ###bRRRR
    ...#RRbR ...#bRRR ...#t#t# ......BB`,
  "Fogo-Fátuo": `
    .......r ......rr .....rro ..r..roo
    ..rrrroo .rrroooy .rroooyy rroooyyy
    rroo#yyy rroo#yww rrooyyww rroooy##
    .rroooy# .rrrooyy ..rrrooo ....rrrr`,
  "Coveiro": `
    .....### ....#GGG ....#GGG .#######
    ...#wwww ...#w#ww ...#wwww ....#www
    ..##G#ww .#GGGG## #GGGGGGG #G#GGGGy
    #w#GGGGG .#.#GGGy ...#G#GG ...###.#`,
  "Vizinho": `
    .....### ...##BBB ...#BBBB ...#Bsss
    ...#ssss ...#s#ss ...#ssss ...#s#ss
    ....#s## ..##v#ss .#vvvvvv #vv#vvtt
    #v##vvvv #s##vvtt .#.#III# ...#BB#.`,
  "Sineiro": `
    ......## .....#yy ......## ....##yy
    ...#yyyy ...#yyyo ..#yyyyo ..#y##yo
    ..#y#ryo ..#yyyyo .#yyyyoo .#yyoooo
    #yyooooo ######## .....#GG ......##`,
  "Lenhador": `
    ....#### ...#RRRR ..#RRRRR ..######
    ..#sssss ..#s#sss ..#sssSS ..#oooss
    ..#oooo# .##ooooo #RR#oooo #RB#RooR
    #RR#BRRB #s##RRBR .#.#III# ...#BB#.`,
  "Sombra do Porão": `
    .....### ...##### ..###### ..######
    ..##PPPP ..#PwwPP ..#PPPPP ...#PPPP
    ..#PPPPP .#PP#PPP #PPP#PPP #PP#PPPP
    #PP#PPPP .#..#PP# ..P..PP. .P...P..`,
  "Varro": `
    ...r...r ..rr..ro ..ror.oo ..rooroy
    ...##### ..#wwwww .#wwwwww .#w##www
    .#w#r#ww .#wwwww# ..#wwww# ...#w#w#
    ..###w#w .#RR#### #RRRRyRR #RRRRRyR`,
  "Verme da Raiz": `
    ....#### ..##tttt .#tttttt .#tt####
    #tt#wRwR #t#wRRRR #t#RRR## #t#wRR##
    #tt#wRwR .#tt#### .#tttttt ..#SSSSS
    ..#ttttt .#SSSSSS .#tttttt ..######`,
  "Lince Cego": `
    #....... ##...... #t#..### #tt##ttt
    #tttttbt .#tttbtt .#tttttt #tt##ttt
    #ttww#tt wttttttt .#tttww# wwttwwww
    ..#twwRR ...#wwww ..#tt### ..#ttbtt`,
  "Enxame": `
    .#....#. #y#..#y# .#..#.#. ..#..#..
    .#y##y#. #y#y#.#y .##y#### ##yy#rr#
    .#y##rr# #y##y##y .##y#y#y ..#y##.#
    .#.##### #y#.#y#. .#...#.. ...#....`,
  "Rastreador": `
    ....#### ..##bbbb .#bbbbbb .#btt###
    .#bt#### .#bt#y## .#bt#### .#bttGGG
    ..#bbGGG .#VVbbbb #VVVVVBV #V#VVBVV
    #V#VBVVV #s#BVVVV .#.#VV#V ...#BB#.`,
  "Casca Oca": `
    ..v.vv.v .vvVvvvv vvVvvvVv vVvvVvvv
    .vv#Vvvv ..##bbvb ...#bbbb ...#b##b
    ...#b#yb ...#bbbb ...#bb## ...#bB##
    ...#bB## ..#bbbBb .#bb#bbb ##.##.#B`,
  "Escuta": `
    ........ .##..... #pp#.### #pSp#ppp
    #pSSpppp #pSSpppp #pSppppp .#pppppp
    .#pSpppp ..##p### ....#pww ....#p##
    ...#pppp ..#pp#pp ..#p#ppp ..#w#w#p`,
  "Roedor de Ossos": `
    .#....## #o#..#oo #oo##ooo .#oooooo
    .#oo#roo .#oooooo ..#ooott ..#ottt#
    ...#tt#w ww..#t#w wwwwwwww ww#oowww
    ..#ooott ..#otttt .#ooo#tt .######.`,
  "Arqueiro Mudo": `
    ......####...... .....#VVVV#..b.. ....#VVVVVV#.wb. ....#V####V#.w.b
    ....#V#yy#V#.w.b ....#VBBBBV#.w.b .....#BBBB#..w.b ...##VVVVV##.w.b
    ..#VV#VVVVVV#sbb ..#V#VVVVVV##w.b ..#V#VBBBBV#.w.b ..#s#VVVVVV#.w.b
    ...##VVVVVV#.wb. ....#VV##VV#.b.. ....#BB##BB#.... ....####.####...`,
  "Afogada": `
    .....### ...##III ..#IIIII .#IIIIII
    .#IIiiii .#Ii#iii .#IiIiii .#Iiiiii
    .#III#i# #III#i#i #IIIiiii #II#iiii
    #II#iiii .#i#iiii I.#iiiii .II.I.II`,
  "Velho Casco": `
    ........ .....### ....#vvv ....#vvv
    ....#v#v ....#vvv ..##.#v# .#BB####
    #BbbBbbb #bbbBbbb #BBBBBBB #bbBbbbB
    .#bBbbbB ###BBBBB #vv##### ####....`,
  "Pinheiro dos Nomes": `
    .......# ......#V .....#VV ....#VVv
    .....#Vw ....#VVv ...#VVVV ..#wVVVV
    ....#VrV ...#VVVV ..#VVwVV .#VVVVVV
    #VwVVVVv ######## .....#BB .....#Bb`,
  "Irena": `
    w....### ww.##RRR .w#RRRRR ..#RRRRR
    ..#RRsss ..#Rs#ss ..#Rssss ..#Rss##
    ..#RR#ss .#RVV#ss #VVVVVVV #V#VVBVV
    #V#VBVVV #s#BVVVV .#.#VV#V ...#BB#.`,
  "Porteiro": `
    ....#### ...#GGGG ..#GGGGG ..#GgGgG
    ..#G#### ..#G#y## ..#G#### ..#GgGgG
    .##GGGGG #gg#ggyy #gG#ggy# #gG#ggyy
    #gG#gggy #g##ggyy .#.#GG#G ...###.#`,
  "Cobrador": `
    ....#### ....#PPP ....#PPP ..######
    ...#ssss ...#s#ss ...#syss ...#ss##
    ..##ssss .#PP#sss #PPPP#yy #PP#PPyw
    #PP#PPPy #ss#PPPy .##PPPPP ..###.##`,
  "Máscara Risonha": `
    ........ ..###### .#wwwwww #wwwwwww
    #ww##www #w#ww#ww #w####ww #wRwwwww
    #wRwwwww #w#wwwww #ww#wwww .#ww####
    .#wwrrrr ..#wwwww ...#wwww ....####`,
  "Escriba": `
    .....### ....#BBB ...#BBBB ...#B###
    ...#B#y# ...#B### ..##BB## .#BBBBBB
    #BB##### #B#ttttt #s#t###t .##ttttt
    ..#t#### ..#ttttt ..#tr##t ..######`,
  "Ferreiro": `
    ....#### ...#SSSS ..#SSSSS ..#S###S
    ..#S#oSS ..#SSSSS ..#GGGSS ..#GGGG#
    .##GGGGG #SS#BBBB #SS#BBBB #SS#BBoB
    #SS#BBBB ####BBBB ...#BB#B ...###.#`,
  "Vigia": `
    ....#### ..##gggg .#gg#### .#g#wwww
    #g#wwwww #g#wwwrr #g#wwrr# #g#wwrr#
    #g#wwwrr .#g#wwww .#gg#### ..##gggg
    ....#gGG ....#ggg ...#gGGG ...#####`,
  "Devoto": `
    ......## ....##tt ...#tttt ..#ttttt
    ..#tt### ..#t#sss ..#t##ss ..#t#rss
    ..#tt#s# .#ttt#ss #ttttt#s #tt#tt#s
    #tt##sss .#tt#sss ..#ttt## ..######`,
  "Estivador": `
    .####### .#bbbbbb .#bBbbBb .#bbbbbB
    .#BBBBBB .#bbbbbb .####### #S#.####
    #S##SSSS #S##S#SS #SS#SSSS .#SS####
    ..#IIwII ...#wwIw ...#II#I ...###.#`,
  "Guarda Partido": `
    .....### ...##ggg ..#ggggg ..#ggg##
    ..#gg### ..#g#r## ..#gg### ..#ggg##
    ...#ggg# .##G#### #ggG#GGG #gG#GGRR
    #gG#GGGR #gG#GGGG .##GG#GG ..###.##`,
  "Carrasco": `
    ......## .....#GG ....#GGG ...#GGGG
    ...#GGGG ...#GrrG ...#GGGG ..##GGGG
    .#SSGGGG #SSS#GGS #SS#SSSS #SS#BBBB
    #SS#RBBB .###BBBR ...#GG#G ...###.#`,
  "Acorrentado": `
    .....### ....#BBB ...#BBBB ...#Bsss
    ...#s#ss ...#sssS ...#Bs## g...#Bss
    .g.##s## ..gsssss .#sggsss #ss#sggs
    #s##ssgg #sggggss gg.#tttt g..#s#.#`,
  "Juiz Oren": `
    .....### ...##www ..#wwwww .#wwssss
    .#ww##ss .#wws#ss .#wwssss .#wws###
    #www#sss #ww##www .#RR#www #RRRR#wR
    #RR#RRyR #RR#RRRR #ss#RRyR .##RRRRR`,
  "Vento Norte": `
    ....iiii ..iiwwww .iwwwwww iwwwwwww
    iww##www iwwI#www iwwwwwww .iwwwiii
    ..iww### ...iwi## i...iiww .ii...ii
    ...iiiii .ii..... i..iiii. ...i....`,
  "Sentinela de Gelo": `
    .i....## .ii..#ii ..i##iii ..#iiiii
    ..#iIIII ..#iIwII ..#iIIII ..#iiIIi
    .##iiiii #ii##iwi #iI#iiwi #iI#iIwi
    #wI#iiii .##.#iIi ...#iI#i ...###.#`,
  "Colosso": `
    ....#### ...#gggg ...#gggg ...#gyyg
    ####gggg #gggg### #gGggggG #ggg#ggg
    #gg#gGgg #gG#gggg #gg#ggGg #ggg#ggg
    #gGg#Ggg .###ggg# ..#gGg#. ..#####.`,
  "Casulo": `
    ......#w ......#w .....#ww ....#wtw
    ...#wwwt ..#wtwww ..#wwt## ..#tw#pp
    ..#ww#pP ..#wtw## ..#twwww ..#wwtww
    ...#wwwt ...#twtw ....#wwt .....###`,
  "Lua Falsa": `
    ....#### ..##yyyy .#yywyyy .#yyyyyo
    #yyyyyyy #yo##yyy #yyr#yyy #yyyyyyo
    #yyyyyyy #yyoyyyy #yy#yyyy .#yy####
    .#yyyw#w ..##yyyy ....#### ........`,
  "Ossário": `
    .....### ...##www ..#wwwww ..#w##ww
    ..#w#rww ..#wwww# ...#wwww .####w#w
    #www#w#w #wwwww## ##w##www ##w##w##
    #wwwww#r .#w#w#ww #w#w#www ########`,
  "Punho Branco": `
    ..#..... .#w###.# #ww#ww#w #ww#ww#w
    #ww#ww#w #ww#ww#w #ww#ww#w #wwwwwww
    #w###### #w#tttww #ww####w .#wwwwww
    ..#wwwww ..#ggggg ..#gyggy ..######`,
  "Escudo do Rei": `
    ##....## #g####gg #gIIIIgg #gIIIIIg
    #gI##IIg #gI#yIIg #gIIIIIy #gIIIIyy
    #gIIIIIy #gIIIIIy .#gIIIIg .#gIIIIg
    ..#gIIIg ...#gIIg ....#ggg .....###`,
  "Ampulheta": `
    ######## #BbbbbbB .####### ..#iiiii
    ..#iyyyy ..#yyyyy ...#yyyy ....#yyy
    .....#yy ....#iiy ...#i##y ..#ii#ry
    ..#iiyyy ..#yyyyy .####### #BbbbbbB`,
  "Eco da Mãe": `
    .....### ...##PPP ..#PPPPP ..#PPwww
    .#PPwwww .#PP##ww .#PPwwww .#PPwIw#
    .#PPPwww #PPpp#ww #Ppppppr .#p#ppr#
    .#w#pprr ..##pppr ...#pppp ..p.p.pp`,
  "O Sem Rosto": `
    .....### ...##GGG ..#GGGGG ..#GGwww
    ..#Gwwww ..#Gwwww ..#Gwwww ..#Gwwww
    ..#GGwww .#GGG#ww #GGGGG## #GG#GGGG
    #GG#GGGG #GG#GGGG #ww#GGGG .##GGGGG`,
  "O Coletor": `
    y...y... yy.yy..y yyyyy.yy yyryyyyr
    .#yyyyyy .#PPPPPP .#P##### .#P#rr##
    .#P##### .#PP##ww ##PPP### #PPPPPyP
    #PP#PPPy #PP#PPyr #ww#PPPy .##PPPPP`,
};
