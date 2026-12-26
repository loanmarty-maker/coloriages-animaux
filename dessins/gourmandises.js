const CAISSETTE = 'M112 250L288 250L262 372L138 372Z';
const PART_PIZZA = 'M66 96Q200 40 334 96L200 384Z';
const CORNET = 'M128 220L272 220L200 390Z';
const DONUT = ovale(200, 205, 150, 142);
const BOCAL = 'M110 110L290 110Q330 150 330 230Q330 360 270 372L130 372Q70 360 70 230Q70 150 110 110Z';

/** Vermicelles donnés par [x, y, angle]. */
const vermicelles = (couleurs, liste, taille = 11) => liste.map(([x, y, a], i) => zone(cycle(couleurs, i), ovale(x, y, taille, taille * .45, a)));

/** Damier de nappe en bas du dessin. */
const nappe = (y, c1, c2) => serie(Math.ceil((400 - y) / 40), j => serie(8, i => zone((i + j) % 2 ? c1 : c2, rect(i * 50, y + j * 40, 50, 40))));

/** Cerise avec sa tige et sa feuille. */
const cerise = (x, y, r) => [zone('vert', petale(x + r * .3, y - r * 2, 0, r * 1.9, r * .6, -10)), zone('rouge', ovale(x, y, r)), zone('rose', ovale(x - r * .35, y - r * .3, r * .28))];

