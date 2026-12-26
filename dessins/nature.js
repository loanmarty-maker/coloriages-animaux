const POT = 'M130 300L270 300L254 384L146 384Z';
const CACTUS = rect(164, 110, 72, 200, 36);
const VASE = 'M160 268Q140 300 146 340Q152 384 200 384Q248 384 254 340Q260 300 240 268Z';
const CHAPEAU_CHAMPIGNON = 'M70 200C70 70 330 70 330 200Q200 236 70 200Z';
const MOULIN = 'M154 340L172 170L228 170L246 340Z';

/** Fleur à pétales pointus, ou ronds quand elle est petite. */
const marguerite = (x, y, r, petales, centre, n = 10) => r < 22 ? fleur(petales, centre, x, y, r * .62) : [...tour(n, a => zone(petales, petale(x, y, r * .25, r, r * .32, a))), zone(centre, ovale(x, y, r * .32))];

/** Coccinelle vue de dessus. */
const coccinelle = (x, y, r) => [zone('ardoise', ovale(x, y - r * .8, r * .55)), zone('rouge', ovale(x, y, r)), ...[[-.45, -.3], [.45, -.3], [-.45, .35], [.45, .35]].map(([a, b]) => zone('ardoise', ovale(x + a * r, y + b * r, r * .2)))];

