/** Couronne de disques à deux anneaux. */
const cibles = (n, distance, rayon, exterieurs, interieurs, decalage = 0) =>
  [...perles(n, distance, rayon, exterieurs, decalage), ...perles(n, distance, rayon * .5, interieurs, decalage)];

/** Couronne de pétales doublés d'un cœur plus clair. */
const petalesDoubles = (n, r1, r2, largeur, exterieurs, interieurs, decalage = 0) =>
  [...petales(n, r1, r2, largeur, exterieurs, decalage), ...petales(n, r1 + (r2 - r1) * .22, r2 - (r2 - r1) * .16, largeur * .48, interieurs, decalage)];

/** Couronne de losanges. */
const cristaux = (n, r1, r2, largeur, couleurs, decalage = 0) => tour(n, (a, i) => {
  const milieu = (r1 + r2) / 2;
  const points = [polaire(200, 200, r1, a), polaire(200, 200, milieu, a - largeur), polaire(200, 200, r2, a), polaire(200, 200, milieu, a + largeur)];
  return zone(cycle(couleurs, i), poly(...points.flatMap(p => [p.x, p.y])));
}, decalage - 90);

/** Éventails placés dans les quatre coins. */
const eventails = (...couronnes) => [[0, 0, 0], [400, 0, 90], [400, 400, 180], [0, 400, 270]].flatMap(([x, y, depart]) =>
  couronnes.flatMap(([r1, r2, n, couleurs]) => serie(n, i => zone(cycle(couleurs, i), secteur(x, y, r1, r2, depart + i * 90 / n, depart + (i + 1) * 90 / n)))));

