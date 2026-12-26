const CORPS_TREX = 'M70 95C80 52 170 40 200 72C222 95 214 130 226 160C250 200 300 220 372 190C350 262 300 290 262 296L256 340L276 356L214 356L212 312L186 312L180 340L196 356L136 356L146 300C110 260 130 210 150 172L84 158Q74 148 90 138L140 130L78 122Q66 112 70 95Z';
const CORPS_DIPLO = 'M60 70C62 40 112 40 118 70C126 130 130 180 170 196C230 170 290 190 310 230C340 250 370 250 392 220C390 290 340 296 312 288L312 352L276 352L272 306L196 306L190 352L154 352L152 280C100 240 90 160 84 104Q58 100 60 70Z';
const CORPS_STEGO = 'M30 268C40 240 70 238 92 244C120 170 260 160 300 236C330 262 360 262 392 240C380 296 330 304 304 298L302 350L266 350L260 312L150 312L146 350L110 350L104 300C60 304 28 296 30 268Z';
const CORPS_SPINO = 'M22 190C40 160 90 160 112 176C160 190 260 180 300 232C330 250 360 246 392 214C390 280 340 300 306 294L300 330L318 350L266 350L262 306L190 300L184 332L200 350L150 350L152 286C124 262 120 230 104 216L30 214Q18 204 22 190Z';
const COQUILLE = 'M112 250C106 330 140 382 200 382C260 382 294 330 288 250L262 276L238 246L212 278L184 246L158 278L134 246Z';

/** Fougère aux feuilles alternées. */
const fougere = (x, bas, t) => [-60, -35, -12, 12, 35, 60].map((a, i) => zone(cycle(['vert', 'sapin'], i), petale(x, bas, 0, t, t * .22, a - 90)));

/** Palmier préhistorique. */
const palmier = (x, bas, t) => [
  ...serie(5, i => zone(cycle(['caramel', 'miel'], i), rect(x - t * .06, bas - t * .14 * (i + 1), t * .12, t * .14))),
  ...[-170, -130, -90, -50, -10].map((a, i) => zone(cycle(['vert', 'sapin'], i), petale(x, bas - t * .7, 0, t * .48, t * .15, a)))
];

/** Volcan en éruption. */
const volcan = (x, bas, t) => [
  zone('brun', poly(x - t * .7, bas, x - t * .18, bas - t, x + t * .18, bas - t, x + t * .7, bas)),
  zone('rouge', `M${x - t * .18} ${bas - t}L${x + t * .18} ${bas - t}L${x + t * .26} ${bas - t * .6}L${x + t * .1} ${bas - t * .72}L${x} ${bas - t * .4}L${x - t * .1} ${bas - t * .7}L${x - t * .26} ${bas - t * .62}Z`)
];

