const TAILLE = 400;
const FOND = 'M0 0L400 0L400 400L0 400Z';

const COULEURS = {
  ciel: '#a5e0f5', azur: '#4fb4ee', bleu: '#2f7fe0', marine: '#4a63b8', nuit: '#6b7fd6',
  lavande: '#c3b1f5', violet: '#8257d8', prune: '#a24a9e', rose: '#ffa6c9', bonbon: '#f0559a',
  rouge: '#e8424a', brique: '#b8432f', corail: '#ff7d5c', orange: '#ff8f2b', abricot: '#ffc48a',
  jaune: '#ffd23a', citron: '#fff07f', creme: '#fff1d6', sable: '#f3d79b', miel: '#d9963f',
  caramel: '#b8743a', brun: '#80502f', vert: '#5cb85c', pomme: '#a2d950', sapin: '#2f8f5f',
  menthe: '#9fe3c4', turquoise: '#35b9ae', gris: '#b9c3d0', ardoise: '#7887a0', perle: '#e3e9f2',
  glacier: '#cdeef5', cyan: '#19c1e0', petrole: '#2b7f95', indigo: '#5b4fc4', lilas: '#dcc6f7',
  framboise: '#c9296a', bordeaux: '#94304f', saumon: '#ff9d8c', chair: '#ffdcc2', moutarde: '#c9a227',
  olive: '#8a9a3b', anis: '#d6ec6f', emeraude: '#12a874', taupe: '#a89684'
};

const arrondi = nombre => Math.round(nombre * 10) / 10;

/** Point situé à une distance et un angle (en degrés) d'un centre. */
const polaire = (cx, cy, rayon, angle) => {
  const radians = angle * Math.PI / 180;
  return {x: arrondi(cx + rayon * Math.cos(radians)), y: arrondi(cy + rayon * Math.sin(radians))};
};

/* ---------- Tracés ---------- */

/**
 * Construit le tracé d'une ellipse.
 * @param {number} cx centre horizontal
 * @param {number} cy centre vertical
 * @param {number} rx rayon horizontal
 * @param {number} [ry=rx] rayon vertical
 * @param {number} [angle=0] rotation en degrés
 * @returns {string} tracé SVG
 */
