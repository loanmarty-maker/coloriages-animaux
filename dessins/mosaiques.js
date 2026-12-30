const VERTS = ['vert', 'pomme', 'sapin', 'anis', 'emeraude', 'olive'];

const AILE_HIBOU = 'M88 172C48 230 66 314 138 336C146 268 128 208 88 172Z';
const CORPS_HIBOU = 'M100 125L90 50Q135 82 200 80Q265 82 310 50L300 125C332 205 312 342 200 345C88 342 68 205 100 125Z';
const CORPS_CHAT = 'M128 384C104 290 144 205 200 205C256 205 296 290 272 384Z';
const TETE_GRAND_CHAT = ovale(200, 142, 108, 88);
const QUEUE_CHAT = 'M256 350C350 350 366 262 324 216C318 192 350 182 362 206C402 276 372 392 262 384Z';
const DOS_ELEPHANT = 'M96 150C130 96 210 84 276 104C340 118 364 170 360 230L356 356L292 356L288 284Q232 304 176 284L172 356L108 356L100 250Z';
const TROMPE = 'M58 150C24 200 16 266 26 330Q36 356 60 342L56 324C52 276 74 238 106 214Z';
const TAPIS = 'M176 92Q246 84 312 120L318 244Q246 268 172 246Z';
const OREILLE = 'M112 126C170 100 206 150 188 208C176 252 134 246 116 212Z';
const POISSON_ROYAL = 'M34 200C70 100 200 84 286 176L286 224C200 316 70 300 34 200Z';
const QUEUE_ROYALE = 'M272 200C310 130 350 96 386 92C364 160 364 240 386 308C350 304 310 270 272 200Z';
const AILE_HAUTE = 'M196 190C172 90 90 20 30 60C-6 112 46 226 196 214Z';
const AILE_BASSE = 'M196 210C104 210 42 254 66 316C92 372 184 336 198 240Z';

