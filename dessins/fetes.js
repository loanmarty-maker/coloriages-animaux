const BOULE = ovale(200, 170, 142);
const OEUF = 'M200 40C290 40 332 180 332 250C332 330 272 384 200 384C128 384 68 330 68 250C68 180 110 40 200 40Z';

/** Flocon à six branches, simplifié quand il est petit. */
const flocon = (x, y, r) => r < 20 ? [zone('perle', etoile(x, y, r, 6, .5))] : tour(6, a => zone('perle', petale(x, y, 0, r, r * .4, a)));

/** Cadeau enrubanné. */
const cadeau = (x, y, l, h, papier, ruban) => [zone(papier, rect(x, y, l, h)), zone(ruban, rect(x + l / 2 - l * .08, y, l * .16, h)), zone(ruban, ovale(x + l * .33, y - l * .1, l * .17, l * .1, 25)), zone(ruban, ovale(x + l * .67, y - l * .1, l * .17, l * .1, -25)), zone(papier, rect(x - 4, y, l + 8, h * .2, 3)), zone(ruban, rect(x + l / 2 - l * .08, y, l * .16, h * .2))];

/** Rosace de feu d'artifice. */
const explosion = (x, y, r, c1, c2) => [...tour(12, (a, i) => zone(i % 2 ? c1 : c2, petale(x, y, r * .2, i % 2 ? r : r * .8, r * .13, a))), ...tour(6, a => { const p = polaire(x, y, r * 1.08, a); return zone(c2, ovale(p.x, p.y, r * .08 + 3)); }), zone('citron', ovale(x, y, r * .2))];

