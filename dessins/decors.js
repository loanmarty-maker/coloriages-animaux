/** Livres rangés sur une étagère, de largeurs et hauteurs variées. */
const livres = (x, y, l, couleurs, graine) => {
  const liste = [];
  for (let position = x, i = graine; position < x + l - 11; i++) {
    const [largeur, hauteur] = [12 + (i * 7) % 9, 44 + (i * 11) % 20];
    const haut = y - hauteur;
    liste.push(zone(cycle(couleurs, i * 5), rect(position, haut, largeur, hauteur)), zone(cycle(couleurs, i * 5 + 3), rect(position, haut + 9, largeur, 9)));
    if (i % 3 === 0) liste.push(zone(cycle(couleurs, i * 5 + 6), rect(position, haut + 28, largeur, 9)));
    position += largeur;
  }
  return liste;
};

/** Petit cupcake décoré. */
const petitCupcake = (x, y, t, creme, caissette) => [
  zone(caissette, poly(x - t * .5, y - t * .55, x + t * .5, y - t * .55, x + t * .36, y, x - t * .36, y)), zone('creme', poly(x - t * .14, y - t * .55, x + t * .14, y - t * .55, x + t * .1, y, x - t * .1, y)),
  zone(creme, ovale(x, y - t * .68, t * .58, t * .22)), zone('perle', ovale(x, y - t * .92, t * .42, t * .19)), zone(creme, ovale(x, y - t * 1.14, t * .25, t * .16)), zone('rouge', ovale(x, y - t * 1.38, t * .14))
];

/** Petit donut glacé. */
const petitDonut = (x, y, r, glacage, perle) => [zone('miel', ovale(x, y, r)), zone(glacage, ovale(x, y, r * .84)), ...tour(6, a => { const p = polaire(x, y, r * .6, a); return zone(perle, ovale(p.x, p.y, r * .16)); }), zone('caramel', ovale(x, y, r * .32))];

/** Montgolfière à fuseaux ; t est la demi-largeur du ballon. */
const ballon = (x, y, t, couleurs, bande) => {
  const toile = `M${x} ${y - t}C${x - t * 1.3} ${y - t} ${x - t * 1.15} ${y + t * .4} ${x - t * .3} ${y + t * 1.1}L${x + t * .3} ${y + t * 1.1}C${x + t * 1.15} ${y + t * .4} ${x + t * 1.3} ${y - t} ${x} ${y - t}Z`;
  return [
    ...serie(2, i => zone('brun', poly(x + (i ? 1 : -1) * t * .28, y + t, x + (i ? 1 : -1) * t * .28 + 2, y + t, x + (i ? 1 : -1) * t * .18 + 2, y + t * 1.5, x + (i ? 1 : -1) * t * .18, y + t * 1.5))),
    zone(couleurs[0], toile), ...[1, .62, .24].flatMap((k, i) => [zone(cycle(couleurs, i + 1), ovale(x, y - t * .02, t * k, t * 1.3), toile)]),
    ...serie(7, i => zone(i === 3 ? couleurs[0] : cycle(bande, i), rect(x - t * 1.05 + i * t * .3, y - t * .2, t * .3, t * .3), toile)),
    zone('caramel', rect(x - t * .25, y + t * 1.45, t * .5, t * .38, 3)), zone('miel', rect(x - t * .25, y + t * 1.58, t * .5, t * .12))
  ];
};

/** Maison étroite du port, avec volets et porte. */
const maisonPort = (x, haut, l, bas, mur, toit, volet) => [
  zone(mur, rect(x, haut, l, bas - haut)), zone(toit, poly(x - 3, haut, x + l / 2, haut - 26, x + l + 3, haut)), zone('glacier', ovale(x + l / 2, haut - 9, 6)),
  ...serie(Math.floor((bas - haut - 44) / 36), j => serie(2, i => { const fx = x + l * (.27 + i * .46); return [zone(volet, rect(fx - 12, haut + 10 + j * 36, 24, 22)), zone('citron', rect(fx - 6, haut + 10 + j * 36, 12, 22)), zone('vert', rect(fx - 9, haut + 32 + j * 36, 18, 6))]; })),
  zone('brun', rect(x + l * .16, bas - 32, 15, 32, 5)), zone('ciel', rect(x + l * .52, bas - 30, l * .34, 18)), zone(toit, rect(x + l * .48, bas - 38, l * .42, 9))
];