ajouterCategorie('gourmandises', 'Gourmandises', 'cupcake', [
  dessin('cupcake', 'Cupcake', [
    zone('menthe', FOND), ...serie(5, i => serie(4, j => zone('citron', ovale(40 + i * 80, 40 + j * 80 + (i % 2) * 40, 11)))), ...nappe(340, 'rose', 'creme'),
    zone('perle', ovale(200, 372, 110, 18)),
    zone('azur', CAISSETTE), ...serie(7, i => zone(cycle(['bleu', 'ciel'], i), poly(112 + i * 25.2, 250, 137 + i * 25.2, 250, 156 + i * 17.8, 372, 138 + i * 17.8, 372), CAISSETTE)),
    zone('bonbon', ovale(200, 236, 112, 34)), zone('rose', ovale(200, 196, 94, 34)), zone('bonbon', ovale(200, 158, 74, 30)), zone('rose', ovale(200, 124, 52, 26)), zone('bonbon', ovale(200, 98, 30, 20)),
    ...vermicelles(['jaune', 'azur', 'pomme', 'violet'], [[120, 236, 30], [160, 248, -20], [210, 244, 50], [262, 240, -40], [290, 230, 10], [140, 200, 60], [190, 206, 0], [240, 204, 40], [270, 190, -30], [160, 160, -40], [210, 168, 20], [246, 156, 60], [180, 126, 30], [224, 124, -30]]),
    ...cerise(200, 70, 21)
  ], {traits: 'M202 50Q206 34 214 28'}),

  dessin('glace', 'Coupe glacée', [
    zone('ciel', FOND), ...soleil(50, 54, 22), zone('perle', nuage(330, 70, .8)), zone('sable', colline(350)), ...vermicelles(['bonbon', 'jaune'], [[40, 384, 10], [350, 380, -20], [90, 372, 40], [310, 390, 0]]),
    zone('miel', CORNET), ...serie(6, i => zone(cycle(['caramel', 'sable'], i), poly(100 + i * 36, 220, 118 + i * 36, 220, 60 + i * 36, 390, 42 + i * 36, 390), CORNET)), zone('brun', rect(120, 210, 160, 16, 6)),
    zone('caramel', poly(262, 40, 282, 44, 262, 150, 242, 146)), zone('sable', poly(262, 40, 272, 42, 252, 148, 242, 146)),
    zone('bonbon', ovale(146, 172, 54, 50)), zone('menthe', ovale(254, 172, 54, 50)), zone('creme', ovale(200, 108, 58, 54)),
    zone('brun', 'M144 104C142 40 258 40 256 104Q250 128 238 108Q226 96 216 122Q204 140 194 116Q184 96 172 116Q154 130 144 104Z'),
    ...vermicelles(['jaune', 'rouge', 'azur', 'pomme'], [[164, 84, 30], [190, 72, -30], [216, 80, 60], [236, 94, 0], [206, 100, 20]], 8),
    ...vermicelles(['brun', 'sapin'], [[230, 160, 30], [262, 150, -20], [282, 176, 60], [240, 190, 0], [268, 200, 40]], 8), ...vermicelles(['rouge'], [[120, 160, 90], [148, 148, 80], [168, 176, 100], [134, 190, 90], [112, 186, 70]], 6),
    zone('bonbon', 'M98 196Q120 214 146 208Q176 218 194 200L194 226Q180 238 170 222Q150 240 140 222Q118 236 108 218Z'), zone('menthe', 'M206 200Q230 214 254 208Q284 214 302 196L294 220Q280 236 266 222Q250 240 236 222Q220 236 206 222Z'), ...cerise(200, 46, 17)
  ], {traits: 'M204 30Q206 16 216 10'}),

  dessin('hamburger', 'Hamburger', [
    zone('jaune', FOND), ...tour(16, (a, i) => i % 2 ? [zone('citron', poly(200, 200, polaire(200, 200, 300, a - 11).x, polaire(200, 200, 300, a - 11).y, polaire(200, 200, 300, a + 11).x, polaire(200, 200, 300, a + 11).y))] : []), ...nappe(330, 'rouge', 'creme'),
    zone('perle', ovale(180, 350, 168, 26)),
    zone('miel', 'M40 290L320 290Q320 344 280 344L80 344Q40 344 40 290Z'), zone('brun', rect(32, 262, 296, 34, 16)),
    zone('orange', 'M40 258L320 258L320 268L290 266L262 292L234 266L120 266L96 288L70 266L40 268Z'), ...[90, 180, 270].map(x => zone('rouge', rect(x - 46, 238, 92, 20, 9))),
    zone('pomme', 'M26 226Q180 200 334 226Q340 246 318 240Q300 256 280 240Q260 256 240 240Q220 256 200 240Q180 256 160 240Q140 256 120 240Q100 256 80 240Q60 254 44 240Q22 246 26 226Z'), zone('violet', rect(48, 208, 264, 12, 6)), zone('brun', rect(34, 180, 292, 30, 14)), zone('jaune', 'M40 176L320 176L320 184L260 184L238 204L214 184L110 184L90 204L66 184L40 184Z'),
    zone('miel', 'M36 180C36 60 324 60 324 180Z'), zone('sable', 'M70 130Q110 84 180 84Q120 104 90 150Z'), ...vermicelles(['creme'], [[130, 120, 30], [180, 104, 0], [230, 116, -30], [150, 150, -20], [204, 144, 40], [256, 150, 10], [280, 130, 60], [110, 158, 60]], 9),
    zone('caramel', rect(176, 34, 6, 60)), zone('rouge', poly(182, 34, 232, 48, 182, 64)),
    ...serie(5, i => zone(cycle(['citron', 'jaune'], i), poly(330 + i * 12, 220 - (i % 2) * 18, 341 + i * 12, 218 - (i % 2) * 18, 341 + i * 10, 300, 332 + i * 10, 300))), zone('rouge', poly(322, 262, 398, 262, 386, 348, 334, 348)), zone('creme', etoile(360, 304, 18))
  ], {}),

  dessin('pizza', 'Pizza', [
    zone('ciel', FOND), ...serie(5, i => serie(5, j => (i + j) % 2 ? [zone('perle', rect(i * 80, j * 80, 80, 80))] : [])),
    zone('caramel', ovale(200, 200, 186)), zone('miel', ovale(200, 200, 172)), zone('rouge', ovale(200, 200, 150)), zone('jaune', ovale(200, 200, 142)),
    ...tour(8, a => { const p = polaire(200, 200, 100, a); return [zone('corail', ovale(p.x, p.y, 25)), zone('brique', ovale(p.x - 7, p.y - 6, 5)), zone('brique', ovale(p.x + 8, p.y + 6, 5))]; }, 22.5),
    ...tour(8, a => { const p = polaire(200, 200, 62, a); return zone('vert', petale(p.x, p.y, -15, 18, 9, a + 50)); }), ...tour(8, a => { const p = polaire(200, 200, 126, a); return [zone('brun', ovale(p.x, p.y, 11)), zone('creme', ovale(p.x, p.y, 4.5))]; }),
    ...tour(4, a => { const p = polaire(200, 200, 28, a); return zone('creme', ovale(p.x, p.y, 13, 9, a)); }, 45), zone('rouge', ovale(200, 200, 13))
  ], {traits: tour(8, a => { const p = polaire(200, 200, 186, a), q = polaire(200, 200, 16, a); return `M${p.x} ${p.y}L${q.x} ${q.y}`; }).join('')}),

  dessin('gateau', 'Gâteau d’anniversaire', [
    zone('lavande', FOND), ...serie(9, i => zone(cycle(['rouge', 'jaune', 'azur', 'pomme'], i), poly(i * 45, 14 + 16 * Math.sin(i / 9 * Math.PI), i * 45 + 40, 14 + 16 * Math.sin((i + 1) / 9 * Math.PI), i * 45 + 20, 56 + 14 * Math.sin((i + .5) / 9 * Math.PI)))),
    zone('creme', rect(0, 340, 400, 60)), ...serie(10, i => zone(cycle(['turquoise', 'menthe'], i), rect(i * 40, 384, 40, 16))), zone('perle', ovale(200, 354, 170, 20)), 
    zone('corail', rect(52, 256, 296, 96, 10)), zone('creme', 'M52 262Q52 250 66 250L334 250Q348 250 348 262L348 290Q332 312 318 290Q300 316 282 290Q264 312 246 290Q228 316 210 290Q192 312 174 290Q156 316 138 290Q120 312 102 290Q84 316 68 290Q56 304 52 290Z'),
    ...serie(7, i => zone(cycle(['jaune', 'bonbon'], i), ovale(74 + i * 42, 330, 11))),
    zone('azur', rect(92, 176, 216, 80, 10)), zone('creme', 'M92 184Q92 170 106 170L294 170Q308 170 308 184L308 204Q292 226 276 204Q258 228 240 204Q220 226 200 204Q180 228 160 204Q142 226 124 204Q106 222 92 204Z'), ...serie(5, i => zone('citron', etoile(120 + i * 40, 238, 12))),
    zone('bonbon', rect(136, 116, 128, 60, 10)), zone('creme', 'M136 122Q136 110 150 110L250 110Q264 110 264 122L264 134Q250 152 234 134Q218 154 200 134Q182 154 166 134Q150 152 136 134Z'),
    ...serie(5, i => { const x = 154 + i * 23; return [zone(cycle(['rouge', 'jaune', 'pomme'], i), rect(x - 4.5, 82, 9, 32)), zone('orange', petale(x, 82, 0, 22, 9, -90))]; }),
    ...[[36, 170, 'rouge'], [364, 160, 'jaune'], [44, 110, 'pomme'], [352, 96, 'bonbon']].map(([x, y, c]) => zone(c, ovale(x, y, 22, 27))),
    zone('turquoise', rect(8, 312, 50, 44, 4)), zone('citron', rect(28, 312, 10, 44)), zone('violet', rect(344, 316, 48, 42, 4)), zone('citron', rect(363, 316, 10, 42))
  ], {traits: 'M36 197Q30 240 38 300M364 187Q370 240 362 306M44 137Q50 170 40 200M352 123Q348 160 358 190'}),

  dessin('donut', 'Donut', [
    zone('turquoise', FOND), ...serie(4, i => serie(4, j => zone('menthe', ovale(50 + i * 100, 50 + j * 100, 30)))),
    zone('miel', DONUT), zone('caramel', 'M50 220Q80 330 200 336Q320 330 350 220L360 360L40 360Z', DONUT),
    zone('bonbon', 'M64 196C64 110 130 74 200 74C276 74 336 116 336 196C336 224 320 236 308 220C300 250 282 268 268 244C258 290 236 300 224 270C210 300 182 296 176 268C160 296 136 284 132 252C116 270 96 262 94 232C78 240 64 222 64 196Z'),
    zone('miel', ovale(200, 190, 50, 42)), zone('turquoise', ovale(200, 196, 40, 33)),
    ...vermicelles(['jaune', 'azur', 'pomme', 'creme', 'violet'], [[92, 180, 40], [112, 140, -30], [146, 112, 60], [186, 94, 0], [226, 100, 30], [262, 116, -40], [294, 146, 60], [310, 190, 10], [280, 218, -30], [250, 246, 50], [210, 256, 0], [164, 250, 30], [126, 222, -50], [122, 178, 10], [150, 142, -20], [200, 126, 30], [246, 142, 70], [276, 176, -20], [92, 210, 80]], 12),
    zone('perle', rect(300, 304, 66, 72, 12)), zone('brun', ovale(333, 306, 33, 9)), zone('perle', secteur(366, 340, 12, 20, -80, 80)), zone('rouge', coeur(332, 346, 15)), ...vermicelles(['caramel', 'brun'], [[60, 366, 20], [92, 378, -10], [124, 370, 40]], 14)
  ], {traits: 'M320 290Q314 280 322 270M342 290Q336 280 344 270'}),

  dessin('fruits', 'Corbeille de fruits', [
    zone('creme', FOND), ...serie(5, i => zone('citron', rect(i * 80 + 20, 0, 40, 330))), ...nappe(320, 'azur', 'perle'),
    zone('vert', petale(200, 90, 0, 80, 18, -90)), zone('sapin', petale(200, 90, 0, 72, 18, -125)), zone('sapin', petale(200, 90, 0, 72, 18, -55)), zone('vert', petale(200, 96, 0, 62, 16, -155)), zone('vert', petale(200, 96, 0, 62, 16, -25)),
    zone('miel', ovale(200, 170, 52, 80)), ...serie(4, j => serie(3, i => zone(cycle(['jaune', 'orange'], i + j), etoile(172 + i * 28, 116 + j * 32, 13, 4, .75), ovale(200, 170, 52, 80)))),
    zone('jaune', 'M262 250Q340 220 336 130L352 126Q372 220 296 262Z'), zone('citron', 'M250 250Q312 214 314 134L328 132Q338 214 280 262Z'),
    zone('rouge', ovale(116, 204, 48, 46)), zone('vert', petale(118, 160, 0, 36, 11, -30)), zone('corail', ovale(98, 190, 9, 14, 20)),
    ...[[60, 230], [82, 246], [50, 254], [70, 268], [40, 236], [92, 268]].map(([x, y]) => zone('violet', ovale(x, y, 15))),
    zone('orange', ovale(168, 240, 42)), zone('abricot', ovale(154, 226, 9, 6, -30)), zone('vert', petale(168, 200, 0, 26, 9, -150)), zone('pomme', ovale(248, 242, 40, 38)), zone('vert', petale(248, 206, 0, 26, 9, -20)),
    zone('caramel', 'M36 264L364 264Q350 356 280 366L120 366Q50 356 36 264Z'), ...serie(3, j => serie(9 - j, i => zone(cycle(['miel', 'brun'], i + j), rect(48 + j * 16 + i * 34, 284 + j * 26, 30, 18, 5)))), zone('brun', rect(26, 256, 348, 18, 8)),
    ...cerise(350, 380, 13), ...cerise(322, 384, 13), zone('rouge', 'M30 356Q50 346 66 360Q62 392 44 392Q24 382 30 356Z'), zone('vert', etoile(48, 354, 15))
  ], {traits: 'M116 162Q114 150 120 142M168 202V194M248 206V196'}),

  dessin('sushis', 'Sushis', [
    zone('rose', FOND), ...serie(4, j => serie(6, i => zone(cycle(['bonbon', 'creme'], j), secteur(i * 80 + (j % 2) * 40 - 20, 44 + j * 30, 12, 34, 180, 360)))), zone('sapin', rect(0, 170, 400, 230)), 
    zone('caramel', rect(24, 196, 352, 158, 12)), zone('miel', rect(24, 196, 352, 14, 5)), zone('brun', rect(60, 354, 36, 18)), zone('brun', rect(304, 354, 36, 18)),
    ...[[82, 'corail', 'abricot'], [200, 'rouge', 'rose'], [318, 'jaune', 'citron']].flatMap(([x, c, d], k) => [zone('perle', rect(x - 44, 238, 88, 34, 14)), zone(c, `M${x - 52} 246Q${x - 48} 210 ${x} 210Q${x + 48} 210 ${x + 52} 246Q${x} 232 ${x - 52} 246Z`), ...[-26, 0, 26].map(d2 => zone(d, ovale(x + d2, 224, 5, 11, 20))), ...(k === 2 ? [zone('sapin', rect(x - 9, 206, 18, 66))] : [])]),
    ...[[74, 'orange'], [142, 'rouge'], [210, 'pomme'], [278, 'jaune'], [340, 'bonbon']].flatMap(([x, c]) => [zone('sapin', ovale(x, 312, 30)), zone('perle', ovale(x, 312, 23)), zone(c, ovale(x, 312, 12)), zone('vert', petale(x, 312, 2, 13, 5, 200))]),
    zone('creme', ovale(330, 128, 40, 14)), zone('brun', ovale(330, 126, 30, 9)), zone('pomme', ovale(56, 146, 22, 15)), ...tour(5, a => zone('corail', petale(106, 146, 2, 22, 9, a))),
    zone('rouge', poly(130, 104, 398, 60, 398, 68, 132, 111)), zone('rouge', poly(130, 122, 398, 86, 398, 94, 132, 129)), 
    zone('bleu', rect(166, 126, 54, 48, 12)), zone('ciel', rect(166, 140, 54, 10)), zone('pomme', ovale(193, 128, 26, 7))
  ], {}),

  dessin('bonbons', 'Bocal de bonbons', [
    zone('citron', FOND), ...serie(8, i => i % 2 ? [zone('jaune', rect(i * 50, 0, 50, 340))] : []), zone('caramel', rect(0, 336, 400, 64)), zone('miel', rect(0, 336, 400, 14)),
    zone('ciel', BOCAL),
    ...serie(5, j => serie(6, i => zone(cycle(['rouge', 'jaune', 'pomme', 'violet', 'orange', 'bonbon', 'azur'], i * 3 + j * 2), ovale(94 + i * 43 + (j % 2) * 20, 352 - j * 37, 21), BOCAL))),
    zone('perle', rect(98, 92, 204, 22, 8)), zone('rouge', rect(106, 62, 188, 32, 10)), zone('rose', ovale(200, 52, 22, 16)), ...serie(5, i => zone('creme', ovale(130 + i * 35, 78, 9))),
    zone('creme', rect(142, 236, 116, 64, 12)), zone('bonbon', coeur(200, 270, 22)),
    ...[[42, 250, 'bonbon', 'creme'], [358, 230, 'turquoise', 'creme']].flatMap(([x, y, a, b]) => [zone('perle', rect(x - 4, y, 8, 126)), zone(a, ovale(x, y, 34)), ...tour(6, t => zone(b, petale(x, y, 4, 33, 11, t))), zone(a, ovale(x, y, 8))]),
    ...[[90, 384, 'rouge', 'rose'], [300, 380, 'violet', 'lavande'], [200, 388, 'vert', 'pomme']].flatMap(([x, y, a, b]) => [zone(b, poly(x - 14, y, x - 36, y - 13, x - 36, y + 13)), zone(b, poly(x + 14, y, x + 36, y - 13, x + 36, y + 13)), zone(a, ovale(x, y, 19, 14))])
  ], {traits: 'M92 180Q88 210 92 240'}),

  dessin('pancakes', 'Pancakes', [
    zone('azur', FOND), ...serie(5, i => serie(3, j => fleur('ciel', 'perle', 40 + i * 80, 40 + j * 90 + (i % 2) * 40, 9))), ...nappe(320, 'orange', 'creme'),
    zone('perle', ovale(200, 340, 180, 34)), zone('ciel', ovale(200, 336, 150, 24)),
    ...serie(6, i => [zone('caramel', rect(80 - (i % 2) * 8, 298 - i * 27, 240, 30, 14)), zone('sable', rect(84 - (i % 2) * 8, 312 - i * 27, 232, 9, 4))]), zone('miel', ovale(196, 166, 122, 30)),
    zone('brun', 'M96 166Q120 142 200 144Q290 142 302 168Q306 214 294 236Q280 240 280 210Q276 186 262 200Q262 280 248 284Q234 284 236 220Q226 196 214 206Q208 240 196 236Q186 230 188 206Q170 190 158 210Q160 262 146 262Q132 262 136 206Q116 190 112 210Q98 196 96 166Z'),
    zone('citron', 'M160 130L214 116L246 136L246 156L192 168L160 150Z'), zone('jaune', 'M160 130L192 146L192 168L160 150Z'),
    ...[[116, 146], [276, 146], [140, 120], [262, 116]].flatMap(([x, y], i) => i % 2 ? [zone('rouge', `M${x - 17} ${y - 8}Q${x} ${y - 20} ${x + 17} ${y - 8}Q${x + 13} ${y + 20} ${x} ${y + 22}Q${x - 13} ${y + 20} ${x - 17} ${y - 8}Z`), zone('vert', etoile(x, y - 12, 13))] : [zone('violet', ovale(x, y, 15)), zone('lavande', ovale(x, y - 3, 6))]),
    zone('creme', 'M330 210Q326 260 340 296L376 296Q390 260 386 210Z'), zone('orange', 'M331 234L386 234Q386 262 376 296L340 296Q330 266 331 234Z'), zone('creme', secteur(328, 250, 11, 18, 90, 270)),
    zone('gris', rect(22, 226, 8, 150, 4)), ...[12, 23, 34].map(x => zone('gris', rect(x - 1, 196, 6, 34, 2)))
  ], {})
]);