ajouterCategorie('fetes', 'Fêtes', 'sapin-noel', [
  dessin('sapin-noel', 'Sapin de Noël', [
    zone('corail', FOND), ...serie(4, i => zone('abricot', rect(i * 100 + 30, 0, 40, 330))), zone('caramel', rect(0, 326, 400, 74)), zone('rouge', ovale(200, 366, 150, 24)), zone('creme', ovale(200, 364, 124, 16)),
    zone('brun', rect(182, 316, 36, 46)), ...[[92, 330, 200], [76, 270, 140], [58, 206, 90], [40, 146, 50]].map(([l, y, h], i) => zone(cycle(['sapin', 'vert'], i), `M200 ${h}L${200 + l * 1.25} ${y}Q${200 + l * .9} ${y + 14} ${200 + l * .6} ${y}Q${200 + l * .3} ${y + 14} 200 ${y}Q${200 - l * .3} ${y + 14} ${200 - l * .6} ${y}Q${200 - l * .9} ${y + 14} ${200 - l * 1.25} ${y}Z`)),
    ...[[200, 104], [178, 134], [222, 138], [160, 184], [200, 176], [240, 188], [134, 246], [176, 240], [220, 244], [262, 250], [112, 308], [156, 304], [202, 300], [246, 306], [290, 310]].map(([x, y], i) => zone(cycle(['rouge', 'jaune', 'azur', 'bonbon', 'orange'], i), ovale(x, y, 11))),
    zone('jaune', etoile(200, 44, 28)), zone('citron', etoile(200, 44, 13)),
    ...cadeau(44, 322, 62, 54, 'violet', 'jaune'), ...cadeau(292, 326, 66, 50, 'azur', 'rouge'), ...cadeau(118, 350, 46, 36, 'pomme', 'bonbon'), ...cadeau(236, 352, 44, 34, 'jaune', 'violet'),
    ...flocon(50, 60, 24), ...flocon(350, 60, 24), ...flocon(40, 190, 18), ...flocon(364, 190, 18)
  ]),

  dessin('bonhomme-neige', 'Bonhomme de neige', [
    zone('azur', FOND), ...flocon(50, 50, 24), ...flocon(140, 40, 15), ...flocon(350, 60, 25), ...flocon(290, 130, 15), ...flocon(40, 160, 16), zone('ciel', colline(270, 50)), ...sapin(50, 320, 130), ...sapin(350, 316, 140), ...sapin(100, 318, 80, 'vert'), zone('perle', colline(330)),
    zone('caramel', poly(262, 214, 336, 164, 340, 170, 266, 224)), zone('caramel', poly(138, 214, 64, 164, 60, 170, 134, 224)), ...miroir('bonbon', 'M66 176L46 172Q30 160 44 148L50 158Q54 136 68 144L74 166Z'),
    zone('perle', ovale(200, 318, 86, 72)), zone('creme', ovale(200, 226, 66, 56)), zone('perle', ovale(200, 140, 50, 48)),
    zone('rouge', 'M150 172Q200 200 250 172L254 190Q200 220 146 190Z'), zone('rouge', 'M222 190L246 186L262 258L236 264Z'), ...[204, 226, 246].map(y => zone('citron', poly(216, y, 262, y - 6, 262, y + 4, 216, y + 10), 'M222 190L246 186L262 258L236 264Z')), ...[160, 184, 208, 232].map(x => zone('citron', poly(x, 160, x + 8, 160, x + 12, 220, x + 4, 220), 'M150 172Q200 200 250 172L254 190Q200 220 146 190Z')),
    ...[226, 252, 296, 324].map((y, i) => zone(cycle(['ardoise', 'bleu'], i), ovale(194, y, 9))), zone('orange', 'M198 140L250 154L198 154Z'), ...paire('rose', 170, 156, 8, 6),
    zone('ardoise', rect(160, 34, 80, 66, 5)), zone('rouge', rect(160, 78, 80, 16)), zone('ardoise', rect(140, 94, 120, 13, 6)), ...[-30, 0, 30].map(a => zone('vert', petale(226, 84, 0, 26, 8, a - 60))), zone('rouge', ovale(226, 84, 6)),
    zone('caramel', rect(330, 230, 6, 140)), ...serie(5, i => zone('miel', poly(318 + i * 6, 236, 324 + i * 6, 236, 327 + i * 8, 190, 315 + i * 6, 190))), zone('rouge', rect(316, 228, 34, 11, 3)),
    zone('corail', ovale(74, 356, 17, 15)), zone('brun', ovale(74, 344, 15, 9)), zone('caramel', rect(62, 368, 24, 6, 2))
  ], {yeux: [[182, 128, 6], [218, 128, 6]], traits: 'M176 162Q200 182 224 162M80 350L90 354'}),

  dessin('pere-noel', 'Père Noël', [
    zone('nuit', FOND), ...etoiles([46, 50, 13], [350, 44, 14], [320, 120, 9], [60, 130, 10]), ...flocon(110, 60, 14), ...flocon(366, 190, 14), ...flocon(34, 210, 14), zone('perle', colline(340)),
    zone('caramel', 'M290 180C370 180 390 300 370 370L262 370C240 300 250 200 290 180Z'), zone('miel', rect(268, 176, 56, 14, 5)), zone('bonbon', rect(270, 142, 26, 36)), zone('jaune', rect(280, 142, 7, 36)), zone('pomme', ovale(312, 158, 14)), zone('orange', etoile(330, 280, 24)),
    zone('rouge', 'M130 210C90 250 82 330 92 374L292 374C300 330 292 250 256 210Z'), zone('perle', rect(174, 226, 34, 148)), ...[262, 290].map(y => zone('jaune', ovale(191, y, 7))), zone('ardoise', rect(90, 308, 204, 22)), zone('jaune', rect(170, 302, 44, 34, 6)), zone('perle', rect(84, 358, 216, 20, 9)),
    zone('rouge', 'M120 226C80 240 60 280 62 310L96 316C100 290 116 276 134 268Z'), zone('perle', rect(56, 304, 46, 15, 7)), zone('vert', ovale(80, 328, 18, 14)), zone('rouge', 'M264 226C300 226 312 210 310 188L280 184C276 200 262 206 246 212Z'), zone('perle', rect(274, 176, 44, 14, 6)), zone('vert', ovale(296, 164, 17, 15)),
    zone('abricot', ovale(192, 148, 56, 50)), zone('perle', 'M130 140C110 200 140 276 192 280C244 276 274 200 254 140C246 170 226 176 192 174C158 176 138 170 130 140Z'), zone('gris', 'M160 204Q170 250 190 262Q180 230 180 204Z'), zone('gris', 'M224 204Q214 250 196 262Q204 230 204 204Z'),
    zone('perle', 'M190 176Q168 162 142 184Q164 202 190 190Z'), zone('perle', 'M194 176Q216 162 242 184Q220 202 194 190Z'), zone('corail', ovale(192, 164, 12, 10)), zone('rose', ovale(154, 158, 11, 8)), zone('rose', ovale(230, 158, 11, 8)),
    zone('rouge', 'M134 116C140 40 220 20 290 80Q296 96 280 98Q260 80 250 116Z'), zone('perle', ovale(288, 106, 17)), zone('perle', rect(124, 106, 136, 24, 12)), 
    ...sapin(30, 374, 80), zone('ardoise', ovale(140, 384, 34, 13)), zone('ardoise', ovale(240, 384, 34, 13))
  ], {yeux: [[172, 146, 6], [212, 146, 6]], traits: 'M182 196Q192 204 202 196'}),

  dessin('boule-neige', 'Boule à neige', [
    zone('lavande', FOND), ...serie(5, i => serie(5, j => zone('rose', etoile(40 + i * 80, 30 + j * 80, 11, 6, .5)))),
    zone('ciel', BOULE), zone('citron', ovale(270, 90, 18), BOULE), zone('nuit', poly(50, 230, 110, 130, 160, 200, 230, 110, 350, 230), BOULE), zone('perle', 'M40 236Q130 200 200 230Q290 200 360 236L360 330L40 330Z', BOULE),
    ...sapin(100, 252, 80), ...sapin(306, 250, 76), ...sapin(136, 262, 54, 'vert'),
    zone('corail', rect(172, 186, 78, 66)), zone('perle', poly(158, 190, 211, 134, 264, 190, 246, 194, 211, 158, 176, 194)), zone('brique', poly(176, 194, 211, 158, 246, 194)), zone('brun', rect(202, 216, 20, 36)), zone('citron', rect(180, 204, 16, 18)), zone('citron', rect(228, 204, 16, 18)), zone('ardoise', rect(232, 134, 13, 30)),
    zone('perle', ovale(150, 280, 17)), zone('perle', ovale(150, 256, 12)), zone('rouge', rect(139, 262, 22, 7, 3)), zone('ardoise', rect(142, 232, 16, 14)), zone('azur', 'M190 268Q240 256 280 272Q250 294 200 286Z', BOULE),
    ...[[90, 120], [130, 80], [170, 60], [220, 70], [180, 104], [300, 130], [120, 160], [260, 130], [280, 180], [80, 170], [226, 40]].map(([x, y]) => zone('perle', ovale(x, y, 6.5))),
    zone('rouge', 'M96 296L304 296L330 352L70 352Z'), zone('jaune', rect(88, 288, 224, 14, 6)), ...serie(6, i => zone(cycle(['vert', 'jaune'], i), etoile(105 + i * 38, 326, 14))), zone('brique', rect(58, 350, 284, 26, 9)), zone('jaune', rect(58, 358, 284, 8))
  ], {yeux: [[146, 254, 2], [154, 254, 2]], traits: 'M84 110Q104 70 140 52'}),

  dessin('citrouille', 'Citrouille d’Halloween', [
    zone('violet', FOND), zone('citron', ovale(320, 80, 46)), zone('jaune', ovale(306, 68, 9)), zone('jaune', ovale(334, 92, 12)), ...etoiles([50, 40, 11], [130, 30, 9], [30, 120, 9]),
    zone('prune', colline(320)), zone('ardoise', 'M14 340L22 170L0 120L10 116L28 146L40 90L50 94L42 160L74 120L82 126L46 190L52 340Z'),
    ...[[110, 96, 1], [220, 62, .8], [350, 170, .8]].map(([x, y, t]) => zone('ardoise', `M${x} ${y - 6 * t}L${x + 6 * t} ${y - 14 * t}L${x + 10 * t} ${y - 4 * t}Q${x + 26 * t} ${y - 22 * t} ${x + 48 * t} ${y - 8 * t}Q${x + 34 * t} ${y - 4 * t} ${x + 30 * t} ${y + 10 * t}Q${x + 16 * t} ${y + 2 * t} ${x} ${y + 18 * t}Q${x - 16 * t} ${y + 2 * t} ${x - 30 * t} ${y + 10 * t}Q${x - 34 * t} ${y - 4 * t} ${x - 48 * t} ${y - 8 * t}Q${x - 26 * t} ${y - 22 * t} ${x - 10 * t} ${y - 4 * t}L${x - 6 * t} ${y - 14 * t}Z`)),
    zone('vert', 'M186 158Q184 120 156 110L170 94Q210 108 214 158Z'), zone('pomme', petale(206, 146, 0, 70, 24, -10)),
    ...paire('miel', 104, 254, 48, 82), ...paire('orange', 134, 250, 54, 96), ...paire('corail', 168, 250, 44, 102), zone('orange', ovale(200, 250, 38, 104)),
    ...miroir('citron', 'M118 222L176 236L148 190Z'), zone('citron', poly(200, 238, 188, 262, 212, 262)), zone('citron', 'M104 276L130 288L142 276L162 296L180 282L200 300L220 282L238 296L258 276L270 288L296 276Q280 336 200 338Q120 336 104 276Z'), zone('orange', poly(160, 336, 164, 316, 184, 318, 184, 340)), zone('orange', poly(222, 340, 224, 316, 244, 316, 244, 336)),
    zone('perle', 'M330 380L330 290Q330 250 358 250Q386 250 386 290L386 380L376 370L366 382L356 370L346 382L338 370Z'), 
    zone('bonbon', ovale(44, 380, 14, 10)), zone('rose', poly(30, 380, 14, 370, 14, 390)), zone('rose', poly(58, 380, 74, 370, 74, 390)), zone('azur', ovale(110, 386, 13, 9)), zone('ciel', poly(97, 386, 82, 377, 82, 395)), zone('ciel', poly(123, 386, 138, 377, 138, 395))
  ], {yeux: [[348, 284, 5], [368, 284, 5]], traits: 'M352 300Q358 308 364 300'}),

  dessin('maison-hantee', 'Maison hantée', [
    zone('marine', FOND), zone('citron', ovale(90, 90, 52)), zone('jaune', ovale(74, 78, 10)), zone('jaune', ovale(106, 104, 13)), ...etoiles([200, 30, 10], [350, 40, 13], [30, 180, 9]), zone('nuit', nuage(330, 130, .9)), zone('nuit', nuage(60, 160, .8)), zone('sapin', colline(320, 40)),
    zone('prune', poly(150, 330, 146, 190, 260, 190, 256, 330)), zone('violet', poly(132, 196, 160, 140, 246, 140, 274, 196)), zone('prune', poly(252, 330, 248, 140, 306, 134, 304, 330)), zone('violet', poly(238, 146, 280, 50, 318, 138)), zone('prune', poly(104, 330, 108, 236, 152, 236, 152, 330)), zone('violet', poly(94, 242, 130, 186, 162, 242)),
    ...[[264, 160], [264, 210], [172, 212], [214, 212], [116, 256]].flatMap(([x, y]) => [zone('jaune', rect(x, y, 28, 34, 10)), zone('ardoise', rect(x - 4, y + 32, 36, 7, 2))]), zone('citron', ovale(203, 168, 13)), zone('citron', ovale(280, 112, 10)),
    zone('brun', 'M184 330L184 288Q204 264 224 288L224 330Z'), zone('jaune', ovale(216, 310, 4)), zone('brun', rect(264, 262, 28, 44, 3)), zone('caramel', poly(256, 276, 302, 266, 302, 274, 256, 284)), 
    zone('sable', 'M184 330L224 330Q210 360 262 400L170 400Q190 360 184 330Z'), 
    ...[[40, 340], [84, 356], [320, 344]].flatMap(([x, y]) => [zone('gris', `M${x - 15} ${y + 24}L${x - 15} ${y - 12}Q${x} ${y - 34} ${x + 15} ${y - 12}L${x + 15} ${y + 24}Z`)]),
    zone('orange', ovale(140, 378, 20, 16)), zone('corail', ovale(140, 378, 9, 16)), zone('vert', rect(137, 356, 6, 9)), zone('orange', ovale(290, 382, 22, 16)), zone('corail', ovale(290, 382, 10, 16)), zone('vert', rect(287, 358, 6, 10)),
    ...[[346, 230], [60, 262]].map(([x, y]) => zone('perle', `M${x - 24} ${y + 44}Q${x - 28} ${y - 34} ${x} ${y - 34}Q${x + 28} ${y - 34} ${x + 24} ${y + 44}L${x + 12} ${y + 32}L${x} ${y + 44}L${x - 12} ${y + 32}Z`)),
    zone('ardoise', 'M388 400L382 320L360 290L366 286L384 306L384 270L392 270L394 400Z')
  ], {yeux: [[338, 220, 4], [354, 220, 4], [52, 252, 4], [68, 252, 4]], traits: 'M278 160V194M278 210V244M186 212V246M228 212V246M130 256V290M340 234Q346 242 352 234M54 266Q60 274 66 266M34 330H46M78 346H90M314 334H326'}),

  dessin('oeuf-paques', 'Œuf de Pâques', [
    zone('ciel', FOND), zone('perle', nuage(50, 70, .7)), zone('perle', nuage(350, 80, .7)), zone('pomme', colline(330)), ...serie(10, i => zone(cycle(['vert', 'sapin'], i), petale(20 + i * 40, 400, 0, 70 - (i % 3) * 12, 14, -90 + (i % 3 - 1) * 16))),
    zone('creme', OEUF), zone('bonbon', rect(0, 0, 400, 86), OEUF), ...serie(4, i => zone('citron', ovale(158 + i * 28, 70, 8), OEUF)),
    zone('jaune', rect(0, 86, 400, 44), OEUF), ...serie(9, i => zone('orange', poly(56 + i * 32, 130, 72 + i * 32, 90, 88 + i * 32, 130), OEUF)),
    zone('azur', rect(0, 130, 400, 60), OEUF), ...serie(5, i => fleur('perle', 'jaune', 104 + i * 48, 160, 11).map(f => ({...f, masque: OEUF}))),
    zone('violet', 'M40 190Q60 176 80 190T120 190T160 190T200 190T240 190T280 190T320 190T360 190L360 226Q340 212 320 226T280 226T240 226T200 226T160 226T120 226T80 226T40 226Z', OEUF),
    ...serie(6, i => zone(cycle(['rouge', 'corail'], i), coeur(88 + i * 45, 256, 16), OEUF)), zone('menthe', rect(0, 284, 400, 40), OEUF), ...serie(7, i => zone(cycle(['turquoise', 'citron'], i), etoile(80 + i * 40, 304, 17, 4, .5), OEUF)), zone('bonbon', rect(0, 324, 400, 30), OEUF), ...serie(6, i => zone('rose', ovale(110 + i * 36, 339, 9), OEUF)),
    ...marguerite(44, 360, 24, 'bonbon', 'citron', 9), ...marguerite(356, 356, 26, 'orange', 'citron', 9)
  ]),

  dessin('lapin-paques', 'Lapin de Pâques', [
    zone('citron', FOND), ...soleil(56, 56, 22), zone('perle', nuage(340, 70, .8)), zone('pomme', colline(300)), 
    ...miroir('caramel', 'M174 120C130 90 130 20 152 10C180 10 192 70 194 116Z'), ...miroir('rose', 'M176 106C150 84 146 34 156 26C172 30 180 70 184 104Z'),
    zone('caramel', ovale(200, 290, 76, 76)), zone('creme', ovale(200, 300, 46, 50)), zone('caramel', ovale(200, 164, 70, 62)), zone('creme', ovale(200, 190, 34, 24)), ...paire('rose', 150, 184, 13, 9), zone('bonbon', 'M188 176Q200 170 212 176Q208 188 200 190Q192 188 188 176Z'), zone('perle', rect(190, 202, 9, 14, 2)), zone('perle', rect(201, 202, 9, 14, 2)),
    ...miroir('azur', 'M198 232L160 214L160 250Z'), zone('bleu', ovale(200, 232, 10)),
    zone('miel', 'M126 316L274 316Q268 378 236 384L164 384Q132 378 126 316Z'), ...[[146, 304, 'bonbon', 'citron'], [180, 298, 'azur', 'perle'], [218, 298, 'violet', 'rose'], [252, 304, 'orange', 'citron']].flatMap(([x, y, a, b]) => { const m = ovale(x, y, 19, 24); return [zone(a, m), zone(b, rect(x - 20, y - 14, 40, 8), m), zone(b, rect(x - 20, y, 40, 8), m)]; }), ...serie(3, j => serie(6 - j, i => zone(cycle(['caramel', 'sable'], i + j), rect(136 + j * 10 + i * 22, 324 + j * 19, 19, 14, 4)))), zone('brun', rect(118, 312, 164, 12, 6)),
    ...paire('caramel', 132, 290, 16, 24, 30), ...paire('caramel', 122, 376, 34, 18), ...paire('rose', 108, 376, 10),
    ...[[44, 350, 'rouge', 'jaune'], [356, 350, 'turquoise', 'citron']].flatMap(([x, y, a, b]) => { const m = ovale(x, y, 24, 31); return [zone(a, m), ...[-16, 4].map(d => zone(b, rect(x - 26, y + d, 52, 9), m)), zone(b, ovale(x, y - 24, 6), m)]; }), ...fleur('violet', 'jaune', 60, 300, 10), ...fleur('bonbon', 'jaune', 340, 290, 10), ...fleur('orange', 'creme', 20, 388, 9), ...fleur('rouge', 'jaune', 382, 392, 9)
  ], {yeux: [[176, 156, 9], [224, 156, 9]], traits: 'M200 190V200M138 170L112 164M138 178L112 180M262 170L288 164M262 178L288 180'}),

  dessin('feu-artifice', 'Feu d’artifice', [
    zone('marine', FOND), ...explosion(110, 100, 74, 'rouge', 'orange'), ...explosion(280, 86, 66, 'azur', 'menthe'), ...explosion(200, 200, 58, 'bonbon', 'jaune'), ...explosion(50, 226, 38, 'pomme', 'citron'), ...explosion(350, 210, 40, 'violet', 'rose'),
    ...[[0, 280, 50], [50, 250, 44], [94, 290, 50], [144, 264, 40], [240, 270, 46], [286, 290, 44], [330, 252, 40], [370, 280, 30]].flatMap(([x, y, l], i) => [zone(cycle(['nuit', 'ardoise', 'prune'], i), rect(x, y, l, 360 - y)), ...serie(Math.floor((350 - y) / 28), j => serie(Math.floor(l / 20), k => (i + j + k) % 3 ? [zone('citron', rect(x + 6 + k * 18, y + 10 + j * 26, 10, 14))] : []))]),
    zone('gris', poly(196, 360, 208, 236, 216, 236, 228, 360)), zone('rouge', ovale(212, 262, 14, 9)), zone('azur', vagues(346)), ...[[110, 366, 34], [280, 372, 40], [200, 386, 30], [50, 388, 26]].map(([x, y, l], i) => zone(cycle(['jaune', 'bonbon', 'orange'], i), ovale(x, y, l, 5))), zone('rouge', 'M320 366L384 366L374 386L330 386Z'), zone('creme', poly(350, 330, 350, 362, 374, 362))
  ]),

  dessin('cadeaux', 'Pile de cadeaux', [
    zone('rose', FOND), ...serie(5, i => serie(5, j => zone('creme', ovale(40 + i * 80, 30 + j * 72, 9)))), zone('violet', rect(0, 340, 400, 60)), zone('lavande', rect(0, 340, 400, 12)),
    ...cadeau(40, 246, 170, 118, 'turquoise', 'jaune'), ...serie(6, i => zone('menthe', ovale(62 + (i % 3) * 22, 290 + Math.floor(i / 3) * 40, 9))), ...serie(4, i => zone('menthe', ovale(156 + (i % 2) * 28, 290 + Math.floor(i / 2) * 40, 9))),
    ...cadeau(222, 262, 140, 102, 'rouge', 'citron'), ...[[244, 310], [330, 306], [250, 344], [336, 342]].map(([x, y]) => zone('corail', etoile(x, y, 13))),
    ...cadeau(80, 150, 116, 78, 'orange', 'bleu'), ...[[104, 188], [168, 190], [106, 212], [172, 212]].map(([x, y]) => zone('abricot', coeur(x, y, 9))),
    ...cadeau(226, 172, 96, 66, 'pomme', 'bonbon'), ...cadeau(106, 80, 64, 52, 'azur', 'rouge'), ...cadeau(244, 104, 58, 48, 'jaune', 'violet'),
    ...[[40, 80, 'rouge'], [360, 90, 'azur'], [340, 40, 'jaune'], [200, 40, 'bonbon']].map(([x, y, c]) => zone(c, ovale(x, y, 24, 29))),
    zone('caramel', ovale(50, 344, 24, 26)), ...[[34, 302], [66, 302]].map(([x, y]) => zone('caramel', ovale(x, y, 9))), zone('caramel', ovale(50, 316, 22, 20)), zone('creme', ovale(50, 324, 10, 8)), zone('creme', ovale(50, 348, 13, 15)), zone('caramel', ovale(36, 370, 13, 9)), zone('caramel', ovale(66, 370, 13, 9))
  ], {yeux: [[42, 312, 3], [58, 312, 3]], traits: 'M50 322V326M40 109Q46 150 38 190M360 119Q354 170 364 230M340 69Q350 110 356 140M200 69Q194 90 202 110'})
]);