const ovale = (cx, cy, rx, ry = rx, angle = 0) => {
  const dx = rx * Math.cos(angle * Math.PI / 180);
  const dy = rx * Math.sin(angle * Math.PI / 180);
  const arc = (x, y) => `A${rx} ${ry} ${angle} 1 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
  return `M${(cx - dx).toFixed(1)} ${(cy - dy).toFixed(1)}${arc(cx + dx, cy + dy)}${arc(cx - dx, cy - dy)}Z`;
};

/** Polygone défini par la suite de ses coordonnées x, y. */
const poly = (...coordonnees) => 'M' + coordonnees.map((valeur, i) =>
  (i === 0 ? '' : i % 2 ? ' ' : 'L') + valeur).join('') + 'Z';

/** Rectangle, aux coins arrondis si un rayon est donné. */
const rect = (x, y, l, h, r = 0) => r
  ? `M${x + r} ${y}L${x + l - r} ${y}Q${x + l} ${y} ${x + l} ${y + r}L${x + l} ${y + h - r}Q${x + l} ${y + h} ${x + l - r} ${y + h}L${x + r} ${y + h}Q${x} ${y + h} ${x} ${y + h - r}L${x} ${y + r}Q${x} ${y} ${x + r} ${y}Z`
  : poly(x, y, x + l, y, x + l, y + h, x, y + h);

/** Étoile à cinq branches, ou plus. */
const etoile = (cx, cy, rayon, branches = 5, creux = .5) => poly(...serie(branches * 2, i => {
  const {x, y} = polaire(cx, cy, i % 2 ? rayon * creux : rayon, i * 180 / branches - 90);
  return [x, y];
}));

/** Cœur centré sur un point. */
const coeur = (cx, cy, t) => `M${cx} ${cy + t}C${cx - 1.7 * t} ${cy} ${cx - .8 * t} ${cy - 1.3 * t} ${cx} ${cy - .4 * t}C${cx + .8 * t} ${cy - 1.3 * t} ${cx + 1.7 * t} ${cy} ${cx} ${cy + t}Z`;

/** Nuage posé sur la hauteur y. */
const nuage = (x, y, s = 1) => `M${x - 45 * s} ${y}C${x - 70 * s} ${y - 5 * s} ${x - 60 * s} ${y - 35 * s} ${x - 32 * s} ${y - 28 * s}C${x - 28 * s} ${y - 58 * s} ${x + 15 * s} ${y - 60 * s} ${x + 20 * s} ${y - 32 * s}C${x + 45 * s} ${y - 42 * s} ${x + 68 * s} ${y - 5 * s} ${x + 42 * s} ${y}Z`;

/** Sol bombé qui remplit le bas du dessin. */
const colline = (y, bombe = 30) => `M0 ${y}Q200 ${y - bombe} 400 ${y}L400 400L0 400Z`;

/** Surface de l'eau qui remplit le bas du dessin. */
const vagues = (y, creux = 12) => `M0 ${y}Q25 ${y - creux} 50 ${y}T100 ${y}T150 ${y}T200 ${y}T250 ${y}T300 ${y}T350 ${y}T400 ${y}L400 400L0 400Z`;

/** Pétale pointu allant du rayon r1 au rayon r2 dans une direction. */
const petale = (cx, cy, r1, r2, largeur, angle) => {
  const milieu = Math.hypot((r1 + r2) / 2, largeur);
  const ecart = Math.atan2(largeur, (r1 + r2) / 2) * 180 / Math.PI;
  const [debut, fin, gauche, droite] = [
    polaire(cx, cy, r1, angle), polaire(cx, cy, r2, angle),
    polaire(cx, cy, milieu, angle - ecart), polaire(cx, cy, milieu, angle + ecart)
  ];
  return `M${debut.x} ${debut.y}Q${gauche.x} ${gauche.y} ${fin.x} ${fin.y}Q${droite.x} ${droite.y} ${debut.x} ${debut.y}Z`;
};

/** Portion d'anneau comprise entre deux rayons et deux angles. */
const secteur = (cx, cy, r1, r2, a1, a2) => {
  const [a, b, c, d] = [polaire(cx, cy, r1, a1), polaire(cx, cy, r2, a1), polaire(cx, cy, r2, a2), polaire(cx, cy, r1, a2)];
  const grand = a2 - a1 > 180 ? 1 : 0;
  return `M${a.x} ${a.y}L${b.x} ${b.y}A${r2} ${r2} 0 ${grand} 1 ${c.x} ${c.y}L${d.x} ${d.y}A${r1} ${r1} 0 ${grand} 0 ${a.x} ${a.y}Z`;
};

/** Retourne horizontalement un tracé composé de commandes M, L, C, Q et Z. */
const retourner = trace => {
  let estAbscisse = false;
  return trace.replace(/-?\d+(\.\d+)?/g, nombre => {
    estAbscisse = !estAbscisse;
    return estAbscisse ? arrondi(TAILLE - nombre) : nombre;
  });
};

/* ---------- Répétitions ---------- */

/** Assemble les résultats de n appels successifs. */
const serie = (n, creer) => Array.from({length: n}, (_, i) => creer(i)).flat();

/** Répartit n éléments autour d'un cercle. */
const tour = (n, creer, decalage = 0) => serie(n, i => creer(i * 360 / n + decalage, i));

/** Choisit un élément d'une liste en boucle. */
const cycle = (liste, i) => liste[i % liste.length];

/* ---------- Zones ---------- */

/**
 * Crée une zone à colorier.
 * @param {number|string} numero numéro de couleur à partir de 1, ou nom de couleur
 * @param {string} trace tracé SVG
 * @param {string} [masque] tracé qui limite la zone
 */
const zone = (numero, trace, masque) => ({numero, trace, masque});

/** Deux ellipses symétriques par rapport au milieu du dessin. */
const paire = (numero, cx, cy, rx, ry = rx, angle = 0) => [
  zone(numero, ovale(cx, cy, rx, ry, angle)),
  zone(numero, ovale(TAILLE - cx, cy, rx, ry, -angle))
];

/** Un tracé et son symétrique. */
const miroir = (numero, trace, masque) => [
  zone(numero, trace, masque),
  zone(numero, retourner(trace), masque)
];

/** Une fleur à cinq pétales. */
const fleur = (petales, coeurFleur, cx, cy, rayon) => [
  ...tour(5, angle => {
    const {x, y} = polaire(cx, cy, rayon, angle - 90);
    return zone(petales, ovale(x, y, rayon * .72));
  }),
  zone(coeurFleur, ovale(cx, cy, rayon * .6))
];

/** Un soleil entouré de rayons. */
const soleil = (cx, cy, rayon) => [
  ...tour(12, angle => zone('orange', petale(cx, cy, rayon * .8, rayon * 1.7, rayon * .45, angle))),
  zone('jaune', ovale(cx, cy, rayon))
];

/** Plusieurs étoiles données par [x, y, rayon]. */
const etoiles = (...liste) => liste.map(([x, y, rayon]) => zone('citron', etoile(x, y, rayon)));

/** Plusieurs bulles données par [x, y, rayon]. */
const bulles = (...liste) => liste.map(([x, y, rayon]) => zone('perle', ovale(x, y, rayon)));

/** Un sapin à trois étages. */
const sapin = (x, bas, t, couleur = 'sapin') => [
  zone('brun', rect(x - t * .08, bas - t * .2, t * .16, t * .2)),
  ...serie(3, i => zone(couleur, poly(x - t * (.38 - i * .08), bas - t * (.15 + i * .25), x, bas - t * (.55 + i * .22), x + t * (.38 - i * .08), bas - t * (.15 + i * .25))))
];

/** Un arbre rond. */
const arbre = (x, bas, t, couleur = 'vert') => [
  zone('brun', rect(x - t * .08, bas - t * .5, t * .16, t * .5)),
  zone(couleur, ovale(x - t * .2, bas - t * .55, t * .22)),
  zone(couleur, ovale(x + t * .2, bas - t * .55, t * .22)),
  zone(couleur, ovale(x, bas - t * .75, t * .27))
];

/** Une roue avec sa jante et son moyeu. */
const roue = (cx, cy, rayon, moyeu = 'jaune') => [
  zone('ardoise', ovale(cx, cy, rayon)),
  zone('perle', ovale(cx, cy, rayon * .62)),
  zone(moyeu, ovale(cx, cy, rayon * .28))
];

/** Un petit poisson rayé ; sens vaut 1 vers la gauche et -1 vers la droite. */
const petitPoisson = (x, y, t, corps, detail, sens = 1) => {
  const silhouette = ovale(x, y, t, t * .62);
  return [
    zone(detail, poly(x + sens * t * .8, y, x + sens * t * 1.6, y - t * .6, x + sens * t * 1.6, y + t * .6)),
    zone(corps, silhouette),
    zone(detail, rect(x - t * .15, y - t, t * .4, t * 2), silhouette)
  ];
};

/** Une algue ondulante. */
const algue = (x, bas, h, couleur = 'vert') => zone(couleur,
  `M${x - 10} ${bas}C${x - 34} ${bas - h * .35} ${x + 16} ${bas - h * .55} ${x - 4} ${bas - h}C${x + 34} ${bas - h * .6} ${x - 8} ${bas - h * .35} ${x + 12} ${bas}Z`);

/** Un corail à branches rondes. */
const corail = (x, bas, t, couleur = 'corail') => [
  zone(couleur, ovale(x - t * .42, bas - t * .55, t * .14, t * .34, -28)),
  zone(couleur, ovale(x + t * .42, bas - t * .6, t * .14, t * .36, 28)),
  zone(couleur, `M${x - t * .3} ${bas}C${x - t * .1} ${bas - t * .4} ${x - t * .25} ${bas - t} ${x} ${bas - t * 1.1}C${x + t * .25} ${bas - t} ${x + t * .1} ${bas - t * .4} ${x + t * .3} ${bas}Z`)
];

/**
 * Crée un dessin dont les zones sont nommées par couleur, et numérote sa palette.
 * @param {string} id identifiant unique, utilisé dans l'adresse et la sauvegarde
 * @param {string} nom nom affiché
 * @param {object[]} zones zones de l'arrière vers l'avant
 * @param {object} [details]
 * @param {number[][]} [details.yeux] yeux [x, y, rayon, rayon du blanc]
 * @param {string} [details.traits] traits non coloriables
 */
const dessin = (id, nom, zones, {yeux = [], traits = ''} = {}) => {
  const noms = [...new Set(zones.map(z => z.numero))];
  return {
    id, nom, yeux, traits,
    palette: noms.map(couleur => COULEURS[couleur]),
    zones: zones.map(z => ({...z, numero: noms.indexOf(z.numero) + 1}))
  };
};

/** Crée un dessin très détaillé, dont les zones ne sont calculées qu'au premier affichage. */
const grandDessin = (id, nom, creerZones, details) => {
  let complet;
  const obtenir = () => complet ??= dessin(id, nom, creerZones(), details);
  return {
    id, nom, yeux: details?.yeux ?? [], traits: details?.traits ?? '',
    get palette() { return obtenir().palette; },
    get zones() { return obtenir().zones; }
  };
};

const CATEGORIES = [];

/** Ajoute une catégorie, illustrée par l'un de ses dessins. */
const ajouterCategorie = (id, nom, couverture, dessins) => CATEGORIES.push({id, nom, couverture, dessins});