/** Étal de marché rempli de fruits. */
const etal = (x, y, l, store, fruits) => [
  ...[x + 4, x + l - 10].map(px => zone('brun', rect(px, y, 6, 110))),
  ...serie(6, i => zone(cycle(store, i), `M${x + i * l / 6} ${y}L${x + (i + 1) * l / 6} ${y}L${x + (i + 1) * l / 6} ${y + 24}Q${x + (i + .5) * l / 6} ${y + 38} ${x + i * l / 6} ${y + 24}Z`)),
  ...serie(3, k => [...serie(2, j => serie(3 - j, i => zone(fruits[k], ovale(x + 14 + k * l * .31 + i * 14 + j * 7, y + 78 - j * 11, 8)))), zone(cycle(['miel', 'caramel'], k), rect(x + 4 + k * l * .31, y + 82, l * .3, 26))])
];

ajouterCategorie('decors', 'Expert : grands décors', 'festival', [
  grandDessin('festival', 'Festival de montgolfières', () => [
    ...mosaique(rect(0, 0, 400, 320), [0, 0, 400, 320], carreaux(80), ['ciel', 'glacier', 'lilas', 'chair']), ...soleil(46, 44, 20), zone('perle', nuage(350, 34, .6)), zone('perle', nuage(200, 288, .6)),
    zone('lavande', poly(0, 330, 60, 250, 130, 320, 210, 260, 290, 320, 350, 250, 400, 310, 400, 350, 0, 350)), ...mosaique(colline(330, 20), [0, 316, 400, 84], losanges(50), ['pomme', 'vert', 'anis', 'emeraude']),
    ...ballon(200, 104, 78, ['rouge', 'orange', 'jaune', 'corail'], ['bleu', 'perle']), ...ballon(72, 158, 50, ['violet', 'lilas', 'bonbon', 'rose'], ['citron', 'cyan']), ...ballon(334, 150, 54, ['petrole', 'turquoise', 'menthe', 'anis'], ['framboise', 'creme']), ...ballon(130, 268, 32, ['bleu', 'cyan', 'glacier', 'azur'], ['orange', 'jaune']), ...ballon(272, 262, 34, ['sapin', 'olive', 'citron', 'miel'], ['rouge', 'chair']), ...ballon(352, 290, 24, ['framboise', 'saumon', 'creme', 'corail'], ['indigo', 'perle']), ...ballon(30, 286, 24, ['orange', 'jaune', 'rouge', 'citron'], ['emeraude', 'creme']),
    ...sapin(66, 392, 70), ...sapin(100, 394, 54, 'emeraude'), ...arbre(180, 390, 60), ...sapin(330, 392, 70, 'emeraude'), ...sapin(372, 394, 56), zone('creme', rect(226, 358, 40, 30)), zone('rouge', poly(220, 360, 246, 340, 272, 360)), zone('brun', rect(240, 368, 12, 20))
  ]),

  grandDessin('bibliotheque', 'Bibliothèque', () => [
    zone('brun', FOND), ...serie(5, j => zone(cycle(['sable', 'chair'], j), rect(14, 8 + j * 78, 372, 66))),
    ...livres(18, 74, 220, ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'orange', 'cyan', 'framboise', 'creme', 'petrole', 'rose', 'olive', 'miel'], 1), ...livres(150, 152, 232, ['emeraude', 'corail', 'indigo', 'citron', 'bonbon', 'azur', 'brique', 'lilas', 'moutarde', 'turquoise', 'perle'], 4), ...livres(18, 230, 150, ['violet', 'jaune', 'petrole', 'saumon', 'bleu', 'anis', 'rouge', 'glacier', 'orange'], 2), ...livres(262, 230, 122, ['framboise', 'menthe', 'marine', 'miel', 'corail', 'ciel', 'prune'], 6), ...livres(110, 308, 270, ['cyan', 'brique', 'citron', 'indigo', 'pomme', 'rose', 'orange', 'perle', 'sapin', 'lavande', 'rouge', 'moutarde', 'azur'], 3), ...livres(18, 386, 200, ['bonbon', 'bleu', 'jaune', 'emeraude', 'brique', 'lilas', 'cyan', 'creme', 'violet'], 5),
    zone('petrole', ovale(312, 74 - 26, 25)), zone('vert', 'M298 34Q316 22 326 38Q314 48 316 60Q300 58 298 34Z'), zone('jaune', rect(296, 66, 32, 8, 3)), zone('rouge', rect(350, 38, 26, 36, 5)), ...tour(5, a => zone('vert', petale(363, 38, 0, 28, 8, -90 + (a - 144) * .55))),
    zone('corail', poly(34, 152, 40, 122, 84, 122, 90, 152)), ...tour(7, (a, i) => zone(cycle(['sapin', 'pomme'], i), petale(62, 122, 0, 34, 10, -160 + i * 23))), zone('jaune', rect(106, 104, 36, 48, 4)), zone('ciel', rect(112, 110, 24, 36)), zone('vert', poly(112, 146, 124, 122, 136, 146)),
    zone('gris', 'M180 230C176 200 190 186 214 188C246 186 256 210 252 230Z'), zone('gris', ovale(196, 192, 17, 15)), zone('ardoise', poly(181, 186, 183, 168, 196, 178)), zone('ardoise', poly(197, 178, 210, 168, 211, 186)), zone('rose', ovale(196, 198, 5, 4)), zone('ardoise', 'M250 228C268 220 262 204 248 206L250 214Q256 216 246 222Z'),
    zone('miel', ovale(62, 286, 27, 22)), zone('caramel', ovale(62, 256, 19, 17)), ...[46, 78].map(x => zone('caramel', ovale(x, 244, 7))), zone('creme', ovale(62, 262, 9, 7)), zone('creme', ovale(62, 288, 14, 13)),
    zone('perle', rect(236, 346, 60, 40, 8)), zone('bleu', rect(236, 360, 60, 9)), zone('perle', secteur(296, 366, 8, 15, -80, 80)), ...[332, 356].map((x, i) => zone(cycle(['orange', 'turquoise'], i), rect(x - 10, 340, 20, 46, 6))), zone('citron', petale(332, 340, 0, 20, 8, -90)), zone('citron', petale(356, 340, 0, 20, 8, -90))
  ], {yeux: [[190, 190, 2.5], [202, 190, 2.5], [56, 254, 2.5], [68, 254, 2.5]]}),

  grandDessin('patisserie', 'Vitrine de pâtisserie', () => [
    ...mosaique(rect(0, 0, 400, 60), [0, 0, 400, 60], rayures(28), ['bonbon', 'creme']), ...serie(14, i => zone(cycle(['framboise', 'chair'], i), ovale(14 + i * 28.6, 60, 14.3))), ...mosaique(rect(0, 74, 400, 300), [0, 74, 400, 300], carreaux(100, 75), ['lilas', 'glacier', 'menthe']),
    ...[156, 240, 324].map(y => [zone('miel', rect(0, y, 400, 12)), zone('brun', rect(0, y + 12, 400, 4))]).flat(),
    ...['rose', 'turquoise', 'jaune', 'violet', 'saumon', 'pomme', 'azur'].flatMap((c, i) => petitCupcake(32 + i * 56, 156, 40, c, cycle(['bleu', 'orange', 'petrole', 'corail'], i))),
    ...['bonbon', 'brun', 'menthe', 'citron', 'lavande', 'corail', 'cyan'].flatMap((c, i) => petitDonut(32 + i * 56, 212, 26, c, cycle(['jaune', 'rose', 'rouge', 'violet', 'creme'], i))),
    ...[['chair', 'framboise'], ['menthe', 'emeraude'], ['caramel', 'creme'], ['citron', 'orange']].flatMap(([a, b], k) => { const x = 14 + k * 98; return [zone('perle', ovale(x + 40, 320, 46, 7)), ...serie(3, j => zone(cycle([a, b], j), rect(x + 6, 302 - j * 16, 68, 16))), ...serie(4, i => zone(b, ovale(x + 14 + i * 17, 270, 8.5))), ...serie(4, i => zone(cycle(['rouge', 'violet'], k), ovale(x + 14 + i * 17, 259, 5.5)))]; }),
    ...mosaique(rect(0, 340, 400, 60), [0, 340, 400, 60], losanges(40), ['turquoise', 'perle', 'petrole', 'rose']),
    ...['jaune', 'rose', 'pomme', 'lavande', 'orange', 'cyan', 'framboise', 'anis'].flatMap((c, i) => [zone(c, ovale(30 + i * 49, 380, 19, 10)), zone('creme', rect(12 + i * 49, 371, 36, 6)), zone(c, ovale(30 + i * 49, 366, 19, 10))])
  ]),

  grandDessin('maison-poupee', 'Maison de poupée', () => [
    ...mosaique(rect(0, 0, 400, 400), PAGE, cocardes(80), ['ciel', 'glacier', 'azur', 'ciel', 'perle', 'glacier', 'perle']), zone('vert', rect(0, 384, 400, 16)),
    ...mosaique('M30 130L200 16L370 130Z', [30, 16, 340, 114], ecailles(30), ['brique', 'corail', 'rouge', 'saumon']), zone('chair', 'M110 130L200 60L290 130Z'),
    zone('brun', rect(44, 130, 312, 256)), ...[[50, 136, 148, 78, 'lilas', 'rose'], [204, 136, 146, 78, 'menthe', 'glacier'], [50, 220, 148, 78, 'citron', 'abricot'], [204, 220, 146, 78, 'azur', 'ciel'], [50, 304, 148, 80, 'saumon', 'chair'], [204, 304, 146, 80, 'anis', 'creme']].flatMap(([x, y, l, h, a, b]) => mosaique(rect(x, y, l, h), [x, y, l, h], rayures(18.5), [a, b])),
    ...[[50, 208], [204, 208], [50, 292], [204, 292], [50, 377], [204, 377]].flatMap(([x, y]) => [zone('miel', rect(x, y - 3, 147, 9))]),
    zone('jaune', ovale(200, 100, 18)), ...tour(6, (a, i) => zone(cycle(['cyan', 'violet'], i), secteur(200, 100, .1, 14, a, a + 60))),
    zone('caramel', rect(60, 172, 8, 33)), zone('caramel', rect(140, 182, 8, 23)), zone('bonbon', rect(66, 184, 76, 16)), zone('perle', rect(70, 176, 24, 11, 4)), ...serie(4, i => zone(cycle(['violet', 'jaune'], i), rect(96 + i * 11.5, 184, 11.5, 16))), zone('petrole', rect(156, 162, 34, 43)), zone('citron', ovale(173, 176, 5)), zone('citron', ovale(173, 193, 5)), zone('orange', poly(158, 162, 164, 146, 182, 146, 188, 162)), zone('jaune', rect(90, 142, 34, 24)), zone('framboise', coeur(107, 154, 8)),
    zone('perle', 'M216 176L292 176Q290 202 274 204L234 204Q218 202 216 176Z'), ...[[226, 170, 9], [240, 164, 11], [256, 168, 9], [270, 163, 10], [282, 171, 8]].map(([x, y, r]) => zone('glacier', ovale(x, y, r))), zone('jaune', ovale(252, 180 - 30, 10, 8)), zone('perle', rect(306, 170, 34, 35, 5)), zone('ciel', ovale(323, 154, 14)), zone('orange', ovale(323, 184, 7)),
    zone('framboise', 'M62 250Q62 240 74 240L140 240Q152 240 152 250L152 288L62 288Z'), ...[72, 98, 124].map((x, i) => zone(cycle(['rose', 'cyan', 'jaune'], i), rect(x - 3, 254, 24, 17, 5))), zone('bordeaux', rect(56, 260, 12, 29, 4)), zone('bordeaux', rect(146, 260, 12, 29, 4)), zone('brun', rect(174, 244, 5, 44)), zone('jaune', poly(163, 246, 170, 226, 184, 226, 191, 246)), zone('vert', rect(84, 224, 44, 13)),
    zone('indigo', rect(214, 232, 44, 57)), ...serie(2, j => serie(5, i => zone(cycle(['rouge', 'jaune', 'emeraude', 'orange', 'cyan'], i + j * 2), rect(217 + i * 7.8, 236 + j * 26, 7.8, 21)))), zone('caramel', rect(272, 264, 66, 7)), zone('caramel', rect(278, 271, 6, 18)), zone('caramel', rect(326, 271, 6, 18)), zone('ardoise', rect(286, 238, 38, 24, 3)), zone('citron', rect(290, 242, 30, 16)),
    zone('turquoise', rect(58, 340, 90, 35)), ...serie(3, i => [zone('menthe', rect(62 + i * 29, 345, 24, 25)), zone('jaune', ovale(74 + i * 29, 357, 3.5))]), zone('perle', rect(56, 333, 94, 8)), zone('rouge', rect(70, 316, 26, 17, 4)), zone('orange', rect(112, 320, 20, 13, 4)), zone('perle', rect(158, 312, 34, 63, 4)), zone('gris', rect(158, 332, 34, 5)),
    zone('brun', rect(252, 318, 40, 57, 8)), zone('miel', rect(258, 326, 28, 20)), zone('jaune', ovale(284, 354, 3.5)), zone('violet', rect(216, 330, 22, 28)), zone('citron', ovale(227, 344, 7)), zone('corail', poly(306, 375, 310, 352, 336, 352, 340, 375)), ...[-130, -110, -90, -70, -50].map((a, i) => zone(cycle(['vert', 'emeraude'], i), petale(323, 352, 0, 36, 9, a)))
  ]),

  grandDessin('aquarium', 'Grand aquarium', () => [
    ...fondMotif(hexagones(80), ['azur', 'cyan', 'ciel', 'bleu', 'glacier']), ...mosaique(colline(330, 30), [0, 300, 400, 100], cocardes(27), ['sable', 'miel', 'abricot', 'chair', 'moutarde', 'caramel', 'creme']),
    algue(26, 370, 200, 'emeraude'), algue(58, 380, 130), algue(376, 372, 210, 'sapin'), algue(344, 380, 140, 'olive'), algue(214, 370, 110, 'emeraude'), ...corail(110, 372, 110, 'framboise'), ...corail(286, 374, 120, 'violet'), ...corail(170, 384, 64, 'orange'),
    zone('gris', rect(222, 286, 52, 82)), zone('ardoise', poly(214, 288, 248, 250, 282, 288)), ...serie(4, i => zone('perle', rect(222 + i * 14, 276, 9, 13))), zone('marine', rect(238, 330, 20, 38, 9)), zone('citron', rect(240, 300, 16, 16, 6)),
    ...[[80, 60, 32, 'orange', 'creme', 1], [190, 50, 28, 'jaune', 'indigo', -1], [310, 60, 34, 'bonbon', 'citron', 1], [130, 130, 30, 'violet', 'anis', -1], [250, 130, 36, 'rouge', 'glacier', 1], [340, 150, 24, 'emeraude', 'jaune', -1], [70, 200, 26, 'corail', 'violet', 1], [180, 210, 34, 'cyan', 'orange', -1], [300, 220, 28, 'framboise', 'menthe', 1], [120, 250, 20, 'citron', 'rouge', -1]].flatMap(f => petitPoisson(...f)),
    ...tour(5, a => zone('rouge', petale(140, 384, 2, 17, 6, a - 90))), zone('jaune', etoile(330, 384, 16)), zone('saumon', ovale(60, 384, 18, 11)), ...[[52, 372], [68, 372]].map(([x, y]) => zone('creme', ovale(x, y, 6))),
    ...[[30, 30, 12], [46, 100, 9], [130, 30, 8], [250, 24, 11], [376, 30, 13], [376, 110, 9], [220, 90, 8], [30, 150, 8], [240, 180, 7], [370, 200, 8]].map(([x, y, r]) => zone('perle', ovale(x, y, r)))
  ], {yeux: [[66, 56, 4], [202, 46, 4], [295, 56, 4], [143, 126, 4], [234, 125, 5], [350, 147, 3], [58, 197, 3], [195, 205, 5], [288, 216, 4], [129, 247, 3], [52, 372, 2.5], [68, 372, 2.5]]}),

  grandDessin('village-noel', 'Village de Noël', () => [
    ...mosaique(rect(0, 0, 400, 250), [0, 0, 400, 250], triangles(76), ['marine', 'indigo', 'nuit', 'petrole']), ...etoiles([40, 30, 12], [120, 50, 9], [200, 24, 11], [280, 54, 9], [366, 26, 13]), zone('creme', ovale(330, 70, 24)), zone('sable', ovale(322, 64, 6)), zone('sable', ovale(338, 78, 7)),
    zone('perle', 'M0 230Q100 180 200 220Q300 180 400 230L400 400L0 400Z'), ...[20, 60, 340, 384].flatMap((x, i) => sapin(x, 240 + (i % 2) * 8, 70, cycle(['sapin', 'emeraude'], i))),
    ...[[70, 190, 70, 262, 'corail', 'bordeaux', 'vert'], [152, 170, 66, 262, 'jaune', 'petrole', 'rouge'], [230, 184, 72, 262, 'menthe', 'brique', 'violet'], [6, 274, 80, 372, 'azur', 'framboise', 'orange'], [314, 270, 80, 372, 'abricot', 'indigo', 'emeraude']].flatMap(m => [...maisonPort(...m), zone('perle', nuage(m[0] + m[2] / 2, m[1] - 8, m[2] / 150))]),
    zone('glacier', ovale(140, 372, 48, 18)),
    ...[[134, 290, 'sapin'], [262, 290, 'sapin']].flatMap(([x, y, c]) => [zone('ardoise', rect(x - 3, y - 6, 6, 70)), zone('citron', rect(x - 9, y - 26, 18, 20, 4)), zone('ardoise', poly(x - 12, y - 25, x, y - 38, x + 12, y - 25))]),
    zone('brun', rect(192, 366, 16, 22)), ...[[62, 370], [50, 336], [36, 304]].map(([l, y], i) => zone(cycle(['emeraude', 'vert'], i), poly(200 - l, y, 200, y - 56, 200 + l, y))), ...[[160, 362], [182, 358], [204, 362], [226, 357], [242, 364], [172, 328], [194, 330], [214, 326], [230, 330], [186, 298], [208, 298]].map(([x, y], i) => zone(cycle(['rouge', 'jaune', 'cyan', 'bonbon', 'orange'], i), ovale(x, y, 7))), zone('jaune', etoile(200, 246, 16)),
    ...[[100, 384, 'violet', 'citron'], [276, 382, 'rouge', 'glacier']].flatMap(([x, y, a, b]) => cadeau(x - 16, y - 26, 34, 28, a, b)), ...serie(16, i => zone('glacier', ovale((i * 83) % 390 + 6, (i * 47) % 160 + 12, 5)))
  ]),

  grandDessin('ville-nuit', 'Ville la nuit', () => [
    ...mosaique(rect(0, 0, 400, 250), [0, 0, 400, 250], losanges(80), ['indigo', 'marine', 'violet', 'nuit']), zone('gris', rect(0, 240, 400, 96)), zone('citron', ovale(80, 60, 32)), zone('jaune', ovale(70, 52, 8)), zone('jaune', ovale(90, 70, 6)), ...etoiles([160, 30, 10], [220, 60, 8], [300, 28, 11], [370, 70, 9], [20, 120, 8]),
    ...[[0, 150, 58, 'petrole'], [56, 120, 56, 'prune'], [118, 160, 50, 'bleu'], [166, 90, 62, 'bordeaux'], [234, 140, 56, 'emeraude'], [288, 104, 58, 'indigo'], [344, 150, 58, 'brique']].flatMap(([x, y, l, c], k) => immeuble(x, y, l, 300, c, cycle(['jaune', 'glacier', 'orange'], k))), zone('gris', rect(194, 50, 6, 40)), zone('rouge', ovale(197, 48, 7)), zone('perle', poly(288, 104, 317, 74, 346, 104)),
    ...[[20, 220, 70, 'corail'], [100, 236, 64, 'turquoise'], [240, 226, 70, 'framboise'], [318, 240, 72, 'olive']].flatMap(([x, y, l, c], k) => [...immeuble(x, y, l, 334, c, cycle(['citron', 'creme'], k)), ...serie(5, i => zone(cycle(['rouge', 'perle', 'cyan'], i + k), rect(x + i * l / 5, 312, l / 5, 13)))]),
    zone('ardoise', rect(0, 334, 400, 66)), ...serie(8, i => zone('citron', rect(6 + i * 52, 362, 30, 7))), ...[[60, 'rouge'], [180, 'jaune'], [310, 'cyan']].flatMap(([x, c]) => [zone(c, `M${x - 40} 354Q${x - 40} 340 ${x - 24} 338L${x - 14} 324L${x + 14} 324L${x + 26} 338Q${x + 42} 340 ${x + 40} 354Z`), zone('glacier', poly(x - 18, 338, x - 11, 328, x - 2, 328, x - 2, 338)), zone('glacier', poly(x + 2, 338, x + 2, 328, x + 12, 328, x + 20, 338)), ...[-22, 22].flatMap(d => [zone('marine', ovale(x + d, 354, 9)), zone('perle', ovale(x + d, 354, 4.5))])]), ...serie(10, i => zone(cycle(['gris', 'taupe'], i), rect(i * 40, 386, 40, 14)))
  ]),

  grandDessin('port', 'Port coloré', () => [
    ...mosaique(rect(0, 0, 400, 130), [0, 0, 400, 130], ecailles(60), ['ciel', 'glacier', 'azur', 'perle']), ...soleil(350, 40, 18),
    ...[[2, 90, 62, 'jaune', 'brique', 'emeraude'], [68, 64, 62, 'saumon', 'rouge', 'bleu'], [134, 96, 62, 'turquoise', 'corail', 'framboise'], [200, 70, 62, 'rose', 'bordeaux', 'petrole'], [266, 92, 62, 'anis', 'orange', 'violet'], [332, 74, 64, 'lavande', 'framboise', 'cyan']].flatMap(([x, y, l, ...c]) => maisonPort(x, y, l, 226, ...c)),
    ...mosaique(rect(0, 226, 400, 36), [0, 226, 400, 36], briques(29, 12), ['sable', 'taupe', 'gris', 'miel']), ...mosaique(vagues(256), [0, 244, 400, 156], ecailles(42), ['bleu', 'cyan', 'petrole', 'azur', 'marine', 'turquoise']),
    ...[[70, 300, 1, 'rouge', 'creme', 'jaune'], [210, 326, 1.2, 'indigo', 'orange', 'corail'], [340, 296, .95, 'emeraude', 'citron', 'bonbon']].flatMap(([x, y, t, coque, v1, v2]) => [
      zone('brun', rect(x - 2, y - 74 * t, 4, 74 * t)), ...mosaique(`M${x + 4} ${y - 72 * t}Q${x + 42 * t} ${y - 30 * t} ${x + 40 * t} ${y - 8 * t}L${x + 4} ${y - 8 * t}Z`, [x, y - 74 * t, 46 * t, 68 * t], bandes(13), [v1, v2]), zone(v2, `M${x - 4} ${y - 62 * t}Q${x - 20 * t} ${y - 26 * t} ${x - 36 * t} ${y - 8 * t}L${x - 4} ${y - 8 * t}Z`),
      zone(coque, `M${x - 48 * t} ${y - 2 * t}L${x + 50 * t} ${y - 2 * t}Q${x + 40 * t} ${y + 24 * t} ${x + 28 * t} ${y + 24 * t}L${x - 32 * t} ${y + 24 * t}Q${x - 44 * t} ${y + 16 * t} ${x - 48 * t} ${y - 2 * t}Z`), zone('perle', rect(x - 45 * t, y + 4 * t, 92 * t, 6 * t)), ...[-22, 0, 22].map(d => zone('glacier', ovale(x + d * t, y + 17 * t, 4.5 * t)))]),
    ...petitPoisson(90, 376, 16, 'orange', 'citron'), ...petitPoisson(330, 372, 16, 'framboise', 'rose', -1)
  ]),

  grandDessin('marche', 'Marché aux fruits', () => [
    ...mosaique(rect(0, 0, 400, 130), [0, 0, 400, 130], carreaux(57, 44), ['chair', 'creme', 'abricot', 'saumon']), ...serie(9, i => zone(cycle(['rouge', 'cyan', 'jaune', 'vert', 'violet'], i), poly(i * 45, 10 + (i % 2) * 5, i * 45 + 38, 12, i * 45 + 19, 44))),
    ...mosaique(rect(0, 130, 400, 270), [0, 130, 400, 270], briques(66, 34), ['taupe', 'gris', 'sable', 'perle']),
    ...etal(8, 62, 186, ['rouge', 'creme'], ['orange', 'pomme', 'framboise']), ...etal(206, 62, 186, ['petrole', 'citron'], ['jaune', 'violet', 'corail']), ...etal(8, 196, 186, ['violet', 'rose'], ['rouge', 'olive', 'miel']), ...etal(206, 196, 186, ['emeraude', 'chair'], ['bonbon', 'anis', 'bleu']),
    ...[[30, 'corail'], [92, 'cyan'], [154, 'jaune'], [246, 'bonbon'], [308, 'turquoise'], [370, 'orange']].flatMap(([x, c], i) => [zone('caramel', poly(x - 20, 350, x + 20, 350, x + 15, 388, x - 15, 388)), zone('miel', rect(x - 18, 360, 36, 9)), zone('brun', rect(x - 23, 346, 46, 7, 3)), ...fleur(c, 'citron', x - 11, 330, 9), ...fleur(cycle(['violet', 'rouge', 'framboise'], i), 'jaune', x + 12, 326, 9)]),
    zone('gris', 'M184 398C180 366 194 352 206 352C220 352 226 372 220 398Z'), zone('gris', ovale(202, 346, 14, 12)), zone('ardoise', poly(189, 342, 190, 326, 201, 335)), zone('ardoise', poly(203, 335, 214, 326, 215, 342))
  ], {yeux: [[197, 345, 2.5], [207, 345, 2.5]]}),

  grandDessin('serre', 'Serre fleurie', () => [
    ...mosaique(rect(0, 0, 400, 400), PAGE, triangles(80), ['ciel', 'glacier', 'azur', 'menthe']), 
    ...serie(5, i => zone('sapin', rect(i * 97 + 2, 0, 7, 330))), ...[70, 170, 270].map(y => zone('sapin', rect(0, y, 400, 7))),
    ...[[50, 7, 5], [150, 7, 4], [250, 7, 5], [350, 7, 4]].flatMap(([x, y, n], k) => [zone('brun', rect(x - 24, y - 7, 48, 10)), ...serie(n, i => feuilleDouble(x, 44, 46, 20 + i * 140 / (n - 1), 'vert', 'anis')), zone(cycle(['corail', 'violet', 'jaune', 'cyan'], k), `M${x - 22} 26L${x + 22} 26Q${x + 18} 50 ${x} 50Q${x - 18} 50 ${x - 22} 26Z`), ...fleur(cycle(['framboise', 'orange', 'bonbon', 'rouge'], k), 'citron', x, 24, 9)]),
    ...[176, 276].flatMap((y, j) => [zone('caramel', rect(0, y, 400, 10)), ...serie(6, i => { const x = 34 + i * 66; const k = i + j * 2; return [zone('vert', rect(x - 2, y - 62, 4, 40)), ...feuilleDouble(x, y - 26, 26, -30, 'emeraude', 'pomme'), ...feuilleDouble(x, y - 26, 26, -150, 'pomme', 'emeraude'), ...tour(8, (a, p) => zone(cycle([['rouge', 'saumon'], ['jaune', 'orange'], ['violet', 'lilas'], ['bonbon', 'chair'], ['bleu', 'cyan']][k % 5], p), petale(x, y - 62, 5, 21, 8, a))), zone('moutarde', ovale(x, y - 62, 6)), zone(cycle(['brique', 'petrole', 'indigo'], k), poly(x - 17, y - 26, x + 17, y - 26, x + 12, y, x - 12, y)), zone(cycle(['creme', 'citron', 'rose'], k), rect(x - 19, y - 28, 38, 8, 2))]; })]),
    ...mosaique(rect(0, 330, 400, 70), [0, 330, 400, 70], losanges(40), ['brique', 'saumon', 'chair', 'corail']), ...[[40, 'framboise'], [130, 'jaune'], [280, 'violet'], [366, 'orange']].flatMap(([x, c], i) => [...[-150, -120, -90, -60, -30].flatMap(a => feuilleDouble(x, 356, 50, a, 'sapin', 'vert')), ...fleur(c, 'creme', x, 332, 10), zone(cycle(['cyan', 'rouge'], i), poly(x - 23, 354, x + 23, 354, x + 16, 392, x - 16, 392)), ...serie(3, j => zone('citron', ovale(x - 11 + j * 11, 372, 4.5)))]),
    zone('turquoise', 'M184 352L228 352L224 390L188 390Z'), zone('petrole', poly(226, 362, 256, 340, 260, 346, 226, 376)), zone('petrole', ovale(258, 342, 8, 5, 50)), zone('petrole', secteur(186, 370, 10, 17, 90, 270)), zone('menthe', rect(186, 364, 40, 9))
  ])
]);
