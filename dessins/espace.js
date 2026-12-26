const PLANETE_RAYEE = ovale(200, 200, 88);
const CORPS_FUSEE = 'M200 30C260 90 262 190 244 270L156 270C138 190 140 90 200 30Z';
const COUPOLE = 'M128 160C128 70 272 70 272 160Z';

/** Petite planète avec un anneau. */
const planete = (x, y, r, couleur, anneau) => [zone(couleur, ovale(x, y, r)), zone(anneau, ovale(x, y, r * 1.7, r * .32, -20)), zone(couleur, secteur(x, y, .1, r, 175, 325))];

/** Sol lunaire et ses cratères. */
const lune = y => [zone('gris', colline(y, 50)), ...[[50, 40, 26], [130, 62, 18], [230, 50, 22], [330, 44, 28], [290, 74, 14], [180, 82, 16], [60, 82, 16]].map(([x, d, r]) => zone('ardoise', ovale(x, y + d - 10, r, r * .4)))];

ajouterCategorie('espace', 'Espace', 'fusee', [
  dessin('fusee', 'Fusée', [
    zone('marine', FOND), ...etoiles([50, 60, 16], [110, 130, 11], [340, 50, 18], [300, 130, 10], [360, 220, 14], [40, 220, 12]), ...planete(330, 300, 26, 'corail', 'citron'), zone('gris', ovale(62, 320, 32)), zone('ardoise', ovale(52, 312, 8)), zone('ardoise', ovale(74, 328, 10)), zone('ardoise', ovale(70, 304, 5)),
    ...[[-26, 90, 'rouge'], [26, 90, 'rouge'], [-12, 108, 'orange'], [12, 108, 'orange'], [0, 118, 'jaune']].map(([d, h, c]) => zone(c, petale(200 + d, 276, 0, h, 20, 90 - d * .4))),
    ...miroir('rouge', 'M150 190C110 210 96 250 100 306L160 268Z'), ...miroir('orange', 'M146 220C124 234 114 256 114 282L156 258Z'),
    zone('perle', CORPS_FUSEE), zone('rouge', rect(100, 0, 200, 92), CORPS_FUSEE), zone('jaune', rect(100, 92, 200, 12), CORPS_FUSEE), zone('azur', rect(100, 226, 200, 16), CORPS_FUSEE), zone('orange', rect(100, 242, 200, 30), CORPS_FUSEE),
    zone('jaune', ovale(200, 146, 30)), zone('ciel', ovale(200, 146, 21)), ...tour(8, a => zone('orange', ovale(polaire(200, 146, 25.5, a).x, polaire(200, 146, 25.5, a).y, 3.8))),
    zone('azur', ovale(200, 200, 14)), zone('ardoise', poly(164, 270, 236, 270, 228, 288, 172, 288)),
    zone('rouge', petale(200, 210, 0, 74, 12, 90))
  ], {traits: 'M188 142L198 132'}),

  dessin('astronaute', 'Astronaute', [
    zone('nuit', FOND), ...etoiles([50, 50, 14], [345, 60, 17], [70, 180, 10], [330, 200, 12], [120, 30, 9]), zone('azur', ovale(330, 120, 38)), zone('vert', 'M304 100Q330 88 340 104Q330 122 312 120Z'), zone('vert', 'M334 126Q362 118 364 138Q350 152 336 144Z'), ...lune(320),
    zone('ardoise', rect(128, 186, 144, 110, 18)),
    ...miroir('perle', 'M150 200C100 210 84 250 84 290L118 294C122 262 140 250 160 244Z'), ...paire('orange', 100, 302, 20, 17),
    zone('perle', rect(146, 190, 108, 110, 26)), ...miroir('perle', 'M148 280L144 350L192 350L198 286Z'), ...miroir('orange', 'M140 344L194 344L194 370L128 370Q126 350 140 344Z'), ...miroir('azur', 'M146 316L194 316L194 328L145 328Z'), ...miroir('azur', 'M94 258L128 264L124 276L88 270Z'),
    zone('gris', rect(164, 222, 72, 46, 8)), zone('rouge', ovale(180, 236, 7)), zone('jaune', ovale(200, 236, 7)), zone('pomme', ovale(220, 236, 7)), zone('azur', rect(174, 250, 52, 11, 3)),
    zone('perle', ovale(200, 128, 76, 72)), zone('orange', ovale(200, 128, 60, 52)), zone('ciel', ovale(200, 128, 52, 44)), zone('abricot', ovale(200, 136, 34, 32)), zone('brun', 'M166 130Q170 100 200 102Q230 100 234 130Q216 114 200 118Q184 114 166 130Z'), ...paire('orange', 124, 132, 11, 19),
    zone('brun', rect(330, 236, 6, 104)), zone('bonbon', 'M336 238Q356 228 372 242Q386 250 398 240L398 280Q384 290 370 280Q354 270 336 280Z'), zone('citron', etoile(366, 260, 13))
  ], {yeux: [[188, 138, 5], [212, 138, 5]], traits: 'M190 152Q200 160 210 152'}),

  dessin('saturne', 'Planète aux anneaux', [
    zone('marine', FOND), ...etoiles([60, 60, 16], [330, 50, 13], [360, 330, 17], [45, 330, 12], [200, 40, 10], [210, 370, 14]),
    zone('miel', ovale(200, 200, 182, 52, -18)), zone('citron', ovale(200, 200, 160, 41, -18)), zone('corail', ovale(200, 200, 138, 31, -18)), zone('marine', ovale(200, 200, 116, 22, -18)),
    zone('orange', PLANETE_RAYEE),
    ...[['jaune', 118, 22], ['abricot', 150, 14], ['corail', 174, 20], ['jaune', 238, 16], ['miel', 262, 30]].map(([c, y, h]) => zone(c, `M90 ${y + 36}L310 ${y - 36}L310 ${y - 36 + h}L90 ${y + 36 + h}Z`, PLANETE_RAYEE)),
    zone('brique', ovale(236, 160, 17, 10, -18), PLANETE_RAYEE), zone('brique', ovale(160, 158, 10, 6, -18), PLANETE_RAYEE),
    ...[['miel', 182, 52, 160, 41], ['citron', 160, 41, 138, 31], ['corail', 138, 31, 116, 22]].map(([c, a, b, d, e]) => {
      const p = (rx, s) => polaire(200, 200, rx, -18 + s);
      const [g1, d1, g2, d2] = [p(a, 180), p(a, 0), p(d, 180), p(d, 0)];
      return zone(c, `M${g1.x} ${g1.y}A${a} ${b} -18 0 0 ${d1.x} ${d1.y}L${d2.x} ${d2.y}A${d} ${e} -18 0 1 ${g2.x} ${g2.y}Z`);
    }),
    zone('gris', ovale(330, 120, 20)), zone('ardoise', ovale(324, 114, 6)), zone('ardoise', ovale(337, 126, 5)), zone('bonbon', ovale(66, 270, 24)), zone('rose', ovale(66, 270, 24, 7, 15)), zone('turquoise', ovale(120, 90, 15)),
    zone('perle', 'M250 330L330 300Q352 300 346 320Q340 336 322 330Z'), zone('azur', petale(330, 316, 0, 90, 14, 160))
  ]),

  dessin('systeme-solaire', 'Système solaire', [
    zone('marine', FOND), ...[186, 158, 130, 100, 72].map((r, i) => zone(cycle(['nuit', 'marine'], i), ovale(200, 200, r))),
    ...tour(16, (a, i) => zone(cycle(['orange', 'rouge'], i), petale(200, 200, 36, 66, 11, a))), zone('jaune', ovale(200, 200, 42)), zone('orange', ovale(186, 190, 9)), zone('orange', ovale(214, 212, 11)),
    ...[[72, 30, 9, 'gris'], [86, 160, 12, 'abricot'], [100, 270, 14, 'azur'], [130, 45, 13, 'rouge'], [130, 200, 9, 'miel']].map(([d, a, r, c]) => { const p = polaire(200, 200, d, a); return zone(c, ovale(p.x, p.y, r)); }),
    zone('vert', petale(200, 88, 0, 20, 7, 60)),
    ...[[158, 120, 28, 'orange', 'creme'], [172, 340, 20, 'turquoise', 'menthe'], [172, 212, 18, 'bleu', 'azur']].flatMap(([d, a, r, c1, c2]) => { const p = polaire(200, 200, d, a), m = ovale(p.x, p.y, r); return [zone(c1, m), zone(c2, rect(p.x - r, p.y - r * .5, r * 2, r * .4), m), zone(c2, rect(p.x - r, p.y + r * .2, r * 2, r * .35), m)]; }),
    ...planete(334, 72, 20, 'miel', 'citron'),
    ...etoiles([30, 30, 15], [370, 372, 16], [34, 366, 13], [370, 180, 9], [24, 200, 9]), zone('perle', ovale(80, 40, 10)), zone('ciel', petale(80, 40, 8, 74, 12, -20))
  ]),

  dessin('soucoupe', 'Soucoupe volante', [
    zone('nuit', FOND), ...etoiles([46, 50, 15], [280, 70, 12], [90, 100, 10], [320, 120, 9], [200, 26, 11]), zone('citron', 'M320 20A30 30 0 1 0 352 30A24 24 0 1 1 320 20Z'),
    zone('citron', poly(130, 210, 270, 210, 330, 370, 70, 370)), zone('jaune', poly(168, 210, 232, 210, 262, 370, 138, 370)),
    zone('sapin', colline(350)), 
    zone('ciel', COUPOLE), zone('pomme', ovale(200, 136, 34, 36)), zone('pomme', rect(176, 160, 48, 20)), ...miroir('vert', 'M182 106L166 78L172 76L190 104Z'), ...paire('bonbon', 168, 76, 8),
    zone('violet', ovale(200, 186, 150, 42)), zone('prune', ovale(200, 170, 104, 20)), zone('ardoise', ovale(200, 214, 70, 16)),
    ...serie(7, i => zone(cycle(['jaune', 'rouge', 'azur'], i), ovale(80 + i * 40, 194 + 12 * Math.sin(i / 6 * Math.PI), 11))),
    zone('creme', ovale(200, 304, 44, 28)), zone('brun', ovale(182, 296, 10, 8)), zone('brun', ovale(214, 312, 12, 9)), zone('creme', ovale(246, 288, 20, 17)), zone('rose', ovale(256, 294, 11, 8)), zone('brun', petale(238, 276, 0, 18, 6, -140)), ...[172, 188, 212, 226].map(x => zone('creme', rect(x - 5, 324, 10, 24, 4))),
    ...sapin(36, 388, 90), ...sapin(364, 388, 90), zone('rouge', rect(290, 356, 44, 30)), zone('brique', poly(282, 358, 312, 334, 342, 358)), zone('jaune', rect(302, 364, 16, 22))
  ], {yeux: [[186, 134, 6, 10], [214, 134, 6, 10], [242, 284, 3]], traits: 'M188 154Q200 164 212 154M158 302Q140 300 144 282'}),

  dessin('extraterrestre', 'Extraterrestre', [
    zone('lavande', FOND), ...etoiles([50, 44, 14], [360, 100, 12], [30, 150, 9]), ...planete(320, 60, 28, 'corail', 'jaune'), zone('turquoise', ovale(80, 90, 26)), zone('menthe', ovale(80, 90, 26, 8, -15)),
    zone('bonbon', colline(320, 40)), ...[[60, 350, 26], [340, 346, 30], [110, 384, 18], [290, 386, 20]].map(([x, y, r]) => zone('prune', ovale(x, y, r, r * .42))),
    ...[[40, 310, 'orange'], [366, 300, 'turquoise']].flatMap(([x, y, c]) => [zone('pomme', rect(x - 5, y - 54, 10, 64)), zone(c, ovale(x, y - 60, 20)), zone('citron', ovale(x, y - 60, 9))]),
    zone('vert', ovale(200, 330, 60, 56)), zone('citron', ovale(200, 336, 36, 36)), ...[312, 330, 348].map(y => zone('pomme', rect(150, y, 100, 8), ovale(200, 336, 36, 36))),
    ...miroir('vert', 'M150 300C110 290 90 260 86 226L102 222C110 250 130 270 160 278Z'), ...[[76, 214], [90, 206], [104, 214]].flatMap(([x, y]) => paire('pomme', x, y, 9)),
    ...paire('vert', 164, 384, 30, 14),
    ...[-34, 0, 34].map((d, i) => zone('vert', poly(196 + d, 110, 194 + d * 1.7, 50 - (d ? 0 : 14), 202 + d * 1.7, 50 - (d ? 0 : 14), 204 + d, 110))), ...[-34, 0, 34].map((d, i) => zone(cycle(['bonbon', 'jaune', 'azur'], i), ovale(198 + d * 1.7, 44 - (d ? 0 : 14), 13))),
    zone('vert', 'M90 170C90 60 310 60 310 170C310 240 250 284 200 284C150 284 90 240 90 170Z'),
    zone('creme', ovale(200, 150, 40)), ...paire('creme', 130, 176, 25), zone('azur', ovale(200, 152, 24)), ...paire('orange', 132, 178, 14),
    ...[[116, 128, 9], [150, 104, 11], [262, 108, 12], [288, 140, 8], [150, 230, 8], [252, 232, 9]].map(([x, y, r]) => zone('pomme', ovale(x, y, r))),
    zone('rouge', 'M160 226Q200 244 240 226Q230 268 200 268Q170 268 160 226Z'), zone('rose', ovale(200, 262, 16, 8), 'M160 226Q200 244 240 226Q230 268 200 268Q170 268 160 226Z'), zone('creme', poly(178, 231, 194, 235, 186, 246)), zone('creme', poly(206, 235, 222, 231, 214, 246))
  ], {yeux: [[200, 152, 11], [132, 178, 7], [268, 178, 7]]}),

  dessin('robot', 'Robot', [
    zone('ciel', FOND), ...serie(5, i => serie(4, j => (i + j) % 2 ? [zone('perle', rect(i * 80, j * 80, 80, 80))] : [])), zone('ardoise', rect(0, 330, 400, 70)), zone('gris', rect(0, 330, 400, 14)),
    ...tour(8, a => zone('miel', petale(52, 70, 18, 44, 10, a))), zone('jaune', ovale(52, 70, 28)), zone('ciel', ovale(52, 70, 11)), ...tour(8, a => zone('corail', petale(352, 90, 14, 38, 9, a))), zone('orange', ovale(352, 90, 23)), zone('ciel', ovale(352, 90, 9)),
    zone('ardoise', rect(196, 34, 8, 36)), zone('rouge', ovale(200, 30, 13)), 
    ...miroir('ardoise', 'M112 198L78 206L66 262L82 266L94 220L112 216Z'), ...miroir('orange', 'M60 262L92 268L90 286L100 306L84 310L74 292L60 306L46 296L58 280Z'),
    ...miroir('ardoise', 'M154 296L186 296L186 340L154 340Z'), ...serie(3, i => miroir('jaune', poly(150, 300 + i * 13, 190, 300 + i * 13, 190, 306 + i * 13, 150, 306 + i * 13))), ...miroir('orange', 'M138 340L192 340L192 368L128 368Q128 346 138 340Z'),
    zone('ardoise', rect(176, 160, 48, 28)), zone('turquoise', rect(110, 182, 180, 118, 16)), ...paire('orange', 112, 206, 18),
    zone('perle', rect(134, 202, 74, 56, 8)), zone('bonbon', coeur(171, 230, 18)), ...serie(3, i => serie(2, j => zone(cycle(['rouge', 'jaune', 'pomme'], i + j), ovale(230 + i * 20, 214 + j * 22, 8)))), zone('menthe', rect(134, 268, 132, 20, 6)), ...serie(6, i => zone(cycle(['azur', 'violet'], i), rect(140 + i * 20, 272, 13, 12))),
    zone('turquoise', rect(120, 66, 160, 106, 20)), zone('menthe', rect(134, 80, 132, 56, 12)), ...paire('ardoise', 112, 118, 11, 24), zone('perle', rect(156, 144, 88, 18, 6)), ...serie(4, i => zone('jaune', rect(162 + i * 20, 147, 14, 12)))
  ], {yeux: [[168, 108, 11, 20], [232, 108, 11, 20]]}),

  dessin('rover', 'Rover martien', [
    zone('abricot', FOND), zone('citron', ovale(320, 70, 34)), zone('gris', ovale(80, 60, 16)), zone('corail', 'M0 230L50 150L110 150L130 210L200 180L240 110L330 110L360 200L400 180L400 280L0 280Z'), zone('miel', 'M56 166L104 166L110 180L48 180Z'), zone('miel', 'M240 128L332 128L338 146L232 146Z'),
    zone('orange', colline(260, 26)), zone('caramel', colline(350, 20)),
    zone('perle', rect(120, 190, 160, 60, 8)), zone('azur', poly(96, 176, 236, 176, 252, 196, 80, 196)), ...serie(5, i => zone('bleu', poly(100 + i * 28, 179, 120 + i * 28, 179, 122 + i * 30, 193, 92 + i * 30, 193))),
    zone('gris', rect(246, 100, 11, 96)), zone('perle', rect(224, 74, 58, 34, 8)), zone('azur', ovale(240, 91, 10)), zone('azur', ovale(265, 91, 10)),
    zone('gris', 'M120 214L60 236L52 286L64 290L72 246L126 230Z'), zone('jaune', 'M44 284L72 290L66 310L38 304Z'),
    zone('perle', 'M290 176Q300 130 344 130Q344 176 290 176Z'), zone('rouge', ovale(306, 142, 6)), zone('gris', poly(290, 176, 280, 196, 292, 196, 304, 174)),
    zone('rouge', rect(136, 206, 40, 26, 4)), zone('jaune', rect(186, 206, 26, 11, 3)), zone('pomme', rect(186, 221, 26, 11, 3)), zone('orange', ovale(238, 220, 12)),
    zone('ardoise', poly(126, 250, 274, 250, 300, 286, 100, 286)), ...[112, 200, 288].flatMap(x => [...roue(x, 304, 32, 'orange'), ...tour(6, a => zone('ardoise', petale(x, 304, 9, 19, 4, a)))]),
    ...[[50, 368, 24, 14], [160, 376, 18, 10], [340, 364, 28, 16], [270, 384, 14, 9]].map(([x, y, a, b], i) => zone(cycle(['brique', 'miel'], i), ovale(x, y, a, b))), zone('pomme', ovale(366, 306, 15, 20)), ...[356, 376].map(x => zone('vert', ovale(x, 284, 5)))
  ], {yeux: [[361, 303, 3], [371, 303, 3]], traits: 'M356 288L362 294M376 288L370 294M362 312Q366 316 370 312'}),

  dessin('satellite', 'Satellite', [
    zone('marine', FOND), ...etoiles([50, 50, 15], [130, 30, 9], [350, 40, 16], [366, 230, 11], [30, 220, 12]), 
    zone('azur', ovale(200, 470, 250, 190)), zone('vert', 'M40 340Q90 296 150 306Q170 330 130 350Q120 390 70 400L20 400Z', ovale(200, 470, 250, 190)), zone('vert', 'M220 296Q300 290 340 330Q350 366 300 370Q250 360 240 330Z', ovale(200, 470, 250, 190)), zone('perle', nuage(200, 366, .7)), zone('perle', nuage(330, 392, .6)),
    zone('gris', rect(60, 160, 280, 10)),
    ...[24, 262].flatMap(x => serie(4, i => serie(3, j => zone(cycle(['bleu', 'azur'], i + j), rect(x + i * 29, 118 + j * 32, 27, 30))))),
    zone('jaune', rect(158, 110, 84, 110, 10)), zone('orange', rect(158, 146, 84, 12)), zone('orange', rect(158, 184, 84, 12)), zone('perle', ovale(200, 170, 18)), zone('azur', ovale(200, 170, 10)), zone('rouge', ovale(174, 128, 6)), zone('pomme', ovale(200, 128, 6)), zone('rouge', ovale(226, 128, 6)),
    zone('gris', rect(195, 78, 10, 34)), zone('perle', 'M150 44Q200 110 250 44Z'), zone('gris', ovale(200, 44, 50, 13)), zone('rouge', ovale(200, 36, 7)), 
    zone('ardoise', poly(180, 220, 220, 220, 232, 248, 168, 248)), ...[-14, 0, 14].map((d, i) => zone(cycle(['orange', 'jaune'], i), petale(200 + d, 248, 0, 38, 9, 90)))
  ]),

  dessin('telescope', 'Observatoire', [
    zone('nuit', FOND), zone('marine', 'M0 0L400 0L400 90Q200 180 0 60Z'), ...etoiles([60, 40, 15], [150, 60, 10], [230, 36, 13], [40, 190, 13], [370, 30, 10], [30, 120, 9], [360, 150, 11]), zone('creme', ovale(110, 118, 26)), zone('sable', ovale(102, 112, 7)), zone('sable', ovale(120, 124, 5)), zone('perle', petale(280, 130, 0, 70, 9, -20)),
    zone('lavande', poly(0, 320, 60, 230, 120, 300, 170, 260, 240, 310, 330, 230, 400, 300, 400, 400, 0, 400)), zone('sapin', colline(330)),
    zone('creme', rect(110, 236, 180, 100)), zone('corail', rect(102, 226, 196, 16, 4)), zone('gris', 'M112 226C112 110 288 110 288 226Z'), zone('ardoise', 'M176 142L222 142L236 226L190 226Z'),
    zone('jaune', 'M180 190L272 84L304 110L212 216Z'), zone('orange', 'M266 80L282 62L322 96L308 114Z'), zone('azur', ovale(302, 79, 27, 8, 40)), zone('orange', 'M206 158L228 178L238 166L216 146Z'),
    ...[130, 238].map(x => zone('azur', rect(x, 258, 32, 32, 16))), zone('brun', rect(182, 268, 36, 68, 12)), zone('jaune', ovale(209, 304, 4.5)),
    zone('sable', 'M182 336L218 336Q230 370 260 400L140 400Q170 370 182 336Z'), ...sapin(50, 372, 110, 'vert'), ...sapin(350, 372, 120, 'vert'), ...sapin(96, 392, 60, 'vert'), ...sapin(306, 394, 64, 'vert')
  ], {traits: 'M146 258V290M130 274H162M254 258V290M238 274H270M150 180Q160 156 172 148'})
]);