ajouterCategorie('grands-mandalas', 'Expert : mandalas', 'mandala-royal', [
  grandDessin('mandala-royal', 'Royal', () => [
    zone('indigo', FOND), ...eventails([62, 84, 5, ['bonbon', 'lilas']], [36, 62, 4, ['violet', 'jaune']], [.1, 36, 2, ['framboise', 'orange']]),
    ...perles(24, 178, 24, ['violet', 'lavande', 'bleu']), ...perles(24, 187, 8, ['citron', 'cyan']), disque('marine', 172), ...couronne(24, 152, 171, ['jaune', 'orange', 'corail']), ...petalesDoubles(16, 84, 151, 26, ['framboise', 'rose'], ['creme', 'citron']), ...cristaux(16, 118, 149, 4, ['turquoise', 'emeraude'], 11.25),
    disque('bleu', 90), ...couronne(20, 72, 89, ['azur', 'glacier']), ...cibles(10, 58, 13, ['rouge', 'miel'], ['citron', 'perle']), ...petales(10, 14, 46, 15, ['anis', 'vert']), disque('jaune', 17), zone('framboise', etoile(200, 200, 13, 6, .55))
  ]),
  grandDessin('mandala-rosace', 'Rosace', () => [
    zone('chair', FOND), ...eventails([70, 92, 6, ['saumon', 'miel']], [44, 70, 4, ['brique', 'abricot']], [.1, 44, 3, ['jaune', 'corail', 'orange']]),
    disque('brun', 194), ...couronne(36, 174, 192, ['rouge', 'jaune', 'bleu', 'vert']), ...pointes(18, 136, 172, ['violet', 'cyan', 'orange']), ...perles(18, 164, 9, ['citron', 'rose'], 10), ...couronne(18, 116, 136, ['petrole', 'menthe', 'azur']), ...petalesDoubles(12, 50, 116, 25, ['bonbon', 'rouge', 'framboise'], ['chair', 'jaune']), ...cristaux(12, 78, 114, 6, ['emeraude', 'pomme'], 15), disque('indigo', 54), ...couronne(12, 36, 53, ['lilas', 'violet']), ...petales(12, 6, 36, 9, ['citron', 'orange']), disque('rouge', 9)
  ]),
  grandDessin('mandala-tropical', 'Tropical', () => [
    ...fondMotif(triangles(66), ['menthe', 'glacier', 'anis', 'ciel']), ...petalesDoubles(18, 80, 198, 34, ['emeraude', 'vert', 'sapin'], ['anis', 'pomme']), ...petalesDoubles(18, 80, 168, 27, ['bonbon', 'orange', 'jaune'], ['creme', 'rouge', 'corail'], 10),
    disque('petrole', 110), ...cibles(18, 96, 13, ['jaune', 'cyan', 'framboise'], ['violet', 'perle']), ...couronne(18, 64, 82, ['turquoise', 'citron']), ...petalesDoubles(9, 16, 64, 22, ['rouge', 'saumon', 'framboise'], ['jaune', 'chair']), disque('miel', 20), ...perles(6, 12, 5.5, ['brun']), disque('jaune', 6)
  ]),
  grandDessin('mandala-glace', 'Cristal de glace', () => [
    ...fondMotif(hexagones(57), ['marine', 'nuit', 'indigo', 'bleu']), ...petalesDoubles(12, 60, 197, 30, ['azur', 'ciel'], ['perle', 'glacier']), ...cristaux(12, 120, 186, 7, ['lilas', 'lavande', 'violet'], 15), ...cristaux(12, 138, 170, 3.4, ['cyan', 'rose'], 15), ...cibles(12, 124, 12, ['turquoise', 'menthe'], ['citron'], 15),
    disque('petrole', 104), ...couronne(24, 84, 102, ['perle', 'cyan', 'glacier']), ...petalesDoubles(12, 34, 84, 19, ['bleu', 'violet'], ['ciel', 'rose']), ...perles(12, 72, 6.5, ['jaune'], 15), disque('indigo', 40), zone('glacier', etoile(200, 200, 38, 6, .6)), ...couronne(6, 10, 22, ['cyan', 'lilas']), disque('perle', 10)
  ]),
  grandDessin('mandala-epices', 'Épices', () => [
    ...fondMotif(losanges(57), ['creme', 'sable', 'chair', 'abricot']), disque('brun', 193), ...perles(30, 180, 19, ['miel', 'orange', 'moutarde']), ...perles(30, 186, 6, ['rouge', 'creme']), disque('bordeaux', 166), ...pointes(30, 142, 165, ['jaune', 'saumon', 'corail']), ...cibles(15, 126, 14, ['olive', 'emeraude', 'petrole'], ['citron', 'orange']), ...petales(15, 100, 140, 9, ['chair'], 12), ...couronne(30, 92, 108, ['brique', 'jaune']), ...petalesDoubles(10, 26, 91, 27, ['framboise', 'orange'], ['citron', 'rose']), ...perles(10, 78, 7.5, ['turquoise'], 18), disque('moutarde', 32), ...petales(10, 4, 31, 10, ['rouge', 'creme']), disque('brun', 7)
  ]),
  grandDessin('mandala-ocean', 'Profondeurs', () => [
    ...fondMotif(ecailles(50), ['azur', 'cyan', 'ciel', 'glacier']), disque('marine', 192), ...perles(20, 170, 26, ['turquoise', 'petrole', 'menthe']), ...perles(20, 150, 24, ['bleu', 'cyan', 'indigo'], 9), ...perles(20, 129, 21, ['saumon', 'corail', 'jaune']), ...perles(20, 110, 18, ['violet', 'lilas'], 9), disque('petrole', 98), ...tour(10, (a, i) => { const p = polaire(200, 200, 78, a); return zone(cycle(['orange', 'bonbon'], i), etoile(p.x, p.y, 17)); }), ...couronne(16, 40, 56, ['citron', 'emeraude']), ...petalesDoubles(8, 6, 40, 15, ['rouge', 'rose'], ['creme']), disque('jaune', 9)
  ]),
  grandDessin('mandala-galaxie', 'Galaxie', () => [
    zone('marine', FOND), ...serie(34, i => { const p = polaire(200, 200, 208 + (i * 37) % 62, i * 137.5); return zone(cycle(['citron', 'glacier', 'rose'], i), etoile(p.x, p.y, 8 + i % 3 * 2)); }), disque('indigo', 190),
    ...serie(4, k => tour(20, (a, i) => zone(cycle([['violet', 'lilas', 'prune'], ['bonbon', 'framboise', 'rose'], ['orange', 'jaune', 'corail'], ['cyan', 'azur', 'glacier']][k], i), petale(...Object.values(polaire(200, 200, 116 - k * 28, a + k * 9)), 0, 74 - k * 13, 17 - k * 3, a + 42)))), ...perles(20, 180, 6.5, ['citron', 'turquoise'], 4),
    disque('nuit', 44), ...couronne(12, 28, 43, ['jaune', 'violet', 'menthe']), zone('creme', etoile(200, 200, 27, 8, .6)), disque('orange', 10)
  ]),
  grandDessin('mandala-jardin', 'Jardin secret', () => [
    ...fondMotif(carreaux(50), ['anis', 'menthe', 'citron', 'pomme']), disque('sapin', 194), ...tour(12, (a, i) => { const p = polaire(200, 200, 160, a); return fleur(cycle(['bonbon', 'orange', 'violet', 'cyan'], i), 'jaune', p.x, p.y, 17); }), ...tour(12, a => { const p = polaire(200, 200, 132, a + 15); return [zone('pomme', petale(p.x, p.y, 0, 58, 13, a + 15)), zone('vert', petale(p.x, p.y, 0, 34, 9, a + 65)), zone('vert', petale(p.x, p.y, 0, 34, 9, a - 35))]; }),
    disque('emeraude', 122), ...couronne(24, 104, 121, ['creme', 'rose', 'saumon']), ...tour(8, (a, i) => { const p = polaire(200, 200, 78, a); return fleur(cycle(['rouge', 'lilas'], i), 'citron', p.x, p.y, 13); }), ...cristaux(8, 62, 102, 7, ['turquoise', 'olive'], 112.5), disque('prune', 50), ...petalesDoubles(8, 8, 49, 17, ['framboise', 'corail'], ['chair', 'jaune']), disque('jaune', 11)
  ]),
  grandDessin('mandala-labyrinthe', 'Labyrinthe', () => [
    ...fondMotif(briques(50, 25), ['gris', 'perle', 'taupe', 'ardoise']), disque('ardoise', 195),
    ...[[30, 176, 194, ['rouge', 'orange', 'jaune']], [30, 157, 176, ['vert', 'anis', 'emeraude']], [24, 138, 157, ['cyan', 'bleu', 'glacier']], [24, 119, 138, ['violet', 'rose', 'framboise']], [18, 100, 119, ['jaune', 'saumon', 'brique']], [18, 81, 100, ['turquoise', 'petrole', 'menthe']], [12, 62, 81, ['bonbon', 'lilas', 'indigo']], [12, 43, 62, ['citron', 'corail', 'miel']], [6, 22, 43, ['azur', 'creme', 'prune']]].flatMap(([n, r1, r2, c], k) => couronne(n, r1, r2, c, k % 2 ? 180 / n : 0)), disque('rouge', 22), zone('citron', etoile(200, 200, 19, 5, .5))
  ]),
  grandDessin('mandala-carnaval', 'Carnaval', () => [
    ...fondMotif(cocardes(57), ['lilas', 'rose', 'citron', 'menthe', 'framboise', 'orange', 'cyan']), zone('violet', etoile(200, 200, 198, 12, .82)), ...cibles(12, 170, 14, ['jaune', 'rouge', 'cyan'], ['perle', 'indigo'], 0), disque('bordeaux', 154), ...pointes(24, 126, 152, ['orange', 'citron', 'bonbon', 'turquoise']), ...couronne(24, 110, 126, ['bleu', 'perle', 'rouge']), ...tour(12, (a, i) => { const p = polaire(200, 200, 90, a - 90); return [zone(cycle(['framboise', 'jaune', 'emeraude'], i), coeur(p.x, p.y, 17)), zone('creme', coeur(p.x, p.y, 7.5))]; }), disque('indigo', 68), ...petalesDoubles(12, 20, 67, 14, ['cyan', 'rose', 'jaune'], ['violet', 'rouge']), disque('orange', 24), zone('citron', etoile(200, 200, 22, 8, .6)), disque('framboise', 8)
  ])
]);
