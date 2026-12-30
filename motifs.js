const contexteMotifs = document.createElement('canvas').getContext('2d');

/** Vérifie qu'un disque touche une forme. */
const toucheForme = (forme, x, y, rayon) => contexteMotifs.isPointInPath(forme, x, y)
  || tour(8, angle => [polaire(x, y, rayon * .8, angle)]).some(p => contexteMotifs.isPointInPath(forme, p.x, p.y));

/**
 * Remplit une forme avec un motif répété.
 * @param {string} trace tracé de la forme
 * @param {number[]} boite cadre [x, y, largeur, hauteur] qui contient la forme
 * @param {(boite: number[]) => object[]} motif générateur de pièces {trace, x, y, rayon, rang}
 * @param {string[]} couleurs couleurs utilisées en boucle
 * @returns {object[]} la forme elle-même, puis les pièces du motif
 */
const mosaique = (trace, boite, motif, couleurs) => {
  const forme = new Path2D(trace);
  return [zone(couleurs[0], trace), ...motif(boite)
    .filter(({x, y, rayon}) => toucheForme(forme, x, y, rayon))
    .map(piece => zone(cycle(couleurs, piece.rang), piece.trace, trace))];
};

/** Parcourt une grille de cases ; un rang sur deux est décalé de la valeur donnée. */
const quadriller = ([x, y, l, h], pasX, pasY, decalage, creer) =>
  serie(Math.ceil(h / pasY) + 2, j => serie(Math.ceil(l / pasX) + 2, i =>
    creer(arrondi(x + (i - .5) * pasX + (j % 2) * decalage), arrondi(y + (j - .5) * pasY), i, j)));

/** Écailles arrondies qui se recouvrent vers le bas. */
const ecailles = pas => boite => quadriller(boite, pas, pas * .62, pas / 2, (x, y, i, j) =>
  [{trace: ovale(x, y, pas * .56), x, y: y + pas * .3, rayon: pas * .4, rang: i + 2 * j}]).reverse();

/** Losanges jointifs. */
const losanges = pas => boite => quadriller(boite, pas, pas / 2, pas / 2, (x, y, i, j) =>
  [{trace: poly(x - pas / 2, y, x, y - pas / 2, x + pas / 2, y, x, y + pas / 2), x, y, rayon: pas * .35, rang: i + 2 * j}]);

/** Carreaux alignés. */
const carreaux = (pas, hauteur = pas) => boite => quadriller(boite, pas, hauteur, 0, (x, y, i, j) =>
  [{trace: rect(x - pas / 2, y - hauteur / 2, pas, hauteur), x, y, rayon: Math.min(pas, hauteur) / 2, rang: i + 2 * j}]);

/** Briques décalées d'un rang à l'autre. */
const briques = (longueur, hauteur) => boite => quadriller(boite, longueur, hauteur, longueur / 2, (x, y, i, j) =>
  [{trace: rect(x - longueur / 2, y - hauteur / 2, longueur, hauteur), x, y, rayon: longueur / 2, rang: i + 2 * j}]);

/** Triangles pointant tour à tour vers le haut et vers le bas. */
const triangles = pas => boite => quadriller(boite, pas / 2, pas * .8, 0, (x, y, i, j) => {
  const sens = (i + j) % 2 ? 1 : -1;
  const demi = pas * .4 * sens;
  return [{trace: poly(x - pas / 2, y - demi, x + pas / 2, y - demi, x, y + demi), x, y, rayon: pas * .35, rang: i + 3 * j}];
});

/** Hexagones en nid d'abeille. */
const hexagones = pas => boite => quadriller(boite, pas, pas * .866, pas / 2, (x, y, i, j) =>
  [{trace: poly(...tour(6, angle => { const p = polaire(x, y, pas * .577, angle + 30); return [p.x, p.y]; })), x, y, rayon: pas * .5, rang: i + 2 * j}]);

/** Bandes horizontales. */
const bandes = pas => ([x, y, l, h]) => serie(Math.ceil(h / pas), j =>
  [{trace: rect(x, y + j * pas, l, pas), x: x + l / 2, y: y + (j + .5) * pas, rayon: l / 2, rang: j}]);

/** Bandes verticales. */
const rayures = pas => ([x, y, l, h]) => serie(Math.ceil(l / pas), i =>
  [{trace: rect(x + i * pas, y, pas, h), x: x + (i + .5) * pas, y: y + h / 2, rayon: h / 2, rang: i}]);

/** Fleurs à quatre pétales sur un fond uni. */
const fleurons = pas => boite => quadriller(boite, pas, pas, 0, (x, y, i, j) => [
  ...tour(4, angle => { const p = polaire(x, y, pas * .26, angle + 45); return [{trace: petale(x, y, 0, pas * .56, pas * .24, angle + 45), x: p.x, y: p.y, rayon: pas * .16, rang: 1 + (i + j) % 4}]; }),
  {trace: ovale(x, y, pas * .13), x, y, rayon: pas * .12, rang: 5}
]);

/** Disques entourés d'un anneau. */
const cocardes = pas => boite => quadriller(boite, pas, pas * .87, pas / 2, (x, y, i, j) => [
  {trace: ovale(x, y, pas * .42), x, y, rayon: pas * .4, rang: 1 + (i + j) % 3},
  {trace: ovale(x, y, pas * .2), x, y, rayon: pas * .18, rang: 4 + (i + 2 * j) % 3}
]);

const PAGE = [0, 0, 400, 400];

/** Fond de page entièrement recouvert par un motif. */
const fondMotif = (motif, couleurs) => mosaique(FOND, PAGE, motif, couleurs);

/** Feuille à deux moitiés, avec sa nervure centrale. */
const feuilleDouble = (x, y, t, angle, couleur1, couleur2) => {
  const [bout, gauche, droite] = [polaire(x, y, t, angle), polaire(x, y, t * .62, angle - 34), polaire(x, y, t * .62, angle + 34)];
  return [zone(couleur1, `M${x} ${y}Q${gauche.x} ${gauche.y} ${bout.x} ${bout.y}Z`), zone(couleur2, `M${x} ${y}Q${droite.x} ${droite.y} ${bout.x} ${bout.y}Z`)];
};