ajouterCategorie('dinosaures', 'Dinosaures', 'triceratops', [
  dessin('trex', 'T-rex', [
    zone('abricot', FOND), ...soleil(340, 60, 26), ...volcan(310, 320, 200), zone('pomme', colline(310)), ...palmier(40, 330, 170),
    zone('vert', CORPS_TREX),
    zone('citron', 'M150 172C120 210 100 260 150 312L196 312C176 262 180 220 196 176Z', CORPS_TREX),
    ...[[205, 100], [218, 140], [238, 176], [268, 205], [305, 218], [340, 214]].map(([x, y]) => zone('sapin', ovale(x, y, 13), CORPS_TREX)),
    zone('rouge', 'M84 126L142 131L88 140Z'),
    zone('vert', 'M158 196L112 200L104 216L120 212L162 218Z'),
    ...serie(4, i => zone('creme', poly(84 + i * 14, 124 + i, 95 + i * 14, 125 + i, 90 + i * 14, 135))),
    ...[142, 158, 174, 220, 236, 252].map(x => zone('creme', poly(x, 356, x + 14, 356, x + 7, 344))),
    ...fougere(350, 392, 60), ...fougere(80, 398, 50), zone('gris', ovale(215, 384, 24, 12)), zone('ardoise', ovale(250, 390, 18, 10))
  ], {yeux: [[130, 82, 8, 14]], traits: 'M116 62Q132 54 146 64M80 98V102M160 230V240M146 260V270'}),

  dessin('triceratops', 'Tricératops', [
    zone('ciel', FOND), zone('perle', nuage(70, 60, .8)), zone('perle', nuage(330, 55, .8)), zone('sable', colline(300, 60)), ...palmier(38, 330, 160), ...palmier(362, 330, 160),
    zone('turquoise', ovale(200, 300, 110, 80)), ...paire('turquoise', 130, 360, 32, 30), 
    ...tour(13, a => { const p = polaire(200, 170, 118, a); return zone('creme', ovale(p.x, p.y, 15)); }, -200),
    zone('turquoise', ovale(200, 170, 118, 112)),
    ...serie(9, i => zone(cycle(['orange', 'jaune'], i), secteur(200, 170, 68, 102, -200 + i * 24.5, -178 + i * 24.5))),
    zone('menthe', 'M130 160C130 110 270 110 270 160C280 220 250 290 200 290C150 290 120 220 130 160Z'),
    ...miroir('creme', 'M140 150Q110 110 116 56Q150 90 170 134Z'),
    zone('creme', 'M184 210Q194 180 200 150Q206 180 216 210Q200 220 184 210Z'),
    zone('miel', 'M172 256Q200 240 228 256Q222 290 200 296Q178 290 172 256Z'),
    ...paire('rose', 150, 226, 14, 10),
    ...[108, 128, 150].flatMap(x => miroir('creme', `M${x} 388Q${x + 9} 366 ${x + 18} 388Z`)),
    ...fougere(200, 398, 34), zone('gris', ovale(40, 380, 24, 14)), zone('gris', ovale(360, 380, 24, 14))
  ], {yeux: [[162, 186, 11], [238, 186, 11]], traits: 'M178 270Q200 282 222 270M188 236V240M212 236V240'}),

  dessin('diplodocus', 'Diplodocus', [
    zone('ciel', FOND), ...soleil(345, 62, 26), zone('perle', nuage(220, 70, .9)), zone('sapin', 'M0 300L0 240Q60 200 120 250Q220 190 300 240Q350 210 400 240L400 300Z'), zone('pomme', colline(300)),
    zone('azur', 'M210 380Q300 340 400 362L400 400L200 400Z'),
    ...palmier(30, 330, 150),
    zone('violet', CORPS_DIPLO),
    zone('lavande', 'M84 104L104 90C108 180 150 250 170 262L300 262L300 310L150 310C96 250 84 180 84 104Z', CORPS_DIPLO),
    ...[[96, 62, 7], [118, 110, 7], [130, 155, 8], [170, 212, 12], [205, 208, 14], [240, 206, 12], [274, 220, 14], [310, 246, 11], [345, 262, 9]].map(([x, y, r]) => zone('citron', ovale(x, y, r))),
    ...[160, 172, 184, 282, 294, 306].map(x => zone('creme', ovale(x - 2, 350, 6))),
    zone('rose', ovale(70, 84, 7, 5)), zone('vert', petale(58, 92, 0, 44, 13, 160)), zone('pomme', petale(58, 92, 0, 40, 12, 120)),
    ...fougere(60, 396, 48), ...fleur('bonbon', 'jaune', 140, 378, 11), ...fleur('corail', 'jaune', 190, 382, 9)
  ], {yeux: [[82, 64, 6]], traits: 'M62 78Q72 84 82 80'}),

  dessin('stegosaure', 'Stégosaure', [
    zone('creme', FOND), ...volcan(80, 270, 140), ...soleil(330, 62, 24), zone('menthe', colline(270, 50)), zone('pomme', colline(330)),
    ...[[96, 236, 40, -115], [122, 210, 58, -108], [152, 192, 74, -100], [186, 182, 84, -92], [222, 184, 78, -82], [256, 200, 66, -72], [286, 224, 50, -60], [318, 256, 34, -60]].flatMap(([x, y, t, a]) => [zone('orange', petale(x, y + 8, 0, t, t * .42, a)), zone('jaune', petale(x, y + 8, 12, t * .75, t * .2, a))]),
    ...[-80, -50, -20].map(a => zone('creme', petale(378, 252, 0, 34, 7, a))),
    zone('sapin', CORPS_STEGO), zone('menthe', 'M30 280Q200 270 392 280L392 330L30 330Z', CORPS_STEGO),
    ...[[130, 236, 12], [165, 220, 14], [204, 226, 16], [244, 224, 13], [272, 248, 12], [220, 254, 9], [150, 256, 9]].map(([x, y, r]) => zone('pomme', ovale(x, y, r))),
    ...[114, 126, 138, 272, 284, 296].map(x => zone('creme', ovale(x, 350, 6))),
    ...fougere(40, 396, 60), ...fougere(350, 398, 56), ...fleur('rouge', 'jaune', 190, 382, 11), ...fleur('violet', 'citron', 250, 386, 9)
  ], {yeux: [[56, 260, 6]], traits: 'M34 280Q46 288 60 282'}),

  dessin('pteranodon', 'Ptéranodon', [
    zone('ciel', FOND), ...soleil(60, 60, 26), zone('perle', nuage(330, 70)), zone('perle', nuage(60, 230, .7)), zone('perle', nuage(350, 220, .6)),
    zone('caramel', poly(0, 400, 0, 330, 50, 280, 100, 350, 150, 400)), zone('miel', poly(250, 400, 310, 300, 350, 330, 400, 270, 400, 400)), zone('azur', vagues(360)),
    ...miroir('corail', 'M180 170C140 110 80 100 14 130C40 150 44 170 40 200C70 190 90 204 96 230C124 214 150 224 172 250Z'),
    ...miroir('orange', 'M176 176C140 130 90 116 40 130C66 140 100 160 172 226Z'),
    ...miroir('brique', 'M186 290L172 340L160 352L182 350L200 300Z'),
    zone('corail', ovale(200, 228, 34, 74)), zone('abricot', ovale(200, 240, 20, 52)),
    ...[210, 230, 250, 270].map((y, i) => zone(cycle(['jaune', 'orange'], i), rect(150, y, 100, 10), ovale(200, 240, 20, 52))),
    zone('rouge', 'M190 130Q200 60 250 40Q240 90 220 128Z'), zone('corail', ovale(200, 146, 32, 30)),
    zone('jaune', 'M184 150L216 150L200 214Z'),
    ...paire('rose', 176, 158, 7, 5),
    zone('vert', 'M300 316Q330 290 360 312Q360 326 330 328Q304 328 300 316Z'), ...[316, 332, 346].map(x => zone('creme', ovale(x, 306, 8, 11)))
  ], {yeux: [[186, 138, 6], [214, 138, 6]], traits: 'M200 152V200M110 40Q118 30 126 40Q134 30 142 40'}),

  dessin('ankylosaure', 'Ankylosaure', [
    zone('citron', FOND), zone('orange', ovale(200, 90, 50)), zone('corail', 'M0 230L70 130L130 200L200 120L280 210L340 140L400 210L400 300L0 300Z'), zone('sable', colline(280, 50)),
    ...palmier(360, 300, 150),
    zone('miel', 'M290 260Q340 260 352 220L366 226Q360 290 290 292Z'), zone('brun', ovale(362, 212, 26, 20)),
    ...[116, 164, 226, 272].map(x => zone('miel', rect(x - 18, 290, 36, 56, 12))),
    ...serie(8, i => zone('creme', petale(110 + i * 26, 270, 0, 44, 12, 100 - i * 4))),
    zone('miel', ovale(66, 256, 48, 34)), zone('creme', petale(80, 232, 0, 34, 10, -50)), zone('creme', petale(60, 226, 0, 30, 10, -90)),
    zone('brun', ovale(200, 238, 118, 66)),
    ...serie(3, i => serie(6 - i, j => zone(cycle(['caramel', 'jaune', 'orange'], i + j), ovale(112 + i * 17 + j * 35, 264 - i * 32, 15, 13)))),
    zone('rose', ovale(56, 270, 9, 6)),
    ...[104, 116, 128, 214, 226, 238].map(x => zone('creme', ovale(x, 346, 7))),
    ...fougere(40, 396, 52), ...fougere(300, 398, 50), zone('gris', ovale(170, 384, 26, 12)), zone('perle', ovale(205, 388, 16, 9))
  ], {yeux: [[52, 248, 6]], traits: 'M22 266Q36 280 52 278'}),

  dessin('bebe-dino', 'Bébé dino', [
    zone('lavande', FOND), ...etoiles([50, 60, 16], [350, 50, 20], [330, 130, 11], [70, 140, 12]), zone('citron', 'M190 20A34 34 0 1 0 226 62A28 28 0 1 1 190 20Z'),
    zone('pomme', colline(330)),
    zone('caramel', ovale(200, 366, 136, 34)), ...serie(8, i => zone(cycle(['miel', 'sable'], i), ovale(88 + i * 32, 366 + (i % 2) * 12 - 6, 24, 7, i % 2 ? 14 : -14))),
    zone('orange', petale(200, 130, 0, 44, 16, -90)), zone('orange', petale(166, 138, 0, 38, 15, -115)), zone('orange', petale(234, 138, 0, 38, 15, -65)),
    zone('turquoise', ovale(200, 190, 76, 66)), zone('turquoise', ovale(200, 270, 62, 60)), zone('menthe', ovale(200, 216, 42, 28)),
    ...paire('rose', 144, 212, 12, 9),
    zone('creme', COQUILLE),
    ...[[150, 306, 15], [190, 300, 11], [234, 296, 16], [262, 326, 12], [212, 336, 16], [168, 346, 12], [240, 362, 10]].map(([x, y, r], i) => zone(cycle(['bonbon', 'jaune', 'azur'], i), ovale(x, y, r), COQUILLE)),
    ...paire('turquoise', 146, 262, 13, 17, 20),
    zone('creme', 'M60 372Q40 340 66 326L76 340L88 328L98 342L110 332Q124 360 100 378Z'), ...fougere(340, 394, 60), ...fougere(26, 398, 44)
  ], {yeux: [[172, 178, 11], [228, 178, 11]], traits: 'M182 222Q200 238 218 222M192 208V211M208 208V211'}),

  dessin('volcan', 'Volcan', [
    zone('abricot', FOND), zone('gris', nuage(130, 74)), zone('ardoise', nuage(260, 66)), zone('gris', nuage(200, 50, .9)),
    ...[[130, 110, -120], [165, 80, -100], [200, 66, -90], [236, 80, -80], [270, 110, -60]].map(([, , a], i) => zone(cycle(['orange', 'jaune', 'rouge'], i), petale(200, 170, 0, 110, 24, a))),
    zone('brun', 'M30 330Q130 270 160 160L240 160Q270 270 370 330Z'),
    ...miroir('caramel', 'M30 330Q110 280 142 220L120 330Z'),
    zone('rouge', 'M160 160L240 160Q250 200 262 230L240 220L236 290L214 240L200 320L180 240L160 300L158 220L138 234Q152 200 160 160Z'),
    zone('orange', 'M180 160L220 160L216 216L200 270L186 216Z'),
    zone('pomme', colline(310)), zone('azur', 'M120 400Q140 350 200 340Q270 350 290 400Z'), ...palmier(44, 370, 190), ...palmier(356, 370, 190),
    ...[[100, 150], [70, 100], [310, 160], [340, 110], [290, 215], [96, 205]].map(([x, y], i) => zone(cycle(['rouge', 'ardoise'], i), etoile(x, y, 13, 6, .8))),
    zone('violet', 'M160 382C160 350 180 346 184 366Q200 352 220 366Q240 360 250 382Z'), zone('citron', ovale(206, 372, 7)), ...fougere(110, 398, 40), ...fougere(300, 398, 40)
  ], {yeux: [[172, 364, 4]]}),

  dessin('plesiosaure', 'Plésiosaure', [
    zone('azur', FOND), zone('ciel', 'M0 0L400 0L400 60Q300 84 200 60Q100 36 0 64Z'), zone('marine', 'M0 330Q80 270 160 330Q250 280 400 320L400 400L0 400Z'), zone('sable', colline(360)),
    zone('turquoise', 'M150 210C110 260 70 280 50 270C50 240 90 200 130 180Z'), zone('turquoise', 'M280 220C320 260 340 300 330 316C300 310 260 270 244 240Z'),
    zone('turquoise', 'M70 80C60 40 124 36 132 74C138 110 130 130 150 146C210 110 290 140 320 180Q352 196 386 176Q370 226 316 222C270 256 180 258 146 226C100 190 104 140 98 112Q60 118 44 104Q42 88 70 80Z'),
    zone('citron', 'M98 112C104 170 120 206 146 226C190 256 270 250 312 222Q240 216 190 200C140 186 122 150 118 106Z'),
    zone('menthe', 'M176 230C160 290 130 320 108 318C104 286 130 240 156 218Z'), zone('menthe', 'M254 236C280 280 284 320 270 334C244 318 224 270 226 242Z'),
    ...[[120, 70, 7], [134, 116, 8], [160, 152, 10], [196, 146, 13], [232, 154, 14], [268, 172, 12], [300, 190, 9]].map(([x, y, r]) => zone('violet', ovale(x, y, r))),
    ...petitPoisson(330, 100, 22, 'orange', 'creme'), ...petitPoisson(250, 90, 17, 'bonbon', 'citron'), ...petitPoisson(60, 170, 18, 'jaune', 'corail', -1), ...petitPoisson(190, 310, 20, 'rouge', 'creme', -1),
    algue(30, 390, 90), algue(370, 390, 110), ...corail(330, 392, 60, 'bonbon'), ...corail(75, 394, 56), zone('perle', secteur(210, 376, 6, 28, 0, 330)), zone('ardoise', ovale(210, 376, 9)),
    ...bulles([30, 80, 9], [24, 55, 7], [360, 40, 12], [290, 40, 8])
  ], {yeux: [[92, 72, 7]], traits: 'M52 100Q70 106 86 98'}),

  dessin('spinosaure', 'Spinosaure', [
    zone('menthe', FOND), ...soleil(60, 62, 24), zone('perle', nuage(330, 60, .9)), zone('vert', 'M0 280L0 220Q70 170 130 230Q210 160 290 220Q350 180 400 220L400 280Z'), zone('sable', colline(290)),
    ...serie(9, i => zone(cycle(['rouge', 'orange', 'jaune'], i), poly(128 + i * 20, 200, 122 + i * 21, 170 - 80 * Math.sin((i + .6) / 10 * Math.PI), 143 + i * 21, 170 - 80 * Math.sin((i + 1.6) / 10 * Math.PI), 148 + i * 20, 206 + i * 2))),
    zone('nuit', CORPS_SPINO),
    zone('perle', 'M20 206L110 210C130 240 150 270 300 282L300 310L140 310Q110 250 20 220Z', CORPS_SPINO),
    ...[[150, 206], [185, 204], [220, 208], [255, 218], [285, 236], [320, 256], [350, 254]].map(([x, y]) => zone('turquoise', rect(x - 6, y - 14, 12, 26, 5))),
    zone('nuit', 'M140 236L118 262L104 264L112 276L128 274L156 250Z'),
    ...serie(5, i => zone('creme', poly(32 + i * 14, 212, 43 + i * 14, 212, 37 + i * 14, 224))),
    ...[156, 172, 188, 272, 288, 304].map(x => zone('creme', poly(x, 350, x + 13, 350, x + 6, 338))),
    zone('azur', 'M0 372Q100 350 180 376Q220 390 230 400L0 400Z'), ...petitPoisson(60, 384, 14, 'orange', 'citron'), ...fougere(350, 398, 60), ...fougere(270, 398, 38), ...palmier(376, 310, 130)
  ], {yeux: [[88, 180, 7, 11]], traits: 'M34 194V198'})
]);
