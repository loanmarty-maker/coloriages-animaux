const TOILE_BALLON = 'M200 20C90 20 60 130 110 190Q150 236 172 262L228 262Q250 236 290 190C340 130 310 20 200 20Z';
const FUSELAGE = 'M34 214C40 180 90 170 140 168L300 168Q350 160 384 176Q372 236 300 246L120 248C70 248 30 240 34 214Z';

/** Façade d'immeuble avec ses fenêtres. */
const immeuble = (x, y, l, bas, couleur, fenetre = 'citron') => [
  zone(couleur, rect(x, y, l, bas - y)),
  ...serie(Math.floor((bas - y - 10) / 34), i => serie(Math.floor(l / 28), j => zone(fenetre, rect(x + 8 + j * 26, y + 12 + i * 34, 15, 18))))
];

/** Route bordée de pointillés. */
const route = y => [zone('ardoise', rect(0, y, 400, 400 - y)), ...serie(5, i => zone('citron', rect(8 + i * 84, y + 38, 48, 10)))];

ajouterCategorie('vehicules', 'Véhicules', 'montgolfiere', [
  dessin('voiture', 'Voiture', [
    zone('ciel', FOND), ...soleil(350, 50, 20), zone('perle', nuage(80, 60, .8)), ...immeuble(10, 100, 64, 290, 'corail'), ...immeuble(84, 60, 62, 290, 'lavande'), ...immeuble(260, 90, 62, 290, 'menthe'), ...immeuble(332, 120, 64, 290, 'abricot'),
    zone('pomme', rect(0, 280, 400, 30)), ...route(310),
    zone('bleu', 'M98 226C116 160 150 142 200 142C256 142 276 176 300 226Z'),
    zone('ciel', 'M122 222C134 178 156 160 190 160L190 222Z'), zone('ciel', 'M204 160C246 160 258 182 276 222L204 222Z'),
    zone('rouge', 'M36 286C34 240 60 226 98 222L300 222C350 226 372 244 370 286Q370 300 350 300L54 300Q36 300 36 286Z'),
    zone('jaune', rect(46, 262, 316, 12)), zone('perle', ovale(54, 248, 13, 11)), zone('orange', ovale(358, 246, 9, 12)),
    zone('ardoise', rect(28, 284, 34, 16, 6)), zone('ardoise', rect(344, 284, 36, 16, 6)), zone('gris', rect(150, 240, 24, 8, 3)), zone('gris', rect(236, 240, 24, 8, 3)),
    ...roue(108, 302, 36), ...roue(300, 302, 36),
    zone('caramel', rect(140, 120, 60, 24, 5)), zone('bonbon', rect(206, 112, 52, 32, 5)), zone('jaune', rect(156, 96, 32, 24, 4))
  ], {traits: 'M197 160V290M170 120V144M232 112V144'}),

  dessin('camion-pompier', 'Camion de pompier', [
    zone('creme', FOND), ...immeuble(12, 40, 90, 290, 'abricot', 'azur'), ...immeuble(290, 70, 96, 290, 'lavande', 'azur'),
    ...[[40, 40, -110], [62, 34, -90], [84, 44, -70]].map(([x, y, a], i) => zone(cycle(['orange', 'jaune', 'rouge'], i), petale(x, y + 14, 0, 52, 18, a))),
    ...route(300),
    ...serie(6, i => zone(cycle(['gris', 'perle'], i), poly(300 - i * 38, 176 - i * 16, 300 - i * 38, 156 - i * 16, 262 - i * 38, 140 - i * 16, 262 - i * 38, 160 - i * 16))),
    zone('rouge', rect(40, 180, 250, 110, 8)), zone('rouge', 'M284 200L340 200Q372 220 376 252L376 290L284 290Z'),
    zone('ciel', 'M300 212L336 212Q354 224 358 248L300 248Z'), zone('azur', rect(334, 186, 24, 14, 5)),
    zone('jaune', rect(40, 256, 336, 12)), 
    ...[52, 116].flatMap(x => [zone('gris', rect(x, 192, 54, 54, 4)), ...serie(3, i => zone('ardoise', rect(x + 6, 200 + i * 15, 42, 8)))]),
    zone('perle', ovale(212, 218, 28)), zone('orange', ovale(212, 218, 20)), zone('perle', ovale(212, 218, 11)), zone('rouge', ovale(212, 218, 5)),
    zone('citron', ovale(368, 272, 9, 11)), zone('ardoise', rect(290, 180, 14, 22, 4)),
    ...roue(94, 296, 32), ...roue(160, 296, 32), ...roue(322, 296, 32),
    zone('azur', petale(100, 74, 0, 34, 10, 160)), zone('brique', rect(16, 290, 24, 34, 6)), zone('jaune', ovale(28, 290, 12, 8))
  ]),

  dessin('train', 'Train', [
    zone('ciel', FOND), ...soleil(50, 50, 22), zone('perle', nuage(330, 60, .8)), zone('lavande', poly(0, 260, 80, 130, 150, 220, 230, 110, 330, 230, 400, 160, 400, 280, 0, 280)), zone('perle', poly(230, 110, 206, 144, 222, 138, 232, 150, 244, 138, 258, 143)), zone('perle', poly(80, 130, 58, 166, 74, 160, 84, 170, 104, 158)),
    zone('pomme', colline(270)), ...sapin(370, 270, 70), ...sapin(338, 276, 54),
    zone('gris', ovale(104, 112, 20, 16)), zone('gris', ovale(132, 84, 25, 20)), zone('gris', ovale(172, 58, 30, 22)),
    zone('miel', rect(0, 340, 400, 18)), ...serie(10, i => zone('brun', rect(6 + i * 40, 344, 22, 22, 3))),
    zone('rouge', poly(82, 190, 82, 150, 72, 134, 116, 134, 106, 150, 106, 190)),
    zone('bleu', rect(52, 188, 120, 84, 14)), zone('azur', rect(76, 188, 14, 84)), zone('azur', rect(130, 188, 14, 84)), zone('jaune', ovale(118, 186, 13, 16)),
    zone('rouge', rect(162, 150, 80, 128, 5)), zone('jaune', rect(152, 136, 100, 18, 6)), zone('ciel', rect(178, 168, 48, 44, 5)),
    zone('citron', ovale(52, 214, 13)), zone('orange', poly(50, 272, 170, 272, 170, 296, 20, 330)),
    zone('vert', rect(266, 196, 126, 92, 6)), zone('citron', rect(258, 182, 142, 18, 6)), ...[278, 318, 358].map(x => zone('ciel', rect(x, 212, 26, 32, 4))), zone('sapin', rect(266, 258, 126, 12)),
    zone('ardoise', rect(240, 270, 30, 12, 3)),
    ...roue(82, 312, 28, 'rouge'), ...roue(144, 312, 28, 'rouge'), ...roue(206, 306, 34, 'rouge'), ...roue(296, 316, 24, 'rouge'), ...roue(360, 316, 24, 'rouge'),
    ...fleur('bonbon', 'jaune', 60, 384, 9), ...fleur('violet', 'citron', 330, 384, 9)
  ], {traits: 'M82 312H206'}),

  dessin('avion', 'Avion', [
    zone('ciel', FOND), ...soleil(340, 58, 26), zone('perle', nuage(80, 70)), zone('perle', nuage(230, 100, .6)), zone('perle', nuage(60, 330, .9)), zone('perle', nuage(350, 320, .8)),
    zone('pomme', colline(370)), ...serie(7, i => zone(cycle(['vert', 'jaune', 'miel'], i), poly(i * 58, 400, i * 58 + 20, 372, i * 58 + 72, 370, i * 58 + 58, 400))),
    zone('rouge', 'M300 172L350 96L384 96L372 178Z'), zone('orange', 'M212 172L262 120L290 120L262 172Z'),
    zone('creme', FUSELAGE), zone('rouge', rect(20, 226, 380, 34), FUSELAGE), zone('orange', rect(20, 214, 380, 12), FUSELAGE),
    zone('azur', 'M52 194Q68 180 96 176L96 200L52 202Z'),
    ...serie(8, i => zone('azur', rect(116 + i * 25, 184, 16, 20, 7))),
    zone('orange', 'M170 222L250 222L320 320L282 320Z'), zone('jaune', poly(262, 296, 303, 296, 320, 320, 282, 320)), zone('rouge', 'M326 196L378 196L396 226L364 226Z'),
    zone('ardoise', rect(178, 262, 52, 26, 11)), zone('perle', ovale(182, 275, 8, 13))
  ], {traits: 'M74 180V201M150 340Q160 330 170 340Q180 330 190 340'}),

  dessin('montgolfiere', 'Montgolfière', [
    zone('ciel', FOND), ...soleil(48, 48, 20), zone('perle', nuage(350, 90, .7)), zone('perle', nuage(46, 210, .7)), zone('perle', nuage(350, 240, .6)),
    zone('lavande', poly(0, 330, 70, 260, 130, 320, 220, 250, 310, 330, 360, 280, 400, 320, 400, 400, 0, 400)), zone('pomme', colline(345)),
    zone('rouge', TOILE_BALLON),
    ...[['orange', 'M200 20C90 60 100 200 172 262L186 262C140 190 140 60 200 20Z'], ['jaune', 'M200 20C140 60 140 190 186 262L194 262C178 190 176 70 200 20Z'], ['vert', 'M200 20C176 70 178 190 194 262L206 262C222 190 224 70 200 20Z'], ['azur', 'M200 20C224 70 222 190 206 262L214 262C260 190 260 60 200 20Z'], ['violet', 'M200 20C260 60 260 190 214 262L228 262C300 200 310 60 200 20Z']].map(([c, t]) => zone(c, t, TOILE_BALLON)),
    ...serie(7, i => zone('citron', etoile(113 + i * 29, 118 + 14 * Math.sin(i / 6 * Math.PI), 11))),
    zone('brun', rect(172, 256, 56, 10, 4)), zone('caramel', rect(172, 292, 56, 44, 7)), zone('miel', rect(172, 304, 56, 9)), zone('miel', rect(172, 321, 56, 8)), zone('brun', rect(168, 288, 64, 9, 4)),
    ...[[70, 120, .32, 'bonbon'], [330, 170, .26, 'turquoise']].flatMap(([x, y, s, c]) => [zone(c, `M${x} ${y - 90 * s}C${x - 100 * s} ${y - 90 * s} ${x - 90 * s} ${y + 40 * s} ${x - 24 * s} ${y + 90 * s}L${x + 24 * s} ${y + 90 * s}C${x + 90 * s} ${y + 40 * s} ${x + 100 * s} ${y - 90 * s} ${x} ${y - 90 * s}Z`), zone('jaune', ovale(x, y - 6 * s, 20 * s, 88 * s)), zone('caramel', rect(x - 22 * s, y + 112 * s, 44 * s, 34 * s))]),
    zone('creme', rect(50, 350, 44, 32)), zone('rouge', poly(42, 352, 72, 326, 102, 352)), zone('brun', rect(66, 360, 13, 22)), ...arbre(130, 384, 50), ...arbre(280, 386, 54, 'sapin'), ...sapin(330, 384, 60), ...sapin(368, 388, 48)
  ], {traits: 'M178 266V290M222 266V290M200 266V290'}),

  dessin('tracteur', 'Tracteur', [
    zone('ciel', FOND), ...soleil(56, 56, 24), zone('perle', nuage(230, 64, .8)),
    zone('rouge', rect(290, 150, 100, 110)), zone('brique', poly(280, 156, 310, 112, 370, 112, 400, 156)), zone('creme', rect(318, 200, 44, 60)), zone('creme', ovale(340, 138, 13)),
    zone('pomme', colline(250)), ...serie(6, i => zone(cycle(['miel', 'caramel'], i), poly(i * 80 - 60, 400, 80 + i * 44, 310, 124 + i * 44, 310, i * 80 + 20, 400))),
    zone('ardoise', rect(118, 126, 12, 66, 4)), 
    zone('vert', 'M60 200L190 188L190 270L60 270Z'), zone('sapin', rect(72, 212, 60, 40, 4)), ...serie(4, i => zone('citron', rect(78, 217 + i * 9, 48, 5))),
    zone('vert', 'M184 110L290 110L300 270L184 270Z'), zone('ciel', 'M198 124L276 124L282 190L198 190Z'), zone('sapin', rect(172, 96, 130, 18, 6)), zone('jaune', ovale(64, 222, 10, 13)),
    zone('jaune', 'M206 240Q220 178 280 190Q320 200 326 236Z'),
    zone('ardoise', ovale(268, 278, 66)), ...tour(12, a => zone('gris', petale(268, 278, 48, 66, 9, a))), zone('jaune', ovale(268, 278, 40)), ...tour(5, a => zone('orange', ovale(polaire(268, 278, 24, a).x, polaire(268, 278, 24, a).y, 8))), zone('rouge', ovale(268, 278, 11)),
    ...roue(100, 304, 38), zone('miel', ovale(368, 330, 30, 26)), zone('citron', ovale(368, 330, 16, 14)), 
    ...fleur('bonbon', 'citron', 28, 290, 9)
  ], {traits: 'M224 190L210 160M202 160H220'}),

  dessin('voilier', 'Voilier', [
    zone('abricot', FOND), zone('jaune', ovale(320, 120, 44)), zone('corail', nuage(80, 70, .8)), zone('corail', nuage(330, 60, .6)), zone('lavande', poly(0, 250, 60, 200, 120, 240, 160, 215, 210, 250)), zone('azur', vagues(248)),
    zone('citron', ovale(320, 268, 34, 6)), zone('citron', ovale(320, 286, 22, 5)),
    zone('brun', rect(194, 40, 9, 250)),
    zone('creme', 'M208 52Q300 140 306 262L208 262Z'), ...serie(4, i => zone(cycle(['rouge', 'bleu'], i), rect(200, 88 + i * 46, 130, 20), 'M208 52Q300 140 306 262L208 262Z')),
    zone('turquoise', 'M188 72Q150 170 96 254L188 254Z'), zone('citron', etoile(162, 210, 17), 'M188 72Q150 170 96 254L188 254Z'), zone('menthe', rect(80, 232, 120, 12), 'M188 72Q150 170 96 254L188 254Z'),
    zone('rouge', poly(203, 40, 240, 28, 203, 18)),
    zone('caramel', 'M66 276L342 276Q326 334 282 340L120 340Q82 330 66 276Z'), zone('miel', 'M66 276L342 276L338 290L72 290Z'), zone('brun', rect(82, 306, 246, 9)),
    ...[130, 176, 222, 268].map(x => zone('ciel', ovale(x, 299, 8))),
    zone('creme', rect(232, 256, 56, 20, 5)),
    zone('turquoise', vagues(330)), zone('azur', vagues(358)), ...petitPoisson(80, 374, 17, 'orange', 'creme'), ...petitPoisson(320, 378, 16, 'bonbon', 'citron', -1),
    zone('nuit', 'M20 330Q40 290 74 306Q58 312 60 336Z')
  ], {traits: 'M110 130Q118 120 126 130Q134 120 142 130M60 160Q68 150 76 160Q84 150 92 160'}),

  dessin('helicoptere', 'Hélicoptère', [
    zone('ciel', FOND), zone('perle', nuage(70, 60, .8)), zone('perle', nuage(330, 250, .7)), zone('marine', poly(0, 330, 60, 230, 120, 310, 190, 240, 270, 330, 340, 260, 400, 320, 400, 400, 0, 400)), zone('perle', poly(60, 230, 42, 260, 56, 254, 64, 264, 80, 256)), zone('perle', poly(190, 240, 170, 266, 186, 260, 196, 270, 216, 264)),
    zone('vert', colline(350)), ...sapin(40, 384, 70), ...sapin(350, 386, 80), ...sapin(304, 392, 56),
    zone('orange', 'M224 168L364 150L364 170L236 214Z'), zone('rouge', 'M346 154L364 100L386 100L376 172Z'), ...tour(4, a => zone('gris', petale(370, 130, 0, 30, 6, a)), 45), zone('ardoise', ovale(370, 130, 6)),
    zone('ardoise', rect(158, 98, 12, 34)), zone('gris', 'M164 92L20 84L20 96L164 104Z'), zone('gris', 'M164 92L310 84L310 96L164 104Z'), zone('jaune', ovale(164, 97, 13, 9)),
    zone('orange', 'M52 206C52 150 100 124 164 124C220 124 256 160 256 206C256 246 210 262 150 262C90 262 52 250 52 206Z'),
    zone('azur', 'M64 200C66 162 98 142 140 140L140 206Z'), zone('jaune', rect(56, 218, 196, 14)),
    zone('creme', rect(152, 142, 54, 100, 7)), zone('azur', rect(160, 152, 38, 38, 5)), zone('rouge', rect(174, 198, 10, 30)), zone('rouge', rect(164, 208, 30, 10)), 
    zone('ardoise', rect(60, 288, 190, 11, 5)), zone('ardoise', rect(102, 258, 9, 32)), zone('ardoise', rect(200, 256, 9, 34)),
    zone('citron', ovale(74, 244, 10))
  ], {traits: 'M196 186V196M230 40Q238 30 246 40Q254 30 262 40'}),

  dessin('pelleteuse', 'Pelleteuse', [
    zone('citron', FOND), ...immeuble(20, 70, 90, 280, 'lavande', 'azur'), zone('gris', rect(290, 40, 10, 240)), zone('gris', rect(240, 60, 150, 10)), zone('rouge', rect(330, 110, 40, 26)), zone('perle', nuage(200, 50, .6)),
    zone('miel', colline(275, 20)), zone('caramel', 'M0 340Q50 260 110 330L120 400L0 400Z'), zone('brun', colline(360, 16)),
    zone('orange', 'M232 208L150 100L130 108L132 130L214 236Z'), zone('jaune', 'M150 100L130 92L70 190L92 204Z'), zone('gris', 'M196 172L118 128L122 120L200 162Z'),
    zone('ardoise', 'M96 188L54 188Q40 226 62 250L108 230Z'), ...[58, 72, 86].map(x => zone('gris', poly(x, 246, x + 14, 240, x + 10, 260))),
    zone('orange', 'M206 212L372 212Q384 240 372 270L206 270Z'), zone('jaune', 'M206 140L286 140L292 230L206 230Z'), zone('ciel', 'M218 152L274 152L278 206L218 206Z'), 
    ...serie(4, i => zone('brun', rect(312, 222 + i * 11, 46, 6))), zone('ardoise', rect(330, 178, 12, 36, 4)),
    zone('ardoise', rect(190, 276, 190, 60, 30)), zone('gris', rect(204, 288, 162, 36, 18)), ...serie(4, i => [zone('jaune', ovale(224 + i * 40, 306, 15)), zone('rouge', ovale(224 + i * 40, 306, 6))]),
    ...[130, 160].flatMap(x => [zone('orange', poly(x - 16, 362, x, 312, x + 16, 362)), zone('creme', poly(x - 9, 340, x - 5, 326, x + 5, 326, x + 9, 340)), zone('brique', rect(x - 20, 360, 40, 8, 3))]),
    zone('ardoise', ovale(40, 370, 20, 14)), zone('gris', ovale(76, 384, 18, 11))
  ], {traits: 'M350 70V110'}),

  dessin('bus', 'Bus à étage', [
    zone('lavande', FOND), zone('perle', nuage(70, 50, .8)), zone('perle', nuage(330, 46, .7)), ...immeuble(8, 90, 60, 300, 'abricot', 'azur'), ...immeuble(340, 80, 56, 300, 'menthe', 'azur'), zone('miel', rect(74, 40, 42, 250)), zone('caramel', poly(70, 42, 95, 0, 120, 42)), zone('creme', ovale(95, 70, 16)),
    ...route(306),
    zone('rouge', rect(66, 96, 276, 204, 18)), zone('creme', rect(66, 188, 276, 22)), 
    ...serie(5, i => zone('ciel', rect(80 + i * 51, 116, 42, 54, 6))), ...serie(3, i => zone('ciel', rect(130 + i * 51, 222, 42, 40, 6))),
    zone('ciel', rect(80, 220, 40, 72, 5)), zone('ciel', rect(286, 220, 46, 40, 6)),
    ...serie(9, i => zone(cycle(['jaune', 'azur', 'pomme'], i), rect(80 + i * 28, 193, 20, 12, 3))),
    ...[[104, 'abricot'], [155, 'caramel'], [206, 'sable'], [257, 'brun'], [308, 'abricot']].flatMap(([x, c], i) => [zone(c, ovale(x - 3, 152, 13, 15), rect(x - 24, 116, 42, 54, 6)), zone(cycle(['brun', 'jaune', 'orange'], i), `M${x - 17} 150Q${x - 18} 130 ${x - 3} 132Q${x + 12} 130 ${x + 11} 150Q${x - 3} 138 ${x - 17} 150Z`)]),
    zone('citron', ovale(330, 280, 9)), zone('orange', rect(66, 270, 12, 18, 4)),
    ...roue(152, 302, 28), ...roue(284, 302, 28)
  ], {traits: 'M100 220V292M92 256H96'})
]);