ajouterCategorie('mosaiques', 'Expert : mosaïques', 'hibou-mosaique', [
  grandDessin('hibou-mosaique', 'Hibou', () => [
    ...fondMotif(triangles(58), ['nuit', 'marine', 'lavande', 'indigo', 'azur']),
    zone('citron', ovale(346, 52, 34)), zone('jaune', ovale(336, 44, 8)), zone('jaune', ovale(356, 62, 10)),
    zone('brun', 'M0 346Q200 328 400 348L400 376Q200 356 0 374Z'), ...[[30, 340, -30], [70, 366, 40], [330, 340, -150], [372, 368, 30]].flatMap(([x, y, a]) => feuilleDouble(x, y, 52, a, 'vert', 'pomme')),
    ...mosaique('M156 325L244 325L232 398L168 398Z', [156, 325, 88, 74], rayures(15), ['caramel', 'miel', 'brun']),
    ...mosaique(CORPS_HIBOU, [76, 50, 248, 296], ecailles(30), ['caramel', 'miel', 'orange', 'abricot', 'brique']),
    ...mosaique(ovale(200, 272, 64, 68), [136, 204, 128, 136], ecailles(25), ['creme', 'sable', 'chair', 'jaune']),
    ...mosaique(AILE_HIBOU, [50, 172, 96, 166], ecailles(24), ['turquoise', 'petrole', 'menthe', 'emeraude']),
    ...mosaique(retourner(AILE_HIBOU), [254, 172, 96, 166], ecailles(24), ['turquoise', 'petrole', 'menthe', 'emeraude']),
    ...[152, 248].flatMap(x => [zone('brun', ovale(x, 144, 52)), ...tour(14, (a, i) => zone(cycle(['corail', 'citron'], i), secteur(x, 144, 34, 49, a, a + 25.7))), zone('jaune', ovale(x, 144, 34)), ...tour(10, (a, i) => zone(cycle(['orange', 'rouge'], i), petale(x, 144, 18, 33, 7, a)))]),
    ...mosaique('M200 84L222 112L200 150L178 112Z', [178, 84, 44, 66], losanges(22), ['violet', 'rose', 'lilas']), zone('orange', 'M184 162L216 162L200 204Z'),
    ...paire('orange', 168, 346, 22, 11)
  ], {yeux: [[152, 144, 12, 18], [248, 144, 12, 18]], traits: 'M162 340V352M174 340V352M226 340V352M238 340V352'}),

  grandDessin('chat-mosaique', 'Chat', () => [
    ...mosaique(rect(0, 0, 400, 306), [0, 0, 400, 306], fleurons(66), ['glacier', 'azur', 'ciel', 'menthe', 'turquoise', 'jaune']),
    ...mosaique(rect(0, 306, 400, 94), [0, 306, 400, 94], losanges(50), ['caramel', 'miel', 'brun', 'sable']),
    ...mosaique(QUEUE_CHAT, [250, 184, 140, 210], bandes(17), ['orange', 'jaune', 'rouge', 'saumon']),
    ...mosaique(CORPS_CHAT, [112, 205, 176, 180], losanges(32), ['orange', 'corail', 'jaune', 'abricot', 'miel']),
    ...mosaique(ovale(200, 326, 42, 54), [158, 272, 84, 108], ecailles(21), ['creme', 'rose', 'lilas', 'chair']),
    ...paire('orange', 162, 384, 34, 16),
    ...miroir('rouge', 'M104 130L98 24L186 74Z'), ...miroir('rose', 'M118 104L112 50L156 78Z'), ...miroir('framboise', 'M122 92L119 64L141 78Z'),
    ...mosaique(TETE_GRAND_CHAT, [92, 54, 216, 176], triangles(40), ['orange', 'jaune', 'corail', 'abricot', 'miel', 'saumon']),
    zone('violet', 'M200 56L222 84L200 116L178 84Z'), zone('lilas', 'M200 68L213 85L200 104L187 85Z'), ...tour(8, a => zone('citron', petale(200, 86, 0, 11, 4, a))),
    ...[158, 242].flatMap(x => [zone('petrole', ovale(x, 144, 32, 28)), ...tour(12, (a, i) => zone(cycle(['anis', 'vert'], i), secteur(x, 144, 14, 25, a, a + 30)))]),
    zone('creme', ovale(180, 188, 24, 20)), zone('creme', ovale(220, 188, 24, 20)), zone('framboise', 'M184 168Q200 160 216 168Q212 182 200 186Q188 182 184 168Z'),
    ...mosaique('M136 220Q200 262 264 220L270 242Q200 288 130 242Z', [128, 218, 144, 64], rayures(16), ['bleu', 'cyan', 'indigo']), zone('jaune', ovale(200, 268, 17)), zone('moutarde', ovale(200, 268, 8)),
    ...mosaique(ovale(54, 352, 38), [16, 314, 76, 76], bandes(13), ['bonbon', 'lilas', 'violet', 'rose'])
  ], {yeux: [[158, 144, 10, 14], [242, 144, 10, 14]], traits: 'M200 186V194M200 194Q190 206 178 198M200 194Q210 206 222 198M150 182L98 174M150 190L98 194M250 182L302 174M250 190L302 194M152 378V390M168 378V390M232 378V390M248 378V390'}),

  grandDessin('elephant-mosaique', 'Éléphant royal', () => [
    ...mosaique(rect(0, 0, 400, 330), [0, 0, 400, 330], ecailles(62), ['abricot', 'saumon', 'jaune', 'chair', 'corail']),
    ...mosaique(rect(0, 330, 400, 70), [0, 330, 400, 70], triangles(44), ['pomme', 'vert', 'anis', 'olive']),
    zone('ardoise', 'M350 170C384 190 388 240 380 280L370 278C374 240 368 210 346 200Z'),
    ...mosaique(DOS_ELEPHANT, [94, 88, 270, 270], hexagones(38), ['azur', 'ciel', 'nuit', 'glacier', 'lavande']),
    ...[[108, 172], [292, 356]].flatMap(([a, b]) => serie(3, i => serie(4, j => zone(cycle(['jaune', 'rouge', 'turquoise'], i + j), rect(a + j * 16, 312 + i * 11, 16, 11))))),
    ...[116, 132, 148, 164, 300, 316, 332, 348].map(x => zone('creme', ovale(x, 352, 7, 6))),
    ...mosaique(TAPIS, [170, 84, 150, 180], fleurons(44), ['framboise', 'jaune', 'orange', 'citron', 'corail', 'turquoise']),
    ...serie(9, i => [zone(cycle(['jaune', 'violet'], i), poly(173 + i * 16, 244 + 16 * Math.sin(i / 8 * Math.PI) | 0, 189 + i * 16, 244 + 16 * Math.sin((i + 1) / 8 * Math.PI) | 0, 181 + i * 16, 268 + 14 * Math.sin((i + .5) / 8 * Math.PI) | 0)), zone('rouge', ovale(181 + i * 16, 276 + 14 * Math.sin((i + .5) / 8 * Math.PI), 6))]),
    ...mosaique(ovale(102, 170, 66, 62), [36, 108, 132, 124], hexagones(32), ['nuit', 'azur', 'ciel', 'lavande']),
    ...mosaique(TROMPE, [14, 150, 94, 200], bandes(16), ['azur', 'ciel', 'nuit', 'glacier']),
    zone('creme', 'M74 220C70 256 50 268 34 262C56 250 56 232 58 212Z'),
    ...mosaique(OREILLE, [110, 112, 84, 134], ecailles(27), ['rose', 'bonbon', 'lilas', 'violet']),
    zone('framboise', 'M52 136Q90 90 140 112L132 128Q92 112 62 148Z'), ...serie(5, i => zone(cycle(['jaune', 'cyan'], i), ovale(64 + i * 17, 129 - 12 * Math.sin(i / 4 * Math.PI), 6))), zone('vert', petale(90, 140, 0, 26, 9, 90)), ...tour(8, (a, i) => zone(cycle(['rouge', 'orange'], i), petale(88, 138, 4, 17, 6, a))), zone('jaune', ovale(88, 138, 6)),
    ...tour(9, (a, i) => zone(cycle(['rouge', 'citron', 'emeraude'], i), petale(246, 86, 0, 50, 12, -170 + i * 20))), zone('orange', rect(218, 80, 56, 14, 5))
  ], {yeux: [[74, 178, 7, 11]]}),

  grandDessin('tortue-mosaique', 'Tortue', () => [
    ...fondMotif(ecailles(56), ['azur', 'cyan', 'ciel', 'turquoise', 'glacier']),
    ...[['M126 122C80 60 40 60 20 86C20 130 70 160 106 170Z', [18, 58, 110, 114]], ['M110 262C60 280 40 320 52 352C90 356 130 320 142 292Z', [40, 260, 104, 98]]].flatMap(([t, [x, y, l, h]]) => [...mosaique(t, [x, y, l, h], ecailles(25), VERTS), ...mosaique(retourner(t), [400 - x - l, y, l, h], ecailles(25), VERTS)]),
    ...mosaique(ovale(200, 54, 38, 48), [162, 6, 76, 96], hexagones(25), ['pomme', 'anis', 'vert', 'olive']), zone('vert', 'M188 320L200 384L212 320Z'),
    zone('brun', ovale(200, 208, 126)), ...tour(24, (a, i) => zone(cycle(['caramel', 'jaune', 'orange'], i), secteur(200, 208, 104, 124, a, a + 15))),
    ...tour(12, (a, i) => zone(cycle(['brique', 'miel'], i), secteur(200, 208, 66, 104, a, a + 30))), ...tour(12, (a, i) => zone(cycle(['corail', 'citron'], i), petale(200, 208, 68, 102, 12, a + 15))),
    ...tour(12, (a, i) => { const p = polaire(200, 208, 95, a); return zone(cycle(['cyan', 'bonbon'], i), ovale(p.x, p.y, 6)); }),
    ...tour(6, (a, i) => zone(cycle(['rouge', 'abricot', 'violet'], i), secteur(200, 208, 26, 66, a, a + 60))), ...tour(6, (a, i) => { const p = polaire(200, 208, 47, a + 30); return [zone('creme', ovale(p.x, p.y, 11)), zone(cycle(['emeraude', 'bleu'], i), ovale(p.x, p.y, 5.5))]; }),
    zone('jaune', etoile(200, 208, 28, 8, .7)), zone('framboise', ovale(200, 208, 11)),
    ...[[40, 220, 15], [364, 214, 16], [30, 380, 12], [350, 30, 13], [70, 26, 11]].map(([x, y, r]) => zone('perle', ovale(x, y, r)))
  ], {yeux: [[182, 38, 6, 9], [218, 38, 6, 9]], traits: 'M190 20Q200 26 210 20'}),

  grandDessin('poisson-mosaique', 'Poisson royal', () => [
    ...fondMotif(hexagones(60), ['marine', 'nuit', 'bleu', 'petrole', 'indigo']),
    ...mosaique(QUEUE_ROYALE, [270, 90, 118, 220], bandes(18), ['rouge', 'orange', 'jaune', 'corail', 'framboise']), ...[-40, -20, 0, 20, 40].map((a, i) => zone(cycle(['citron', 'saumon'], i), petale(280, 200, 20, 104, 9, a))),
    ...mosaique('M110 122Q160 20 262 60Q236 100 250 144L150 130Z', [108, 40, 156, 106], rayures(17), ['violet', 'lilas', 'bonbon', 'rose']), ...mosaique('M130 274Q160 372 226 356Q214 310 236 262Z', [128, 260, 110, 104], rayures(17), ['violet', 'lilas', 'bonbon', 'rose']),
    ...mosaique(POISSON_ROYAL, [34, 100, 254, 200], ecailles(27), ['orange', 'jaune', 'corail', 'citron', 'miel', 'rouge']),
    ...mosaique('M34 200C46 160 74 134 104 120Q140 200 104 280C74 266 46 240 34 200Z', [30, 118, 96, 164], triangles(34), ['turquoise', 'menthe', 'emeraude', 'cyan']),
    zone('jaune', ovale(82, 178, 25)), ...tour(12, (a, i) => zone(cycle(['rouge', 'creme'], i), secteur(82, 178, 15, 24, a, a + 30))),
    zone('framboise', 'M30 206Q46 196 62 212Q50 230 38 222Z'),
    ...mosaique('M150 196Q214 160 230 200Q216 246 150 212Z', [148, 172, 84, 62], rayures(14), ['violet', 'rose', 'framboise']),
    ...[[30, 60, 15], [58, 92, 10], [40, 120, 7], [330, 50, 12], [350, 350, 14], [60, 320, 12], [90, 350, 8]].map(([x, y, r]) => zone('glacier', ovale(x, y, r))), algue(20, 400, 110, 'emeraude'), algue(290, 400, 90, 'vert'), ...corail(336, 400, 60, 'saumon')
  ], {yeux: [[82, 178, 8, 14]]}),

  grandDessin('papillon-mosaique', 'Papillon', () => [
    ...fondMotif(losanges(66), ['menthe', 'anis', 'glacier', 'citron']),
    ...[[AILE_HAUTE, [14, 42, 184, 174], hexagones(33), ['bleu', 'cyan', 'indigo', 'azur', 'violet']], [AILE_BASSE, [56, 208, 144, 148], ecailles(27), ['orange', 'jaune', 'corail', 'rouge', 'saumon']]].flatMap(([t, [x, y, l, h], m, c]) => [...mosaique(t, [x, y, l, h], m, c), ...mosaique(retourner(t), [400 - x - l, y, l, h], m, c)]),
    ...[[84, 108, 32], [122, 278, 27]].flatMap(([x, y, r]) => [x, 400 - x].flatMap(cx => [zone('brun', ovale(cx, y, r)), ...tour(10, (a, i) => zone(cycle(['jaune', 'bonbon'], i), secteur(cx, y, r * .55, r * .92, a, a + 36))), zone('creme', ovale(cx, y, r * .5)), zone('framboise', ovale(cx, y, r * .26))])),
    ...mosaique(ovale(200, 220, 17, 84), [182, 136, 36, 168], bandes(14), ['brun', 'miel', 'caramel', 'moutarde']), zone('brun', ovale(200, 126, 24)),
    ...paire('rouge', 146, 44, 10), ...fleur('rose', 'jaune', 40, 366, 13), ...fleur('violet', 'citron', 96, 378, 11), ...fleur('corail', 'jaune', 200, 366, 14), ...fleur('violet', 'citron', 304, 378, 11), ...fleur('rose', 'jaune', 360, 366, 13)
  ], {yeux: [[191, 122, 5], [209, 122, 5]], traits: 'M190 104Q180 62 154 48M210 104Q220 62 246 48M192 134Q200 141 208 134'}),

  grandDessin('baleine-mosaique', 'Baleine', () => [
    ...mosaique(rect(0, 0, 400, 236), [0, 0, 400, 236], carreaux(50), ['chair', 'rose', 'abricot', 'lilas', 'citron']), ...soleil(340, 62, 28), zone('perle', nuage(80, 74, .9)),
    ...mosaique(vagues(226), [0, 210, 400, 190], ecailles(46), ['turquoise', 'cyan', 'menthe', 'petrole', 'emeraude']),
    ...[-44, -22, 0, 22, 44].map((a, i) => zone(cycle(['azur', 'glacier'], i), petale(165, 130, 4, 84, 15, a - 90))),
    ...mosaique(CORPS_BALEINE, [46, 118, 356, 200], hexagones(31), ['bleu', 'marine', 'azur', 'indigo', 'nuit', 'violet']),
    ...mosaique('M50 266Q110 244 200 280Q262 300 318 270Q270 316 190 316C110 316 62 300 50 266Z', [48, 248, 272, 70], rayures(16), ['perle', 'creme', 'rose', 'lilas']),
    ...mosaique('M166 246Q222 256 230 320Q176 318 154 280Z', [152, 244, 80, 78], bandes(14), ['jaune', 'orange', 'corail']), zone('bonbon', ovale(80, 244, 12, 8)), zone('perle', ovale(100, 214, 19)),
    ...petitPoisson(60, 356, 20, 'orange', 'citron'), ...petitPoisson(150, 372, 17, 'bonbon', 'creme', -1), ...petitPoisson(250, 358, 19, 'jaune', 'rouge'), ...petitPoisson(340, 370, 20, 'framboise', 'rose', -1)
  ], {yeux: [[102, 214, 9]]}),

  grandDessin('dragon-mosaique', 'Dragon', () => [
    ...mosaique(rect(0, 0, 400, 340), [0, 0, 400, 340], triangles(68), ['citron', 'abricot', 'jaune', 'chair', 'saumon']), ...mosaique(rect(0, 336, 400, 64), [0, 336, 400, 64], briques(44, 21), ['gris', 'ardoise', 'taupe', 'perle']),
    ...mosaique('M210 200C220 110 300 50 384 60C364 100 370 130 390 160C350 150 330 170 330 200C300 180 270 200 250 230Z', [208, 58, 184, 174], losanges(35), ['framboise', 'bonbon', 'prune', 'rose', 'violet']),
    ...[[176, 184, -110], [206, 174, -95], [240, 178, -80], [268, 200, -60], [290, 240, -40], [316, 270, -60], [346, 268, -80]].flatMap(([x, y, a], i) => [zone('orange', petale(x, y + 8, 0, 38, 16, a)), zone(cycle(['citron', 'rouge'], i), petale(x, y + 8, 12, 30, 7, a))]), zone('rouge', poly(364, 276, 396, 236, 392, 290)),
    ...mosaique(CORPS_DRAGON, [108, 170, 272, 198], ecailles(27), ['vert', 'emeraude', 'pomme', 'turquoise', 'sapin', 'anis']),
    ...mosaique('M150 220C120 260 120 320 150 340L200 340C170 310 170 250 184 210Z', [120, 208, 82, 134], bandes(15), ['jaune', 'miel', 'citron', 'moutarde']),
    zone('sable', petale(150, 100, 0, 60, 13, -60)), zone('miel', petale(120, 96, 0, 56, 13, -100)),
    ...mosaique('M170 236C196 190 190 130 160 98C130 76 90 92 84 124L44 140Q26 154 40 170Q70 186 110 176C124 200 120 230 130 250Z', [32, 84, 158, 168], hexagones(27), ['pomme', 'vert', 'anis', 'emeraude']), zone('perle', ovale(112, 122, 17)),
    ...[['rouge', 66, 150], ['orange', 58, 170], ['jaune', 44, 160]].map(([c, t, a]) => zone(c, petale(40, 164, 0, t, 16, a - 40))),
    zone('sapin', 'M168 262L130 280L122 296L136 294L176 284Z'), ...[142, 158, 172, 256, 272, 286].map(x => zone('creme', ovale(x, 364, 7))),
    ...serie(14, i => zone(cycle(['jaune', 'moutarde', 'cyan', 'rouge'], i), ovale(306 + (i % 5) * 20, 390 - Math.floor(i / 5) * 13, 12, 8)))
  ], {yeux: [[112, 122, 7, 12]], traits: 'M48 150V154'}),

  grandDessin('trex-mosaique', 'T-rex', () => [
    ...mosaique(rect(0, 0, 400, 320), [0, 0, 400, 320], hexagones(66), ['ciel', 'glacier', 'lilas', 'lavande']), zone('jaune', ovale(330, 70, 40)), ...tour(14, (a, i) => zone(cycle(['orange', 'corail'], i), petale(330, 70, 42, 66, 9, a))),
    ...volcan(300, 330, 170), ...mosaique(rect(0, 316, 400, 84), [0, 316, 400, 84], ecailles(44), ['sable', 'miel', 'abricot', 'moutarde']), ...palmier(30, 340, 180),
    ...mosaique(CORPS_TREX, [66, 50, 308, 308], triangles(33), ['violet', 'indigo', 'lavande', 'prune', 'lilas', 'nuit']),
    ...mosaique('M150 172C120 210 100 260 150 312L196 312C176 262 180 220 196 176Z', [112, 170, 88, 144], bandes(14), ['citron', 'jaune', 'anis', 'pomme']),
    zone('rouge', 'M84 126L142 131L88 140Z'), ...serie(4, i => zone('creme', poly(84 + i * 14, 124 + i, 95 + i * 14, 125 + i, 90 + i * 14, 135))), zone('jaune', ovale(130, 82, 18)),
    ...serie(8, i => { const p = [[176, 50], [200, 62], [216, 86], [222, 114], [228, 146], [244, 172], [268, 190], [298, 200]][i]; return zone(cycle(['orange', 'framboise'], i), petale(p[0] - 16, p[1] + 8, 0, 34, 13, [-70, -45, -20, 0, -15, -45, -60, -75][i])); }),
    zone('indigo', 'M158 196L112 200L104 216L120 212L162 218Z'), ...[142, 158, 174, 220, 236, 252].map(x => zone('creme', poly(x, 356, x + 14, 356, x + 7, 344))),
    ...fougere(350, 396, 64), ...fougere(80, 398, 48), ...fleur('bonbon', 'jaune', 290, 382, 12)
  ], {yeux: [[130, 82, 8, 13]], traits: 'M116 62Q132 54 146 64'}),

  grandDessin('paon-mosaique', 'Paon royal', () => [
    ...fondMotif(losanges(72), ['indigo', 'marine', 'violet', 'nuit']), ...mosaique(colline(346, 20), [0, 326, 400, 74], triangles(40), ['olive', 'vert', 'pomme', 'anis']),
    ...serie(15, i => zone(cycle(['emeraude', 'petrole', 'turquoise'], i), petale(200, 290, 40, 284, 54, -187 + i * 13.86))),
    ...serie(15, i => { const p = polaire(200, 290, 222, -187 + i * 13.86); return [zone('jaune', ovale(p.x, p.y, 23)), zone('orange', ovale(p.x, p.y, 17)), zone(cycle(['cyan', 'bonbon'], i), ovale(p.x, p.y, 11))]; }),
    ...serie(14, i => zone(cycle(['pomme', 'menthe'], i), petale(200, 290, 40, 190, 34, -180 + i * 13.86))), ...serie(14, i => { const p = polaire(200, 290, 150, -180 + i * 13.86); return [zone('violet', ovale(p.x, p.y, 13)), zone('citron', ovale(p.x, p.y, 6.5))]; }),
    ...serie(11, i => zone(cycle(['azur', 'glacier', 'ciel'], i), petale(200, 290, 30, 122, 27, -180 + i * 18))),
    ...[180, 211].map(x => zone('orange', rect(x, 356, 9, 34))),
    ...mosaique('M176 150C176 215 140 250 140 300C140 350 170 370 200 370C230 370 260 350 260 300C260 250 224 215 224 150Z', [138, 148, 124, 224], ecailles(23), ['bleu', 'marine', 'cyan', 'azur', 'indigo']),
    ...[-30, -15, 0, 15, 30].flatMap((a, i) => { const p = polaire(200, 125, 68, a - 90); return [zone('turquoise', petale(200, 125, 20, 64, 5, a - 90)), zone(cycle(['framboise', 'jaune'], i), ovale(p.x, p.y, 7))]; }),
    zone('bleu', ovale(200, 140, 34)), ...paire('perle', 186, 134, 12, 14), zone('orange', poly(189, 150, 211, 150, 200, 173))
  ], {yeux: [[187, 135, 5], [213, 135, 5]]})
]);