ajouterCategorie('nature', 'Nature', 'tournesol', [
  dessin('tournesol', 'Tournesol', [
    zone('ciel', FOND), zone('perle', nuage(60, 60, .7)), zone('perle', nuage(345, 80, .6)), zone('pomme', colline(330)),
    zone('vert', 'M192 230Q184 320 194 400L212 400Q202 320 210 230Z'), zone('sapin', petale(196, 344, 0, 120, 40, 205)), zone('sapin', petale(204, 330, 0, 120, 40, -25)),
    ...tour(16, a => zone('orange', petale(200, 160, 40, 142, 30, a)), 11.25), ...tour(16, a => zone('jaune', petale(200, 160, 40, 126, 27, a))),
    zone('brun', ovale(200, 160, 62)), ...tour(16, (a, i) => { const p = polaire(200, 160, 50, a); return zone(cycle(['caramel', 'miel'], i), ovale(p.x, p.y, 8.5)); }), ...tour(10, (a, i) => { const p = polaire(200, 160, 30, a); return zone(cycle(['miel', 'sable'], i), ovale(p.x, p.y, 8)); }), zone('caramel', ovale(200, 160, 16)),
    ...coccinelle(290, 300, 15), ...marguerite(60, 350, 30, 'creme', 'jaune'), ...marguerite(340, 366, 28, 'bonbon', 'citron'), ...marguerite(130, 380, 18, 'creme', 'jaune', 8)
  ]),

  dessin('bouquet', 'Bouquet', [
    zone('lavande', FOND), zone('creme', rect(0, 336, 400, 64)), ...serie(10, i => zone(cycle(['bonbon', 'creme'], i), rect(i * 40, 352, 40, 16))),
    ...[-62, -40, -18, 18, 40, 62].map((a, i) => zone(cycle(['vert', 'sapin'], i), petale(200, 280, 10, 210, 38, a - 90))),
    ...[[118, 190, 48, 'corail', 'jaune', 12], [282, 190, 48, 'azur', 'citron', 12], [200, 74, 46, 'violet', 'jaune', 10], [130, 108, 38, 'jaune', 'orange', 8], [270, 108, 38, 'rose', 'rouge', 8], [70, 130, 28, 'creme', 'jaune', 8], [330, 130, 28, 'creme', 'jaune', 8]].flatMap(f => marguerite(...f)),
    ...tour(9, a => zone('rouge', petale(200, 170, 16, 62, 24, a))), ...tour(7, a => zone('corail', petale(200, 170, 8, 42, 18, a))), zone('jaune', ovale(200, 170, 13)),
    zone('turquoise', VASE), zone('citron', rect(100, 300, 200, 12), VASE), ...serie(6, i => zone(cycle(['bleu', 'menthe'], i), etoile(156 + i * 18, 330, 13, 4, .5), VASE)), zone('citron', rect(100, 350, 200, 12), VASE), zone('turquoise', rect(152, 258, 96, 14, 5)),
    ...coccinelle(80, 376, 11)
  ]),

  dessin('cactus', 'Cactus', [
    zone('abricot', FOND), ...soleil(330, 80, 30), zone('corail', 'M0 260L40 180L100 180L120 240L180 220L230 260L290 200L350 200L400 250L400 320L0 320Z'), zone('sable', colline(290)),
    zone('vert', 'M170 230L110 230Q88 230 88 208L88 170Q88 152 106 152Q122 152 122 170L122 196L170 196Z'), zone('vert', 'M230 200L278 200L278 150Q278 132 296 132Q312 132 312 150L312 214Q312 234 290 234L230 234Z'),
    zone('vert', CACTUS), ...[178, 200, 222].map(x => zone('pomme', rect(x - 4, 100, 8, 220), CACTUS)), zone('pomme', rect(102, 164, 7, 48, 3)), zone('pomme', rect(292, 146, 7, 70, 3)),
    ...marguerite(200, 104, 28, 'bonbon', 'jaune', 9), ...marguerite(105, 146, 18, 'rouge', 'citron', 7), ...marguerite(296, 126, 19, 'violet', 'citron', 7),
    zone('brique', POT), zone('corail', rect(118, 284, 164, 24, 6)), ...serie(6, i => zone(cycle(['jaune', 'turquoise'], i), poly(134 + i * 22, 322, 156 + i * 22, 322, 145 + i * 22, 344), POT)), zone('orange', rect(100, 352, 200, 12), POT),
    zone('vert', ovale(52, 336, 26, 32)), zone('pomme', ovale(52, 336, 10, 32)), zone('rose', ovale(52, 302, 9)), zone('vert', ovale(344, 344, 22, 38)), zone('pomme', ovale(344, 344, 8, 38)), zone('rose', ovale(344, 304, 9)),
    zone('caramel', 'M290 384Q300 362 330 368Q372 366 390 384Z')
  ]),

  dessin('arbre-automne', 'Arbre d’automne', [
    zone('creme', FOND), zone('perle', nuage(50, 60, .6)), zone('miel', colline(320)), 
    zone('brun', 'M176 360Q188 300 182 240L120 180L132 170L186 210L188 140L206 140L210 200L268 150L280 162L220 234Q214 300 230 360Z'),
    ...[[100, 170], [140, 120], [196, 90], [252, 118], [300, 168], [130, 210], [270, 212], [170, 160], [232, 166]].flatMap(([x, y], k) => tour(5, (a, i) => { const p = polaire(x, y, 22, a); return zone(cycle(['orange', 'rouge', 'jaune', 'corail'], i + k), petale(p.x, p.y, -18, 24, 15, a)); }, k * 20)),
    ...[[60, 260, 30], [340, 270, 140], [90, 360, 10], [140, 384, 200], [290, 372, 20], [250, 390, 160], [350, 350, 80]].map(([x, y, a], i) => zone(cycle(['rouge', 'jaune', 'orange'], i), petale(x, y, 0, 36, 13, a))),
    zone('caramel', ovale(64, 330, 24, 18)), zone('caramel', ovale(48, 306, 14)), zone('corail', 'M84 334C120 330 116 280 92 282Q104 300 82 318Z'), zone('creme', ovale(62, 334, 11)),
    ...[[330, 392], [352, 388]].flatMap(([x, y]) => [zone('miel', ovale(x, y - 8, 10, 12)), zone('brun', ovale(x, y - 17, 11, 6))])
  ], {yeux: [[44, 303, 3]]}),

  dessin('champignons', 'Champignons', [
    zone('menthe', FOND), ...[20, 90, 320, 384].map((x, i) => zone(cycle(['caramel', 'brun'], i), rect(x - 14, 0, 28, 330))), zone('vert', colline(310)),
    zone('creme', 'M160 190Q172 280 150 356L250 356Q228 280 240 190Z'), zone('sable', 'M148 218Q200 250 252 218L258 236Q200 268 142 236Z'), zone('rouge', CHAPEAU_CHAMPIGNON),
    ...[[130, 150, 22], [200, 112, 24], [270, 150, 22], [165, 186, 14], [236, 188, 14], [96, 188, 13], [306, 190, 12], [160, 108, 9], [246, 108, 9]].map(([x, y, r]) => zone('creme', ovale(x, y, r), CHAPEAU_CHAMPIGNON)),
    zone('brun', 'M182 356L182 316Q200 292 218 316L218 356Z'), zone('jaune', ovale(200, 282, 11)),
    ...[[70, 300, 1, 'orange', 'citron'], [338, 306, 1.1, 'violet', 'rose'], [110, 344, .6, 'corail', 'creme'], [296, 350, .7, 'bleu', 'ciel']].flatMap(([x, y, t, c, p]) => [zone('creme', rect(x - 12 * t, y, 24 * t, 50 * t, 6 * t)), zone(c, `M${x - 44 * t} ${y + 6 * t}C${x - 44 * t} ${y - 56 * t} ${x + 44 * t} ${y - 56 * t} ${x + 44 * t} ${y + 6 * t}Z`), zone(p, ovale(x - 16 * t, y - 14 * t, 9 * t)), zone(p, ovale(x + 14 * t, y - 18 * t, 10 * t)), zone(p, ovale(x + 2 * t, y - 4 * t, 6 * t))]),
    zone('miel', 'M20 392Q20 372 46 374L90 378Q104 360 114 374Q112 392 94 392Z'), zone('caramel', ovale(58, 366, 23)), zone('sable', ovale(58, 366, 14)), zone('caramel', ovale(58, 366, 6)),
    ...coccinelle(330, 386, 11), ...marguerite(210, 384, 14, 'rose', 'jaune', 7)
  ], {yeux: [[106, 376, 2.5]]}),

  dessin('arc-en-ciel', 'Arc-en-ciel', [
    zone('ciel', FOND), ...soleil(54, 56, 24),
    ...['rouge', 'orange', 'jaune', 'vert', 'bleu', 'violet'].map((c, i) => zone(c, secteur(200, 290, 168 - i * 17, 185 - i * 17, 180, 360))),
    zone('lavande', poly(60, 300, 140, 210, 200, 270, 250, 220, 340, 300)), zone('pomme', colline(290, 20)), zone('vert', 'M0 330Q100 280 200 330Q300 380 400 320L400 400L0 400Z'),
    zone('perle', nuage(40, 306, .9)), zone('perle', nuage(360, 306, .9)), zone('perle', nuage(330, 60, .6)),
    zone('azur', 'M190 312C230 330 150 350 180 372C200 384 180 400 176 400L250 400C250 380 236 370 214 360C196 346 260 330 206 312Z'),
    zone('creme', rect(270, 316, 48, 38)), zone('rouge', poly(260, 318, 294, 290, 328, 318)), zone('brun', rect(286, 330, 15, 24)), 
    ...arbre(80, 372, 80), ...arbre(130, 384, 50, 'sapin'), ...sapin(362, 372, 70), 
    ...marguerite(40, 382, 13, 'bonbon', 'citron', 7), ...marguerite(300, 382, 13, 'orange', 'citron', 7), ...marguerite(270, 378, 11, 'rose', 'jaune', 6), ...marguerite(338, 390, 10, 'bonbon', 'citron', 6)
  ]),

  dessin('montagne', 'Lac de montagne', [
    zone('ciel', FOND), ...soleil(200, 72, 26), zone('perle', nuage(60, 70, .8)), zone('perle', nuage(340, 80, .7)),
    zone('lavande', poly(0, 250, 60, 150, 130, 230, 200, 130, 280, 230, 340, 140, 400, 220, 400, 280, 0, 280)),
    ...[[90, 110, 110], [300, 100, 120], [200, 150, 90]].flatMap(([x, y, l], i) => [zone(cycle(['ardoise', 'nuit'], i), poly(x - l, 270, x, y, x + l, 270)), zone('gris', poly(x, y, x + l, 270, x + l * .2, 270)), zone('perle', poly(x - l * .28, y + (270 - y) * .28, x, y, x + l * .28, y + (270 - y) * .28, x + l * .12, y + (270 - y) * .22, x, y + (270 - y) * .36, x - l * .12, y + (270 - y) * .24))]),
    zone('sapin', 'M0 262Q100 244 200 262Q300 244 400 262L400 300L0 300Z'), ...serie(8, i => sapin(20 + i * 52, 286 - (i % 2) * 6, 48, i % 2 ? 'vert' : 'sapin')),
    zone('azur', 'M0 284L400 284L400 370L0 370Z'), ...[[60, 306, 60], [200, 322, 70], [330, 304, 56], [110, 346, 50], [300, 348, 50]].map(([x, y, l]) => zone('ciel', ovale(x, y, l / 1.3, 5))),
    zone('rouge', 'M150 320L250 320Q240 344 220 344L180 344Q160 344 150 320Z'), zone('creme', poly(202, 250, 202, 314, 246, 314)), zone('jaune', poly(196, 262, 196, 314, 162, 314)),
    zone('pomme', 'M0 372Q80 340 160 376Q260 392 400 356L400 400L0 400Z'), ...marguerite(40, 382, 11, 'rose', 'jaune', 6), ...marguerite(80, 380, 10, 'creme', 'jaune', 6), ...sapin(370, 392, 76)
  ]),

  dessin('moulin', 'Moulin et tulipes', [
    zone('ciel', FOND), zone('perle', nuage(66, 80, .8)), zone('perle', nuage(340, 60, .8)), ...soleil(345, 150, 20), zone('pomme', colline(290, 20)), 
    zone('creme', MOULIN), ...[196, 246, 296].map(y => zone('corail', rect(120, y, 160, 20), MOULIN)), zone('brique', 'M164 172Q200 110 236 172Z'), zone('brun', rect(184, 296, 32, 44, 10)), zone('azur', rect(188, 222, 24, 20, 6)),
    ...tour(4, a => {
      const p = (r, d) => { const q = polaire(200, 166, Math.hypot(r, d), a + Math.atan2(d, r) * 180 / Math.PI); return [q.x, q.y]; };
      return [zone('caramel', poly(...p(6, -4), ...p(132, -4), ...p(132, 4), ...p(6, 4))), ...serie(4, i => zone(cycle(['citron', 'orange'], i), poly(...p(32 + i * 25, 4), ...p(55 + i * 25, 4), ...p(55 + i * 25, 32), ...p(32 + i * 25, 32))))];
    }, 25), zone('rouge', ovale(200, 166, 13)),
    ...['rouge', 'jaune', 'bonbon', 'violet'].flatMap((c, l) => serie(7 + l % 2, i => {
      const x = 28 + i * 57 - (l % 2) * 28, y = 322 + l * 20;
      return l % 2 === 0 || i < 8 ? [zone('vert', rect(x - 2.5, y, 5, 26)), zone(c, `M${x - 11} ${y - 14}L${x - 5} ${y - 7}L${x} ${y - 16}L${x + 5} ${y - 7}L${x + 11} ${y - 14}Q${x + 13} ${y + 7} ${x} ${y + 7}Q${x - 13} ${y + 7} ${x - 11} ${y - 14}Z`)] : [];
    }))
  ]),

  dessin('jardin', 'Jardin aux papillons', [
    zone('ciel', FOND), zone('perle', nuage(200, 50, .8)), zone('pomme', colline(300, 20)), ...serie(9, i => zone('creme', `M${8 + i * 45} 330L${8 + i * 45} 236L${22 + i * 45} 218L${36 + i * 45} 236L${36 + i * 45} 330Z`)), zone('creme', rect(0, 256, 400, 13)), zone('creme', rect(0, 300, 400, 13)), zone('vert', colline(334, 10)),
    ...[[60, 190, 40, 'bonbon', 'jaune'], [150, 160, 44, 'orange', 'citron'], [250, 180, 40, 'violet', 'jaune'], [340, 160, 42, 'rouge', 'citron']].flatMap(([x, y, r, c, d]) => [zone('sapin', rect(x - 4, y, 8, 380 - y)), zone('sapin', petale(x, 330, 0, 50, 17, -150)), zone('sapin', petale(x, 310, 0, 50, 17, -30)), ...marguerite(x, y, r, c, d, 10)]),
    ...[[100, 80, 'azur', 'citron'], [310, 80, 'corail', 'jaune']].flatMap(([x, y, a, b]) => [zone(a, ovale(x - 20, y - 12, 20, 15, 30)), zone(a, ovale(x + 20, y - 12, 20, 15, -30)), zone(b, ovale(x - 15, y + 12, 14, 11, -30)), zone(b, ovale(x + 15, y + 12, 14, 11, 30)), zone('brun', ovale(x, y, 5, 22))]),
    ...coccinelle(200, 360, 16), zone('jaune', ovale(60, 370, 18, 13)), zone('brun', rect(52, 350, 7, 40), ovale(60, 370, 18, 13)), zone('brun', rect(64, 350, 7, 40), ovale(60, 370, 18, 13)), zone('perle', ovale(56, 352, 8, 12, -20)), zone('perle', ovale(70, 352, 8, 12, 20)), ...marguerite(300, 376, 17, 'creme', 'jaune', 8), ...marguerite(120, 378, 15, 'creme', 'jaune', 8)
  ], {traits: 'M98 58Q92 44 84 44M102 58Q108 44 116 44M308 58Q302 44 294 44M312 58Q318 44 326 44'}),

  dessin('ile', 'Île déserte', [
    zone('ciel', FOND), ...soleil(330, 66, 28), zone('perle', nuage(70, 70, .8)), zone('azur', vagues(230)), zone('turquoise', vagues(290)), 
    zone('sable', 'M40 340Q90 262 200 256Q310 262 360 340Z'),
    ...serie(7, i => zone(cycle(['caramel', 'miel'], i), poly(196 - i * 5 + i * i * 1.4, 290 - i * 24, 222 - i * 5 + i * i * 1.4, 290 - i * 24, 214 - i * 5 + (i + 1) ** 2 * 1.4, 266 - i * 24, 194 - i * 5 + (i + 1) ** 2 * 1.4, 266 - i * 24))),
    ...[-200, -165, -130, -95, -60, -25, 10].map((a, i) => zone(cycle(['vert', 'sapin', 'pomme'], i), petale(236, 120, 0, 118, 30, a))), zone('brun', ovale(224, 132, 13)), zone('brun', ovale(248, 134, 13)), zone('brun', ovale(236, 146, 13)),
    zone('caramel', rect(88, 274, 66, 44, 6)), zone('brun', 'M88 280Q88 256 121 256Q154 256 154 280Z'), zone('jaune', rect(114, 274, 14, 17, 3)), zone('jaune', rect(96, 258, 8, 60)), zone('jaune', rect(138, 258, 8, 60)),
    zone('rouge', 'M282 268Q300 226 340 250Q328 262 322 276Z'), zone('citron', 'M296 250Q310 236 324 242L306 270L290 268Z'), zone('gris', poly(306, 254, 310, 252, 300, 318, 295, 318)), zone('bonbon', rect(262, 316, 62, 14, 5)),
    zone('rouge', 'M196 322Q186 306 200 306Q216 300 232 306Q246 306 236 322Q216 334 196 322Z'), zone('citron', etoile(170, 326, 13)),
    zone('azur', vagues(338)), zone('turquoise', vagues(366)), ...petitPoisson(80, 372, 18, 'orange', 'citron'), ...petitPoisson(300, 380, 17, 'bonbon', 'citron', -1), zone('ardoise', 'M340 262Q352 228 376 232Q366 246 372 264Z'), zone('creme', poly(48, 176, 48, 226, 20, 226)), zone('caramel', 'M10 230L76 230L66 246L22 246Z')
  ], {traits: 'M52 172V228'})
]);
