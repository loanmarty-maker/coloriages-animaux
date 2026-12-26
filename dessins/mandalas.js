const CENTRE = 200;

/** Couronne de pétales. */
const petales = (n, r1, r2, largeur, couleurs, decalage = 0) => tour(n, (a, i) => zone(cycle(couleurs, i), petale(CENTRE, CENTRE, r1, r2, largeur, a)), decalage - 90);

/** Couronne de disques. */
const perles = (n, distance, rayon, couleurs, decalage = 0) => tour(n, (a, i) => { const p = polaire(CENTRE, CENTRE, distance, a); return zone(cycle(couleurs, i), ovale(p.x, p.y, rayon)); }, decalage - 90);

/** Couronne de portions d'anneau. */
const couronne = (n, r1, r2, couleurs, decalage = 0) => tour(n, (a, i) => zone(cycle(couleurs, i), secteur(CENTRE, CENTRE, r1, r2, a - 180 / n, a + 180 / n)), decalage - 90);

/** Couronne de triangles pointant vers l'extérieur. */
const pointes = (n, r1, r2, couleurs, decalage = 0) => tour(n, (a, i) => {
  const [p, q, r] = [polaire(CENTRE, CENTRE, r1, a - 180 / n), polaire(CENTRE, CENTRE, r2, a), polaire(CENTRE, CENTRE, r1, a + 180 / n)];
  return zone(cycle(couleurs, i), poly(p.x, p.y, q.x, q.y, r.x, r.y));
}, decalage - 90);

/** Disque central. */
const disque = (couleur, rayon) => zone(couleur, ovale(CENTRE, CENTRE, rayon));

/** Motif répété dans les quatre coins. */
const coins = (couleur1, couleur2) => [[0, 0], [400, 0], [0, 400], [400, 400]].flatMap(([x, y]) => [zone(couleur1, ovale(x, y, 66)), zone(couleur2, ovale(x, y, 42)), zone(couleur1, ovale(x, y, 20))]);

