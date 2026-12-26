const CORPS_DRAGON = 'M150 200C190 170 262 180 280 230C290 270 330 300 372 270C380 320 330 344 290 336L292 366L250 366L240 340L180 340L176 366L134 366L140 320C110 290 120 240 150 200Z';
const QUEUE_SIRENE = 'M158 232C150 300 180 340 168 372C140 372 120 384 112 398L200 386L256 398C246 380 226 372 206 370C236 330 246 290 242 232Z';
const COQUE = 'M50 252L90 262L320 262L364 236Q356 330 300 346L120 346Q64 330 50 252Z';
const POTIRON = ovale(200, 230, 118, 88);
const ROBE_MAGE = 'M150 200L250 200Q290 300 306 384L94 384Q110 300 150 200Z';

/** Tour crénelée à toit pointu. */
const tourelle = (x, y, l, bas, mur, toit) => [zone(mur, rect(x, y, l, bas - y)), zone(toit, poly(x - 8, y, x + l / 2, y - l * 1.25, x + l + 8, y)), zone('azur', rect(x + l / 2 - 7, y + 18, 14, 24, 7))];

/** Grand sucre d'orge rayé. */
const sucreOrge = (x, couleur) => {
  const canne = `M${x} 372L${x} 250Q${x} 222 ${x + 24} 222Q${x + 48} 222 ${x + 48} 250L${x + 32} 250Q${x + 32} 238 ${x + 24} 238Q${x + 16} 238 ${x + 16} 250L${x + 16} 372Z`;
  return [zone('perle', canne), ...serie(6, i => zone(couleur, poly(x - 4, 240 + i * 24, x + 52, 226 + i * 24, x + 52, 237 + i * 24, x - 4, 251 + i * 24), canne))];
};

