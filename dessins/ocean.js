const CORPS_BALEINE = 'M48 235C48 145 130 118 210 128C280 138 298 208 335 203C345 178 334 160 346 142C364 150 372 162 370 176C384 166 396 170 402 186C390 210 378 236 345 234C325 295 260 316 190 316C95 316 48 295 48 235Z';
const CORPS_REQUIN = 'M30 205C90 130 220 130 320 190L372 130Q368 190 378 250L318 222C230 290 90 280 30 205Z';
const CARAPACE_MARINE = ovale(205, 210, 92, 74, 15);
const TETE_PIEUVRE = 'M112 190C100 40 300 40 288 190Q270 240 200 240Q130 240 112 190Z';
const SOUS_MARIN = ovale(195, 225, 140, 72);
const PHARE = 'M160 330L172 130L228 130L240 330Z';
const CLOCHE_MEDUSE = 'M95 185C95 50 305 50 305 185Q270 205 235 185Q200 205 165 185Q130 205 95 185Z';

ajouterCategorie('ocean', 'Océan', 'pieuvre', [
  dessin('baleine', 'Baleine', [
    zone('ciel', FOND), ...soleil(345, 55, 24),
    zone('creme', nuage(80, 70, .8)), zone('creme', nuage(255, 60, .5)),
    zone('azur', vagues(225)),
    ...[-34, -12, 12, 34].map((a, i) => zone(cycle(['menthe', 'perle'], i), petale(165, 130, 4, 78, 16, a - 90))),
    zone('bleu', CORPS_BALEINE),
    zone('perle', 'M0 262Q110 236 200 276Q270 300 330 262L330 400L0 400Z', CORPS_BALEINE),
    ...[[150, 155, 13], [195, 150, 9], [235, 165, 14], [270, 195, 9], [200, 185, 10]].map(([x, y, r]) => zone('azur', ovale(x, y, r), CORPS_BALEINE)),
    zone('marine', 'M170 250Q215 262 222 312Q180 312 158 280Z'),
    zone('rose', ovale(82, 244, 12, 8)),
    zone('turquoise', vagues(305)), zone('azur', vagues(338)), zone('turquoise', vagues(370)),
    ...petitPoisson(70, 355, 18, 'orange', 'jaune'), ...petitPoisson(320, 385, 14, 'bonbon', 'citron', -1),
    zone('rouge', poly(300, 128, 336, 128, 328, 142, 306, 142)), zone('creme', poly(317, 98, 317, 124, 336, 124))
  ], {yeux: [[102, 218, 8]], traits: 'M52 250Q80 266 112 252M120 262V300M145 264V308M240 292V306'}),

  dessin('pieuvre', 'Pieuvre', [
    zone('azur', FOND), zone('sable', colline(350)),
    algue(28, 372, 130), algue(66, 378, 80, 'sapin'), algue(374, 372, 140), algue(338, 378, 84, 'sapin'),
    ...miroir('prune', 'M150 215C110 230 40 210 34 160C30 130 62 126 62 150C66 178 110 180 140 170Z'),
    ...miroir('violet', 'M145 215C120 270 60 250 30 285C10 315 40 335 50 312C70 285 140 300 180 230Z'),
    ...miroir('prune', 'M160 220C160 290 100 290 84 330C76 362 110 368 114 344C126 310 190 310 198 230Z'),
    ...miroir('violet', 'M172 225C176 300 140 320 144 360C150 390 180 380 172 354C172 330 198 310 200 235Z'),
    ...[[48, 176], [78, 186], [110, 195], [62, 280], [94, 268], [124, 250], [102, 322], [122, 296], [148, 276], [158, 350], [160, 324], [178, 294]].flatMap(([x, y]) => paire('rose', x, y, 7)),
    zone('violet', TETE_PIEUVRE),
    ...[[150, 100, 14], [188, 84, 10], [235, 95, 15], [262, 130, 10], [135, 140, 9]].map(([x, y, r]) => zone('lavande', ovale(x, y, r), TETE_PIEUVRE)),
    ...paire('rose', 138, 196, 15, 10),
    zone('marine', poly(150, 72, 250, 72, 236, 26, 164, 26)), zone('jaune', rect(142, 64, 116, 16, 6)), zone('citron', etoile(200, 46, 14)),
    ...bulles([40, 50, 16], [75, 90, 10], [345, 60, 20], [372, 105, 10], [320, 25, 9])
  ], {yeux: [[165, 160, 12, 22], [235, 160, 12, 22]], traits: 'M176 200Q200 226 224 200'}),

  dessin('hippocampe', 'Hippocampe', [
    zone('turquoise', FOND), zone('sable', colline(355)),
    ...corail(55, 372, 90), ...corail(345, 375, 110, 'bonbon'), algue(105, 380, 100), algue(300, 385, 80, 'sapin'),
    zone('citron', 'M250 170Q310 165 306 215Q302 262 248 250Z'),
    ...serie(4, i => zone(cycle(['jaune', 'abricot'], i), poly(250, 172 + i * 19, 304, 176 + i * 20, 304, 188 + i * 18, 250, 184 + i * 19), 'M250 170Q310 165 306 215Q302 262 248 250Z')),
    zone('orange', 'M205 60C260 50 285 90 268 130C262 150 275 180 275 215C275 270 240 290 222 312C204 336 222 356 238 344C250 332 236 322 232 330C240 306 266 320 260 346C250 378 190 374 184 330C180 290 160 270 158 225C156 180 190 170 196 140L130 132Q118 122 130 112L178 106C176 80 186 64 205 60Z'),
    ...[[178, 192, 92, 14], [160, 218, 112, 14], [160, 244, 110, 14], [172, 270, 92, 12], [182, 294, 56, 11]].map(([x, y, l, h], i) => zone(cycle(['jaune', 'corail'], i), rect(x + 4, y, l * .62, h, 5))),
    ...[[212, 44], [238, 46], [262, 62], [276, 86]].map(([x, y]) => zone('rouge', ovale(x, y, 11, 14))),
    zone('rose', ovale(196, 118, 10, 7)),
    ...petitPoisson(70, 90, 22, 'violet', 'citron'), ...petitPoisson(90, 235, 17, 'azur', 'perle'), ...petitPoisson(350, 120, 18, 'bonbon', 'citron', -1),
    ...bulles([110, 50, 12], [135, 30, 8], [340, 45, 17], [365, 200, 10])
  ], {yeux: [[212, 94, 8, 14]]}),

  dessin('crabe', 'Crabe', [
    zone('ciel', FOND), ...soleil(200, 52, 26), zone('perle', nuage(75, 80, .8)), zone('perle', nuage(330, 85, .8)),
    zone('azur', vagues(140)), zone('turquoise', vagues(172)), zone('sable', colline(215, 40)),
    ...miroir('orange', 'M112 262L52 250L40 300L58 296L66 268L112 282Z'), ...miroir('orange', 'M116 288L62 292L56 340L74 334L78 308L122 306Z'), ...miroir('orange', 'M130 310L92 326L94 368L110 360L110 338L146 324Z'),
    ...miroir('orange', 'M120 240C80 240 66 210 78 186L96 192C92 212 110 222 134 224Z'),
    ...miroir('rouge', 'M92 200C40 200 30 130 66 108C62 140 80 146 86 150C88 130 96 112 112 112C132 140 124 196 92 200Z'),
    ...miroir('corail', 'M168 206L160 162L172 160L182 204Z'), ...paire('perle', 164, 150, 19),
    zone('rouge', ovale(200, 262, 98, 66)),
    ...[[150, 232, 10], [200, 220, 12], [250, 232, 10], [174, 218, 6], [226, 218, 6]].map(([x, y, r]) => zone('corail', ovale(x, y, r))),
    ...paire('rose', 138, 272, 16, 11),
    zone('abricot', 'M130 296Q200 340 270 296Q250 326 200 328Q150 326 130 296Z'),
    zone('citron', etoile(50, 376, 20)), zone('bonbon', etoile(350, 372, 22)),
    ...[-60, -30, 0, 30, 60].map((a, i) => zone(cycle(['rose', 'creme'], i), petale(200, 394, 4, 42, 12, a - 90)))
  ], {yeux: [[164, 150, 9], [236, 150, 9]], traits: 'M168 270Q200 298 232 270'}),

  dessin('requin', 'Requin', [
    zone('azur', FOND), zone('ciel', 'M0 0L400 0L400 34Q300 60 200 38Q100 16 0 44Z'),
    zone('marine', 'M0 330Q70 270 130 330Q200 290 270 335Q340 280 400 325L400 400L0 400Z'), zone('sable', colline(365)),
    zone('marine', 'M168 152Q196 84 236 82Q222 120 236 160Z'), zone('marine', 'M160 250Q172 310 218 320Q210 280 216 252Z'),
    zone('ardoise', CORPS_REQUIN),
    zone('perle', 'M0 216Q160 226 330 206L300 330L0 330Z', CORPS_REQUIN),
    ...[142, 158, 174].map(x => zone('gris', `M${x} 176Q${x - 14} 200 ${x} 222L${x + 6} 222Q${x - 6} 200 ${x + 6} 176Z`)),
    zone('rouge', 'M52 222Q90 226 124 214Q112 252 80 246Z'),
    ...serie(4, i => zone('creme', poly(60 + i * 15, 222, 74 + i * 15, 221, 67 + i * 15, 234))),
    ...petitPoisson(70, 100, 20, 'orange', 'citron'), ...petitPoisson(120, 70, 16, 'bonbon', 'citron'), ...petitPoisson(300, 90, 18, 'jaune', 'corail', -1), ...petitPoisson(310, 300, 18, 'pomme', 'citron'), ...petitPoisson(70, 312, 17, 'violet', 'rose', -1),
    ...corail(40, 385, 60), ...corail(355, 388, 70, 'bonbon'), algue(100, 392, 70), algue(290, 392, 74), zone('citron', etoile(200, 378, 17)),
    ...bulles([24, 170, 9], [36, 145, 12], [350, 50, 14], [255, 60, 9])
  ], {yeux: [[98, 186, 8, 12]], traits: 'M84 168L112 174'}),

  dessin('meduse', 'Méduses', [
    zone('marine', FOND),
    ...serie(5, i => zone(cycle(['rose', 'bonbon'], i), `M${116 + i * 38} 180C${90 + i * 38} 240 ${150 + i * 38} 280 ${112 + i * 38} 370C${160 + i * 38} 300 ${124 + i * 38} 240 ${136 + i * 38} 180Z`)),
    ...serie(4, i => zone('lavande', `M${140 + i * 36} 180Q${120 + i * 36} 230 ${142 + i * 36} 270Q${166 + i * 36} 310 ${146 + i * 36} 330Q${130 + i * 36} 300 ${122 + i * 36} 250Z`)),
    zone('violet', CLOCHE_MEDUSE),
    ...serie(5, i => zone(i === 2 ? 'violet' : cycle(['prune', 'lavande'], i), `M200 60Q${90 + i * 44} 100 ${95 + i * 42} 205L${137 + i * 42} 205Q${134 + i * 44} 100 200 60Z`, CLOCHE_MEDUSE)),
    ...serie(5, i => zone('citron', ovale(116 + i * 42, 170, 8))),
    ...[[58, 250, 1], [345, 265, 1.1], [348, 60, .8]].flatMap(([x, y, t]) => [
      ...[-14, 0, 14].map((d, i) => zone(cycle(['turquoise', 'menthe'], i), petale(x + d * t, y, 0, 62 * t, 8 * t, 90))),
      zone('turquoise', `M${x - 30 * t} ${y + 8}C${x - 32 * t} ${y - 46 * t} ${x + 32 * t} ${y - 46 * t} ${x + 30 * t} ${y + 8}Z`),
      zone('menthe', ovale(x, y - 14 * t, 11 * t, 8 * t))
    ]),
    zone('nuit', 'M0 400L0 368Q60 340 110 380Q190 345 260 382Q330 350 400 372L400 400Z'),
    ...bulles([40, 60, 16], [70, 110, 9], [30, 330, 9], [265, 40, 9], [372, 170, 12])
  ], {yeux: [[172, 118, 9], [228, 118, 9]], traits: 'M186 134Q200 148 214 134'}),

  dessin('tortue-mer', 'Tortue de mer', [
    zone('turquoise', FOND), zone('sable', colline(350)),
    zone('vert', 'M130 165C90 120 40 110 24 70C70 60 150 90 176 150Z'), zone('vert', 'M170 275C150 330 90 350 70 338C80 300 110 270 136 246Z'),
    zone('vert', 'M250 150C290 90 330 70 352 76C350 120 320 160 284 186Z'), zone('vert', 'M282 250C310 270 330 300 326 326C290 320 260 300 246 280Z'),
    zone('pomme', ovale(98, 188, 42, 32, 15)),
    zone('caramel', CARAPACE_MARINE),
    ...serie(3, i => serie(3, j => {
      const x = 145 + j * 60 + i * 8;
      const y = 152 + i * 52 + j * 12;
      return zone(cycle(['miel', 'orange', 'abricot'], i + j), etoile(x, y, 29, 3, .94), CARAPACE_MARINE);
    })),
    ...tour(8, a => { const p = polaire(205, 210, 1, a); return zone('citron', ovale(205 + (p.x - 205) * 82, 210 + (p.y - 210) * 62 + (p.x - 205) * 16, 8)); }),
    ...[[70, 90], [110, 122], [300, 108], [326, 96], [104, 310], [300, 290]].map(([x, y]) => zone('pomme', ovale(x, y, 9))),
    zone('rose', ovale(88, 204, 8, 6)),
    ...corail(45, 380, 80, 'bonbon'), ...corail(350, 385, 90), algue(120, 392, 70), algue(290, 392, 60, 'sapin'), zone('citron', etoile(205, 372, 18)),
    ...petitPoisson(190, 50, 20, 'jaune', 'orange'), ...petitPoisson(240, 84, 15, 'jaune', 'orange'), ...bulles([40, 160, 9], [46, 135, 6], [372, 200, 14], [360, 40, 11])
  ], {yeux: [[82, 180, 7]], traits: 'M60 200Q72 212 84 206'}),

  dessin('recif', 'Récif', [
    zone('azur', FOND), zone('ciel', poly(60, 0, 130, 0, 90, 300, -20, 300)), zone('ciel', poly(230, 0, 290, 0, 330, 300, 220, 300)),
    zone('marine', 'M0 300Q60 220 120 290Q170 250 220 300Q300 210 400 290L400 400L0 400Z'), zone('sable', colline(345)),
    ...corail(60, 360, 130), ...corail(160, 372, 90, 'bonbon'), ...corail(345, 365, 140, 'violet'), algue(110, 375, 150), algue(215, 380, 120, 'sapin'), algue(285, 380, 130),
    zone('corail', ovale(255, 366, 40, 28)), ...[[235, 358], [255, 348], [274, 360], [250, 370]].map(([x, y]) => zone('citron', ovale(x, y, 7))),
    ...petitPoisson(110, 90, 36, 'orange', 'creme'), ...petitPoisson(280, 70, 28, 'jaune', 'violet', -1), ...petitPoisson(220, 170, 30, 'bonbon', 'citron'), ...petitPoisson(60, 180, 22, 'turquoise', 'perle', -1), ...petitPoisson(340, 170, 24, 'rouge', 'creme'), ...petitPoisson(190, 245, 18, 'pomme', 'citron', -1),
    zone('rouge', etoile(120, 384, 18)), zone('rose', petale(330, 392, 0, 34, 12, -120)), zone('creme', petale(330, 392, 0, 36, 12, -90)), zone('rose', petale(330, 392, 0, 34, 12, -60)),
    ...bulles([75, 40, 10], [60, 60, 7], [195, 40, 13], [370, 60, 14], [350, 90, 8], [30, 130, 9])
  ], {yeux: [[92, 86, 5], [294, 66, 4], [205, 166, 4], [70, 177, 3], [327, 167, 4], [199, 243, 3]]}),

  dessin('sous-marin', 'Sous-marin', [
    zone('azur', FOND), zone('marine', 'M0 310Q90 250 160 320Q240 270 310 325Q360 290 400 310L400 400L0 400Z'), zone('sable', colline(355)),
    zone('citron', poly(55, 225, 0, 160, 0, 290)),
    zone('ardoise', 'M205 110L205 62Q205 48 190 48L168 48L168 62L188 62L188 110Z'),
    zone('orange', 'M140 165L152 106L246 106L258 165Z'), zone('perle', ovale(200, 134, 17)),
    ...[-55, 55].map(d => zone('rouge', petale(340, 225, 0, 60, 26, d + (d > 0 ? 35 : -35)))), zone('ardoise', rect(320, 214, 26, 22, 4)),
    zone('jaune', SOUS_MARIN),
    zone('orange', rect(0, 258, 400, 20), SOUS_MARIN), zone('rouge', rect(290, 100, 100, 240), SOUS_MARIN),
    ...[115, 185, 250].flatMap(x => [zone('ardoise', ovale(x, 212, 27)), zone('ciel', ovale(x, 212, 18))]),
    ...serie(9, i => zone('perle', ovale(90 + i * 24, 268, 5))),
    zone('perle', ovale(56, 225, 13, 18)),
    ...petitPoisson(60, 90, 22, 'bonbon', 'citron'), ...petitPoisson(330, 100, 24, 'violet', 'rose', -1), ...petitPoisson(120, 335, 18, 'corail', 'creme'),
    algue(30, 385, 90), ...corail(345, 388, 90), algue(290, 390, 80, 'sapin'), zone('citron', etoile(210, 380, 17)),
    ...bulles([365, 180, 10], [380, 150, 14], [360, 50, 9], [270, 60, 12], [285, 35, 8], [110, 40, 12])
  ], {traits: 'M104 206L112 198M174 206L182 198M239 206L247 198'}),

  dessin('phare', 'Phare', [
    zone('ciel', FOND), ...soleil(62, 62, 26), zone('perle', nuage(320, 60, .9)), zone('perle', nuage(60, 165, .7)), zone('perle', nuage(345, 170, .6)),
    zone('citron', poly(200, 98, 400, 70, 400, 130)), 
    zone('azur', vagues(250)), zone('turquoise', vagues(280)),
    zone('creme', poly(48, 250, 48, 180, 92, 250)), zone('corail', poly(42, 250, 42, 192, 16, 250)), zone('caramel', 'M8 254L100 254L84 276L24 276Z'),
    zone('pomme', 'M90 350Q110 290 200 288Q310 290 330 350Z'),
    zone('creme', PHARE),
    ...[150, 210, 270].map(y => zone('rouge', rect(100, y, 200, 30), PHARE)),
    zone('brun', 'M184 330L184 300Q200 280 216 300L216 330Z'), zone('azur', rect(190, 186, 20, 18, 5)), zone('azur', rect(190, 246, 20, 18, 5)),
    zone('ardoise', rect(158, 122, 84, 12, 3)), zone('jaune', rect(176, 82, 48, 40)), zone('rouge', 'M166 84Q200 36 234 84Z'), zone('ardoise', ovale(200, 52, 7)),
    zone('creme', rect(246, 288, 62, 44)), zone('orange', poly(238, 290, 277, 258, 316, 290)), zone('azur', rect(256, 300, 16, 16)), zone('brun', rect(282, 302, 16, 30)),
    ...[[70, 356, 34, 22], [120, 362, 30, 20], [170, 352, 32, 20], [228, 358, 34, 22], [285, 354, 34, 20], [335, 362, 30, 22]].map(([x, y, a, b], i) => zone(cycle(['gris', 'ardoise'], i), ovale(x, y, a, b))),
    zone('azur', vagues(362)), zone('turquoise', vagues(384))
  ], {traits: 'M192 82V122M208 82V122M120 110Q128 100 136 110Q144 100 152 110M270 215Q278 205 286 215Q294 205 302 215'})
]);