ajouterCategorie('mandalas', 'Mandalas', 'mandala-fleur', [
  dessin('mandala-fleur', 'Fleur', [
    zone('creme', FOND), ...coins('rose', 'bonbon'), ...petales(12, 90, 192, 38, ['violet', 'lavande']), ...petales(12, 110, 170, 18, ['jaune', 'citron']), disque('perle', 122), ...petales(12, 40, 138, 34, ['bonbon', 'corail'], 15), ...petales(12, 60, 116, 15, ['citron'], 15), disque('turquoise', 62), ...perles(12, 50, 9, ['citron', 'orange']), ...petales(8, 6, 40, 14, ['bleu', 'azur']), disque('jaune', 13)
  ]),
  dessin('mandala-soleil', 'Soleil', [
    zone('ciel', FOND), ...coins('azur', 'perle'), ...pointes(16, 130, 194, ['orange', 'rouge']), ...pointes(16, 130, 166, ['citron', 'jaune']), ...couronne(16, 104, 132, ['jaune', 'corail', 'orange']), ...perles(16, 118, 8, ['creme']), disque('rouge', 104), ...petales(16, 30, 102, 18, ['jaune', 'orange']), disque('brique', 50), ...petales(8, 8, 48, 15, ['citron', 'corail']), disque('rouge', 14)
  ]),
  dessin('mandala-flocon', 'Flocon', [
    zone('marine', FOND), ...coins('nuit', 'azur'), ...petales(6, 60, 194, 26, ['perle']), ...petales(6, 60, 178, 40, ['azur'], 30), ...petales(6, 90, 160, 16, ['ciel'], 30), ...petales(6, 90, 172, 11, ['bleu']), ...tour(6, a => [-1, 1].flatMap(s => [112, 142].map((d, i) => { const p = polaire(CENTRE, CENTRE, d, a - 90); return zone(cycle(['menthe', 'turquoise'], i), petale(p.x, p.y, 4, 40 - i * 8, 9, a - 90 + s * 52)); }))), disque('nuit', 84), ...couronne(12, 60, 82, ['ciel', 'azur']), ...petales(12, 10, 58, 13, ['perle', 'lavande']), ...perles(6, 72, 7, ['citron']), disque('bleu', 20), zone('perle', etoile(200, 200, 15, 6, .5))
  ]),
  dessin('mandala-etoile', 'Étoile', [
    zone('nuit', FOND), ...coins('violet', 'prune'), disque('marine', 190), zone('jaune', etoile(200, 200, 188, 8, .72)), zone('orange', etoile(200, 200, 160, 8, .7)), ...perles(8, 162, 8, ['rouge'], 0), ...tour(8, a => { const p = polaire(200, 200, 164, a + 22.5 - 90); return zone('citron', etoile(p.x, p.y, 17)); }), disque('bonbon', 104), ...pointes(16, 70, 102, ['violet', 'citron']), disque('turquoise', 70), zone('citron', etoile(200, 200, 68, 8, .55)), ...couronne(8, 16, 34, ['corail', 'azur']), disque('jaune', 16)
  ]),
  dessin('mandala-coeurs', 'Cœurs', [
    zone('rose', FOND), ...coins('rouge', 'creme'), disque('creme', 192), ...tour(10, (a, i) => { const p = polaire(200, 200, 160, a - 90); return [zone(cycle(['rouge', 'bonbon'], i), coeur(p.x, p.y, 27)), zone(cycle(['rose', 'citron'], i), coeur(p.x, p.y, 12))]; }), ...perles(10, 164, 7, ['violet'], 18), ...couronne(20, 104, 124, ['violet', 'lavande']), disque('perle', 104), ...tour(6, (a, i) => { const p = polaire(200, 200, 70, a - 90); return [zone(cycle(['corail', 'orange'], i), coeur(p.x, p.y, 22)), zone('citron', coeur(p.x, p.y, 9))]; }), ...perles(6, 86, 7, ['turquoise'], 30), disque('jaune', 36), zone('rouge', coeur(200, 200, 20))
  ]),
  dessin('mandala-plumes', 'Plumes de paon', [
    zone('menthe', FOND), ...coins('vert', 'citron'), ...petales(14, 40, 194, 40, ['turquoise', 'vert']), ...perles(14, 146, 23, ['jaune', 'citron']), ...perles(14, 146, 15, ['bleu', 'violet']), ...perles(14, 146, 6.5, ['perle']), ...petales(14, 40, 124, 22, ['pomme', 'menthe'], 12.857), disque('bleu', 74), ...perles(14, 62, 8.5, ['jaune', 'corail']), ...petales(7, 6, 50, 19, ['azur', 'turquoise', 'menthe']), disque('orange', 14)
  ]),
  dessin('mandala-vitrail', 'Vitrail', [
    zone('gris', FOND), ...coins('ardoise', 'azur'), ...couronne(12, 152, 192, ['rouge', 'jaune', 'bleu']), ...perles(12, 172, 12, ['perle', 'citron', 'ciel']), ...couronne(12, 120, 152, ['violet', 'vert'], 15), ...couronne(12, 84, 120, ['orange', 'azur', 'bonbon']), ...pointes(12, 84, 118, ['citron', 'menthe']), ...couronne(6, 46, 84, ['bleu', 'rouge', 'jaune'], 30), ...petales(6, 20, 82, 17, ['perle']), disque('violet', 40), ...petales(6, 4, 38, 14, ['jaune', 'orange']), disque('rouge', 10)
  ]),
  dessin('mandala-lotus', 'Lotus', [
    zone('lavande', FOND), ...coins('prune', 'rose'), ...petales(16, 60, 194, 34, ['prune']), ...petales(16, 60, 176, 32, ['bonbon'], 11.25), ...petales(16, 60, 150, 26, ['rose', 'corail']), ...petales(16, 60, 122, 20, ['creme'], 11.25), disque('vert', 78), ...couronne(16, 60, 78, ['pomme', 'sapin']), disque('jaune', 58), ...perles(10, 44, 9.5, ['orange', 'miel']), ...perles(5, 20, 9, ['caramel']), disque('citron', 9)
  ]),
  dessin('mandala-papillons', 'Papillons', [
    zone('citron', FOND), ...coins('orange', 'corail'), disque('creme', 194), ...tour(8, (a, i) => { const p = polaire(200, 200, 146, a - 90); const q = (r, d) => polaire(p.x, p.y, r, a - 90 + d); const aile = (r, d, c, rx, ry, s) => { const m = q(r, d); return zone(c, ovale(m.x, m.y, rx, ry, a - 90 + s)); }; const [c, d] = i % 2 ? ['azur', 'perle'] : ['bonbon', 'jaune']; return [aile(27, 52, c, 24, 16, 52), aile(27, -52, c, 24, 16, -52), aile(20, 128, d, 17, 12, 128), aile(20, -128, d, 17, 12, -128), aile(28, 52, d, 9, 6, 52), aile(28, -52, d, 9, 6, -52), zone('brun', ovale(p.x, p.y, 28, 5.5, a - 90))]; }), ...couronne(16, 84, 106, ['violet', 'turquoise']), disque('menthe', 84), ...petales(16, 20, 82, 14, ['vert', 'pomme']), disque('corail', 38), ...petales(8, 4, 36, 12, ['citron', 'creme']), disque('rouge', 9)
  ]),
  dessin('mandala-geometrique', 'Géométrique', [
    ...serie(8, j => serie(8, i => zone((i + j) % 2 ? 'gris' : 'perle', rect(i * 50, j * 50, 50, 50)))), disque('ardoise', 192), ...pointes(24, 160, 190, ['jaune', 'corail']), ...couronne(12, 136, 160, ['turquoise', 'bleu']), zone('violet', etoile(200, 200, 136, 6, .577)), ...tour(6, (a, i) => zone(cycle(['orange', 'rouge'], i), petale(200, 200, 84, 130, 16, a - 90))), ...perles(6, 108, 15, ['citron'], 30), ...perles(6, 108, 7, ['bonbon'], 30), zone('azur', etoile(200, 200, 78, 12, .72)), ...couronne(6, 24, 50, ['jaune', 'vert', 'bonbon']), disque('perle', 24), zone('rouge', etoile(200, 200, 20, 6, .577))
  ])
]);