ajouterCategorie('contes', 'Contes et magie', 'licorne', [
  dessin('chateau', 'Château', [
    zone('ciel', FOND), ...soleil(50, 50, 20), zone('perle', nuage(350, 70, .7)), zone('perle', nuage(60, 150, .6)), zone('lavande', poly(0, 280, 70, 190, 140, 270, 280, 270, 340, 200, 400, 270, 400, 320, 0, 320)), zone('pomme', colline(300)),
    ...tourelle(174, 130, 52, 300, 'creme', 'bonbon'), ...tourelle(116, 180, 44, 320, 'rose', 'violet'), ...tourelle(240, 180, 44, 320, 'rose', 'violet'), ...tourelle(66, 220, 42, 340, 'creme', 'bonbon'), ...tourelle(292, 220, 42, 340, 'creme', 'bonbon'),
    zone('rose', rect(100, 262, 200, 80)), ...serie(7, i => zone('creme', rect(100 + i * 30, 246, 20, 18))), zone('brun', 'M172 342L172 304Q200 270 228 304L228 342Z'), ...[182, 198, 214].map(x => zone('miel', rect(x - 3, 290, 6, 52), 'M172 342L172 304Q200 270 228 304L228 342Z')), ...[120, 256].map(x => zone('azur', rect(x, 282, 24, 30, 12))),
    ...[[200, 65], [138, 125], [262, 125], [87, 167], [313, 167]].map(([x, y]) => zone('jaune', poly(x, y - 24, x + 24, y - 15, x, y - 6))),
    zone('azur', 'M0 342L400 342L400 372L0 372Z'), zone('caramel', poly(172, 342, 228, 342, 240, 372, 160, 372)), zone('sable', poly(160, 372, 240, 372, 262, 400, 138, 400)), zone('vert', poly(0, 372, 160, 372, 138, 400, 0, 400)), zone('vert', poly(240, 372, 400, 372, 400, 400, 262, 400)),
    ...arbre(34, 350, 60), ...arbre(366, 350, 60), ...fleur('bonbon', 'jaune', 60, 386, 7), ...fleur('orange', 'citron', 330, 386, 7)
  ], {traits: 'M200 65V40M138 125V100M262 125V100M87 167V142M313 167V142'}),

  dessin('licorne', 'Licorne', [
    zone('lavande', FOND), ...['rouge', 'orange', 'jaune', 'vert', 'azur'].map((c, i) => zone(c, secteur(60, 320, 270 - i * 20, 290 - i * 20, -90, 0))), ...etoiles([50, 50, 15], [360, 60, 13], [40, 130, 10], [370, 150, 10]),
    zone('perle', nuage(60, 390, 1.5)), zone('perle', nuage(350, 392, 1.3)),
    ...[[262, 110, 'bonbon'], [280, 150, 'violet'], [292, 195, 'turquoise'], [298, 245, 'bonbon'], [300, 300, 'violet']].map(([x, y, c]) => zone(c, ovale(x, y, 38, 30, 40))),
    zone('creme', 'M190 90C240 90 268 130 272 190C280 270 310 330 330 400L150 400C170 350 176 320 172 280C140 290 100 290 84 262C76 240 90 224 110 214C130 180 140 100 190 90Z'),
    zone('creme', 'M208 96L226 44L246 100Z'), zone('rose', 'M216 92L226 62L237 94Z'),
    zone('jaune', 'M164 108L128 14L190 90Z'), ...[['orange', 34], ['orange', 58], ['orange', 82]].map(([c, y]) => zone(c, poly(110, y, 210, y - 14, 210, y - 2, 110, y + 12), 'M164 108L128 14L190 90Z')),
    ...[[200, 92, 'violet', 20], [180, 118, 'turquoise', 60], [218, 118, 'bonbon', 40]].map(([x, y, c, a]) => zone(c, ovale(x, y, 27, 15, a))),
    zone('rose', ovale(108, 250, 24, 26, 20)), zone('rose', ovale(172, 238, 17, 12)),
    zone('bonbon', 'M176 300Q230 330 288 296L294 314Q234 350 174 318Z'), zone('jaune', ovale(232, 332, 15)), 
    ...fleur('rouge', 'jaune', 250, 90, 10), ...fleur('orange', 'citron', 274, 230, 9), zone('citron', etoile(226, 376, 16)), zone('citron', etoile(270, 368, 11))
  ], {yeux: [[168, 190, 11]], traits: 'M96 246V252M96 272Q116 282 134 272M152 176L144 170M160 170L154 162'}),

  dessin('dragon', 'Dragon', [
    zone('citron', FOND), zone('corail', nuage(330, 60, .7)), zone('ardoise', poly(0, 340, 60, 200, 110, 300, 170, 180, 250, 320, 330, 190, 400, 330)), zone('pomme', colline(335)),
    zone('prune', 'M210 200C220 110 300 60 384 70C364 100 370 130 390 160C350 150 330 170 330 200C300 180 270 200 250 230Z'), ...[['bonbon', 'M214 200C230 120 300 74 370 78L300 130Z'], ['rose', 'M222 208L306 136L372 146C346 150 326 164 324 188Z']].map(([c, t]) => zone(c, t)),
    ...[[176, 184, -110], [206, 174, -95], [240, 178, -80], [268, 200, -60], [290, 240, -40], [316, 270, -60], [346, 268, -80]].map(([x, y, a]) => zone('orange', petale(x, y + 8, 0, 34, 14, a))), zone('orange', poly(364, 276, 396, 236, 392, 290)),
    zone('vert', CORPS_DRAGON), zone('citron', 'M150 220C120 260 120 320 150 340L200 340C170 310 170 250 184 210Z'), ...[236, 260, 284, 308].map(y => zone('jaune', rect(110, y, 90, 10), 'M150 220C120 260 120 320 150 340L200 340C170 310 170 250 184 210Z')),
    ...[[230, 220, 11], [256, 246, 13], [228, 270, 10], [262, 290, 12], [300, 306, 10], [230, 310, 9], [336, 304, 8]].map(([x, y, r]) => zone('sapin', ovale(x, y, r))),
    zone('sable', petale(150, 100, 0, 56, 12, -60)), zone('sable', petale(120, 96, 0, 52, 12, -100)), zone('vert', 'M170 236C196 190 190 130 160 98C130 76 90 92 84 124L44 140Q26 154 40 170Q70 186 110 176C124 200 120 230 130 250Z'), zone('rose', ovale(124, 156, 11, 8)),
    ...[[34, 156, 200, 'rouge', 64], [34, 158, 180, 'orange', 60], [36, 158, 165, 'jaune', 42]].map(([x, y, a, c, t]) => zone(c, petale(x + 6, y + 4, 0, t, 18, 180 - (a - 180) - 60))),
    zone('vert', 'M168 262L130 280L122 296L136 294L176 284Z'), ...[142, 158, 172, 256, 272, 286].map(x => zone('creme', ovale(x, 364, 7))),
    ...[[330, 380, 'jaune'], [350, 386, 'miel'], [370, 378, 'jaune'], [310, 388, 'miel'], [346, 370, 'jaune']].map(([x, y, c]) => zone(c, ovale(x, y, 14, 9))), zone('rouge', etoile(390, 366, 12, 6, .7))
  ], {yeux: [[112, 122, 7, 13]], traits: 'M48 150V154'}),

  dessin('sirene', 'Sirène', [
    zone('azur', FOND), zone('ciel', poly(140, 0, 220, 0, 300, 330, 80, 330)), zone('sable', colline(365)), algue(30, 385, 140), algue(66, 390, 90, 'sapin'), algue(372, 386, 150), ...corail(330, 388, 80, 'bonbon'),
    zone('orange', 'M200 50C120 50 118 120 110 170C104 210 84 230 92 262C120 256 140 240 146 200L254 200C262 240 284 256 310 260C312 230 294 210 290 170C284 120 280 50 200 50Z'),
    ...miroir('abricot', 'M164 178C130 200 118 240 126 268L142 266C140 240 150 222 172 214Z'), zone('abricot', rect(188, 146, 24, 32)), zone('abricot', 'M164 178Q200 160 236 178L232 240L168 240Z'), ...miroir('bonbon', 'M168 192Q184 180 199 194Q198 216 184 216Q168 214 168 192Z'),
    zone('turquoise', QUEUE_SIRENE), ...serie(5, j => serie(5, i => zone(cycle(['menthe', 'vert'], i + j), ovale(152 + i * 23 + (j % 2) * 11, 252 + j * 24, 11), QUEUE_SIRENE))),
    zone('violet', 'M150 232Q200 256 250 232L250 244Q200 270 150 244Z'), zone('prune', 'M182 366C150 350 112 360 100 392C130 398 160 392 182 380Z'), zone('prune', 'M196 366C226 348 266 360 278 392C246 398 216 392 196 380Z'),
    zone('abricot', ovale(200, 116, 46, 44)), zone('orange', 'M152 116C150 70 180 64 200 66C224 64 250 72 248 116C232 104 224 88 214 82C196 98 170 100 152 116Z'), ...paire('rose', 172, 132, 9, 6),
    zone('jaune', 'M172 66L166 38L184 52L200 30L216 52L234 38L228 66Z'), zone('rouge', ovale(200, 56, 5)), ...fleur('bonbon', 'citron', 250, 90, 9),
    ...petitPoisson(60, 110, 22, 'jaune', 'corail'), ...petitPoisson(340, 130, 22, 'violet', 'citron', -1), ...petitPoisson(330, 300, 17, 'rouge', 'creme'), ...bulles([110, 40, 12], [90, 60, 8], [300, 50, 14], [320, 80, 8], [50, 190, 9]), zone('citron', etoile(300, 384, 14))
  ], {yeux: [[184, 118, 6], [216, 118, 6]], traits: 'M190 136Q200 146 210 136'}),

  dessin('bateau-pirate', 'Bateau pirate', [
    zone('abricot', FOND), zone('jaune', ovale(330, 90, 40)), zone('corail', nuage(70, 60, .8)), zone('corail', nuage(330, 100, .7)), zone('azur', vagues(270)),
    ...[130, 210, 290].map((x, i) => zone('brun', rect(x - 4, 40 + (i === 1 ? -20 : 10), 8, 220))),
    ...[[130, 80, 70, 66], [210, 50, 86, 80], [210, 146, 100, 80], [130, 158, 80, 70], [290, 100, 66, 70]].flatMap(([x, y, l, h], k) => { const t = `M${x - l / 2} ${y}L${x + l / 2} ${y}Q${x + l / 2 + 14} ${y + h / 2} ${x + l / 2} ${y + h}Q${x} ${y + h - 14} ${x - l / 2} ${y + h}Q${x - l / 2 + 14} ${y + h / 2} ${x - l / 2} ${y}Z`; return [zone('creme', t), ...(k === 2 ? [] : [zone('rouge', rect(x - l, y + h * .22, l * 2, h * .18), t), zone('rouge', rect(x - l, y + h * .6, l * 2, h * .18), t)])]; }),
    zone('ardoise', ovale(210, 180, 21, 19)), zone('ardoise', rect(199, 192, 22, 15, 4)), 
    zone('ardoise', 'M214 20L262 24Q254 36 264 46L214 44Z'), zone('miel', rect(192, 34, 36, 14, 3)),
    zone('miel', rect(290, 208, 74, 40, 4)), ...[302, 328].map(x => zone('citron', rect(x, 218, 18, 18, 4))),
    zone('caramel', COQUE), zone('miel', rect(0, 262, 400, 13), COQUE), zone('brun', rect(0, 304, 400, 11), COQUE), ...serie(5, i => [zone('rouge', rect(112 + i * 40, 280, 22, 20, 3)), zone('ardoise', ovale(123 + i * 40, 290, 6))]),
    zone('caramel', poly(56, 256, 8, 222, 12, 214, 72, 250)), zone('jaune', ovale(330, 290, 11)),
    zone('turquoise', vagues(330)), zone('azur', vagues(360)), zone('ardoise', 'M30 350Q44 312 76 318Q64 332 70 352Z'), ...petitPoisson(330, 380, 16, 'orange', 'citron'), ...petitPoisson(150, 384, 15, 'bonbon', 'citron', -1), zone('sable', 'M330 270Q350 246 400 250L400 276Z'), ...[-150, -100, -50].map(a => zone('vert', petale(376, 230, 0, 30, 9, a))), zone('brun', rect(373, 230, 6, 24))
  ], {yeux: [[203, 180, 4], [217, 180, 4]], traits: 'M206 196V206M214 196V206'}),

  dessin('coffre', 'Coffre au trésor', [
    zone('marine', FOND), ...tour(14, (a, i) => i % 2 ? [zone('nuit', poly(200, 210, polaire(200, 210, 320, a - 12).x, polaire(200, 210, 320, a - 12).y, polaire(200, 210, 320, a + 12).x, polaire(200, 210, 320, a + 12).y))] : []), zone('sable', colline(330)),
    zone('brun', 'M70 190Q70 70 200 66Q330 70 330 190Z'), zone('caramel', 'M90 186Q90 92 200 88Q310 92 310 186Z'), ...[120, 256].map(x => zone('jaune', rect(x, 66, 24, 126), 'M70 190Q70 70 200 66Q330 70 330 190Z')),
    ...serie(2, j => serie(9 - j, i => zone(cycle(['jaune', 'miel', 'citron'], i + j), ovale(84 + j * 14 + i * 29, 214 - j * 20, 17, 13)))),
    zone('rouge', poly(140, 176, 156, 160, 180, 160, 196, 176, 168, 206)), zone('corail', poly(156, 160, 180, 160, 168, 206)), zone('turquoise', poly(220, 172, 236, 154, 262, 154, 278, 172, 249, 204)), zone('menthe', poly(236, 154, 262, 154, 249, 204)), zone('bonbon', ovale(108, 184, 14)), zone('perle', ovale(300, 190, 12)),
    zone('jaune', 'M164 160L156 122L178 138L200 112L222 138L244 122L236 160Z'), zone('rouge', ovale(200, 146, 8)), zone('azur', ovale(177, 150, 5)), zone('azur', ovale(223, 150, 5)),
    zone('caramel', rect(62, 226, 276, 124, 8)), zone('brun', rect(62, 262, 276, 10)), zone('brun', rect(62, 304, 276, 10)), ...[62, 118, 254, 314].map(x => zone('jaune', rect(x, 226, 24, 124))), ...[62, 118, 254, 314].flatMap(x => [240, 334].map(y => zone('orange', ovale(x + 12, y, 5.5)))),
    zone('jaune', rect(174, 226, 52, 56, 9)), zone('brun', ovale(200, 248, 8)), zone('brun', poly(196, 250, 204, 250, 208, 270, 192, 270)),
    ...serie(9, i => zone(cycle(['jaune', 'miel'], i), ovale(30 + i * 43, 372 + (i % 3) * 8, 17, 11))), ...serie(8, i => zone('perle', ovale(338 + 14 * Math.sin(i), 222 + i * 16, 7))), zone('rouge', etoile(40, 340, 13, 6, .7)), zone('vert', etoile(370, 350, 13, 6, .7))
  ]),

  dessin('carrosse', 'Carrosse citrouille', [
    zone('nuit', FOND), ...etoiles([50, 60, 15], [120, 40, 10], [340, 50, 17], [300, 110, 10], [40, 140, 10], [370, 150, 12]), zone('citron', 'M190 16A28 28 0 1 0 222 40A23 23 0 1 1 190 16Z'), zone('sapin', 'M0 320Q100 280 200 316Q300 280 400 320L400 350L0 350Z'), zone('sable', colline(346, 12)),
    zone('vert', 'M190 146Q186 112 162 100L176 90Q206 104 210 146Z'), zone('pomme', petale(200, 136, 0, 86, 28, -165)), zone('pomme', petale(204, 136, 0, 86, 28, -15)),
    zone('orange', POTIRON), zone('corail', ovale(200, 230, 84, 88)), zone('orange', ovale(200, 230, 48, 88)), ...paire('miel', 100, 232, 20, 60),
    zone('jaune', 'M164 290L164 214Q200 170 236 214L236 290Z'), zone('rose', 'M174 290L174 220Q200 186 226 220L226 290Z'), ...miroir('bonbon', 'M174 220Q184 204 198 200Q196 236 174 256Z'), zone('jaune', ovale(222, 256, 4.5)),
    ...paire('citron', 124, 224, 18, 24), zone('miel', 'M70 296L330 296Q326 320 300 320L100 320Q74 320 70 296Z'), zone('jaune', secteur(330, 290, 14, 24, 20, 250)), zone('jaune', secteur(70, 290, 14, 24, -70, 160)),
    ...[110, 290].flatMap(x => [zone('jaune', ovale(x, 326, 44)), zone('nuit', ovale(x, 326, 33)), ...tour(8, a => zone('miel', petale(x, 326, 6, 36, 6, a))), zone('rouge', ovale(x, 326, 10))]),
    ...[[26, 372], [370, 376]].flatMap(([x, y]) => [zone('gris', ovale(x, y, 18, 13)), zone('gris', ovale(x + (x < 200 ? 16 : -16), y - 9, 10)), zone('rose', ovale(x + (x < 200 ? 12 : -12), y - 18, 6))]), ...fleur('bonbon', 'jaune', 200, 384, 9), zone('citron', etoile(56, 210, 9)), zone('citron', etoile(350, 230, 9))
  ], {yeux: [[46, 362, 2.5], [350, 366, 2.5]]}),

  dessin('maison-pain-epices', 'Maison en pain d’épices', [
    zone('ciel', FOND), zone('perle', nuage(60, 70, .8)), zone('perle', nuage(340, 60, .7)), ...sapin(36, 320, 130), ...sapin(366, 320, 130), zone('perle', colline(300)),
    zone('caramel', rect(258, 80, 34, 70)), zone('perle', rect(252, 70, 46, 18, 8)), 
    zone('caramel', rect(92, 196, 216, 146)), zone('miel', poly(92, 200, 200, 84, 308, 200)), 
    zone('perle', 'M200 52L340 200Q340 222 324 216Q312 232 300 214L200 106L100 214Q88 232 76 216Q60 222 60 200Z'), ...[[88, 194], [116, 164], [144, 134], [172, 104]].flatMap(([x, y], i) => paire(cycle(['rouge', 'jaune', 'vert', 'violet'], i), x, y, 11)), zone('rouge', ovale(200, 78, 13)),
    zone('bonbon', coeur(200, 160, 20)), zone('brun', 'M172 342L172 276Q200 240 228 276L228 342Z'), zone('jaune', ovale(218, 306, 5)), zone('rouge', coeur(200, 280, 11)),
    ...[110, 242].flatMap(x => [zone('citron', rect(x, 232, 48, 48, 6)), zone('perle', rect(x + 20, 232, 8, 48)), zone('perle', rect(x, 252, 48, 8)), zone('perle', rect(x - 6, 278, 60, 12, 5)), ...serie(3, i => zone(cycle(['rouge', 'pomme'], i), ovale(x + 8 + i * 16, 300, 7)))]),
    ...sucreOrge(56, 'rouge'), ...sucreOrge(312, 'vert'),
    zone('sable', 'M172 342L228 342Q240 370 270 400L130 400Q160 370 172 342Z'), ...[[130, 370], [272, 370], [106, 392], [296, 392]].map(([x, y], i) => zone(cycle(['bonbon', 'azur', 'orange'], i), ovale(x, y, 12))),
    zone('miel', ovale(342, 322, 17)), zone('miel', 'M330 336L354 336L372 330L374 344L358 348L364 384L346 384L342 366L336 384L318 384L326 348L308 344L310 330Z'), zone('rouge', ovale(342, 350, 4)), zone('vert', ovale(342, 362, 4))
  ], {yeux: [[336, 319, 2.5], [348, 319, 2.5]], traits: 'M335 328Q342 333 349 328'}),

  dessin('chevalier', 'Chevalier', [
    zone('menthe', FOND), zone('gris', rect(0, 60, 400, 260)), ...serie(6, i => zone('gris', rect(i * 70 - 5, 34, 40, 28))), ...serie(6, j => serie(5, i => (i * 2 + j * 3) % 5 < 2 ? [zone('perle', rect(i * 84 + (j % 2) * 30, 76 + j * 40, 54, 24, 4))] : [])), zone('pomme', colline(320, 10)),
    zone('rouge', 'M140 170C100 230 90 300 84 360L316 360C310 300 300 230 260 170Z'),
    ...miroir('ardoise', 'M154 288L196 288L194 364L150 364Z'), ...miroir('gris', 'M140 358L196 358L196 382L124 382Q126 362 140 358Z'), ...paire('perle', 173, 324, 16, 14),
    zone('ardoise', 'M146 180L254 180L262 300L138 300Z'), zone('bleu', 'M160 184L240 184L250 312L200 300L150 312Z'), zone('jaune', etoile(200, 226, 26)), zone('brun', rect(144, 256, 112, 14)), zone('jaune', rect(188, 252, 24, 22, 4)),
    ...paire('gris', 134, 196, 28, 24), ...miroir('ardoise', 'M112 210L96 268L118 274L138 220Z'), ...paire('perle', 104, 278, 16),
    zone('perle', poly(92, 262, 88, 90, 100, 66, 112, 90, 108, 262)), zone('gris', poly(100, 66, 112, 90, 108, 262, 100, 262)), zone('jaune', rect(74, 256, 52, 12, 4)), zone('brun', rect(94, 266, 12, 34, 3)), zone('rouge', ovale(100, 304, 8)),
    zone('jaune', 'M246 224Q296 236 344 224Q352 310 295 350Q238 310 246 224Z'), zone('rouge', 'M256 236Q296 244 334 236Q338 302 295 336Q252 302 256 236Z'), zone('creme', 'M256 236Q296 244 295 244L295 286L254 286Z'), zone('creme', 'M295 286L334 286Q326 314 295 336Z'), zone('jaune', ovale(295, 286, 12)),
    ...[[200, 44, -110, 'rouge'], [200, 44, -80, 'orange'], [200, 46, -50, 'rouge']].map(([x, y, a, c]) => zone(c, petale(x, y + 16, 0, 66, 18, a))),
    zone('gris', 'M146 176L146 110Q150 52 200 52Q250 52 254 110L254 176Q200 196 146 176Z'), zone('abricot', rect(162, 106, 76, 36, 6)), zone('perle', 'M156 104Q160 74 200 72Q240 74 244 104Z'), zone('ardoise', rect(194, 142, 12, 42)), ...paire('jaune', 146, 116, 9), ...[160, 176].flatMap(x => paire('ardoise', x, 162, 5))
  ], {yeux: [[182, 124, 6], [218, 124, 6]]}),

  dessin('magicien', 'Magicien', [
    zone('nuit', FOND), zone('citron', 'M330 30A36 36 0 1 0 372 72A30 30 0 1 1 330 30Z'), ...etoiles([50, 50, 14], [90, 110, 9], [280, 40, 10], [370, 150, 12], [40, 190, 10]), zone('prune', colline(350, 20)),
    zone('violet', ROBE_MAGE), ...[[140, 330, 15], [260, 320, 14], [180, 362, 12], [232, 364, 13], [168, 290, 9]].map(([x, y, r]) => zone('citron', etoile(x, y, r), ROBE_MAGE)), zone('jaune', rect(80, 372, 240, 14), ROBE_MAGE),
    zone('violet', 'M154 206C120 220 90 240 70 262L92 292C120 276 140 264 160 256Z'), zone('jaune', 'M70 262L92 292L82 298L60 268Z'), zone('abricot', ovale(66, 286, 14)), zone('violet', 'M246 206C280 220 306 220 326 206L344 234C316 262 280 266 244 256Z'), zone('jaune', 'M326 206L344 234L354 228L336 200Z'), zone('abricot', ovale(352, 210, 14)),
    zone('brun', poly(356, 214, 342, 150, 350, 148, 364, 212)), zone('jaune', etoile(344, 134, 22)), zone('bonbon', ovale(344, 134, 8)),
    zone('abricot', ovale(200, 164, 46, 44)), zone('perle', 'M152 168C150 260 180 330 200 340C220 330 250 260 248 168C236 190 220 188 200 186C180 188 164 190 152 168Z'), ...miroir('gris', 'M168 206Q176 270 190 306Q182 250 182 204Z'), ...miroir('perle', 'M198 176Q180 166 158 184Q176 198 198 188Z'), zone('corail', ovale(200, 172, 11, 9)),
    zone('violet', 'M144 142C160 100 180 60 236 20C226 70 246 110 256 142Z'), ...[[196, 100, 13], [214, 62, 9], [230, 118, 8]].map(([x, y, r]) => zone('citron', etoile(x, y, r))), zone('jaune', 'M134 132Q200 158 266 132L272 146Q200 176 128 146Z'),
    zone('ardoise', 'M24 340Q20 392 60 394Q100 392 96 340Z'), zone('gris', ovale(60, 340, 42, 11)), zone('pomme', ovale(60, 338, 32, 7)), ...[[46, 318, 9], [66, 306, 12], [80, 324, 7], [52, 292, 6]].map(([x, y, r]) => zone('pomme', ovale(x, y, r))),
    zone('rouge', rect(300, 366, 70, 16, 3)), zone('turquoise', rect(306, 350, 60, 16, 3)), zone('orange', rect(310, 336, 50, 14, 3)), zone('ciel', ovale(336, 314, 23)), zone('lavande', ovale(330, 308, 8))
  ], {yeux: [[182, 156, 5], [218, 156, 5]]})
]);
