const GRILLE = 200;
const CASE = TAILLE / GRILLE;
const MARGE_MINIMALE = 3;
const TAILLE_MINIMALE = 8;
const VIDE = -1;

/** Dessine sur une petite toile et renvoie ses pixels. */
const lirePixels = tracer => {
  const toileCachee = document.createElement('canvas');
  toileCachee.width = toileCachee.height = GRILLE;
  const contexte = toileCachee.getContext('2d', {willReadFrequently: true});
  contexte.scale(1 / CASE, 1 / CASE);
  tracer(contexte);
  return contexte.getImageData(0, 0, GRILLE, GRILLE).data;
};

/** Couleur propre à un numéro de zone, qui permet d'écarter les pixels mélangés par le lissage des bords. */
const signature = numero => [numero % 256, (numero >> 8) * 64 + numero * 57 % 64, numero * 97 % 256];

/** Indice de la zone visible dans chaque case de la grille. */
const cartographierZones = modele => {
  const pixels = lirePixels(contexte => modele.zones.forEach((z, i) => {
    contexte.save();
    if (z.masque) contexte.clip(new Path2D(z.masque));
    contexte.fillStyle = `rgb(${signature(i + 1).join()})`;
    contexte.fill(new Path2D(z.trace));
    contexte.restore();
  }));
  return Int16Array.from({length: GRILLE * GRILLE}, (_, i) => {
    const [rouge, vert, bleu] = pixels.subarray(i * 4, i * 4 + 3);
    const numero = (vert >> 6) * 256 + rouge;
    const attendu = signature(numero);
    return numero <= modele.zones.length && attendu[1] === vert && attendu[2] === bleu ? numero - 1 : VIDE;
  });
};

/** Repère les cases occupées par les yeux et les traits, où un numéro serait illisible. */
const cartographierObstacles = modele => {
  const pixels = lirePixels(contexte => {
    contexte.lineWidth = 4;
    contexte.stroke(new Path2D(modele.traits));
    modele.yeux.forEach(([x, y, rayon, blanc]) => contexte.fill(new Path2D(ovale(x, y, blanc ?? rayon))));
  });
  return Uint8Array.from({length: GRILLE * GRILLE}, (_, i) => pixels[i * 4 + 3]);
};

/** Cases situées au-dessus, au-dessous, à gauche et à droite d'une case. */
const voisines = i => {
  const x = i % GRILLE;
  return [
    ...(x > 0 ? [i - 1] : []), ...(x < GRILLE - 1 ? [i + 1] : []),
    ...(i >= GRILLE ? [i - GRILLE] : []), ...(i < GRILLE * (GRILLE - 1) ? [i + GRILLE] : [])
  ];
};

/** Regroupe les cases voisines d'une même zone. */
const separerMorceaux = zones => {
  const vues = new Uint8Array(zones.length);
  const groupes = [];
  zones.forEach((indice, depart) => {
    if (indice === VIDE || vues[depart]) return;
    const cases = [depart];
    vues[depart] = 1;
    for (const i of cases) {
      for (const j of voisines(i)) {
        if (vues[j] || zones[j] !== indice) continue;
        vues[j] = 1;
        cases.push(j);
      }
    }
    groupes.push({zone: indice, cases});
  });
  return groupes;
};

/** Donne à chaque morceau le point le plus éloigné de ses bords, pour y écrire son numéro. */
const placerNumeros = (morceaux, carte, obstacles) => {
  const distances = new Float32Array(GRILLE * GRILLE);
  const estBord = i => i % GRILLE === 0 || i % GRILLE === GRILLE - 1 || i < GRILLE || i >= GRILLE * (GRILLE - 1);
  const memeMorceau = (i, j) => carte[i] === carte[j] && !obstacles[i] && !obstacles[j];
  const avant = [[-1, 1], [-GRILLE, 1], [-GRILLE - 1, 1.4], [-GRILLE + 1, 1.4]];
  const arriere = avant.map(([decalage, cout]) => [-decalage, cout]);
  const rapprocher = (i, directions) => directions.forEach(([decalage, cout]) => {
    distances[i] = Math.min(distances[i], memeMorceau(i, i + decalage) ? distances[i + decalage] + cout : 1);
  });

  for (let i = 0; i < distances.length; i++) {
    distances[i] = estBord(i) ? 1 : Infinity;
    if (!estBord(i)) rapprocher(i, avant);
  }
  for (let i = distances.length - 1; i >= 0; i--) {
    if (!estBord(i)) rapprocher(i, arriere);
    const morceau = morceaux[carte[i]];
    if (!morceau || obstacles[i] || distances[i] * CASE <= morceau.marge) continue;
    Object.assign(morceau, {
      x: (i % GRILLE + .5) * CASE,
      y: (Math.floor(i / GRILLE) + .5) * CASE,
      marge: distances[i] * CASE
    });
  }
};

/** Choisit les morceaux à numéroter : les assez grands, ou tous ceux d'une couleur qui n'a que de petits détails. */
const choisirNumerotes = morceaux => {
  const estGrand = ({marge}) => marge > MARGE_MINIMALE;
  const numerosVisibles = new Set(morceaux.filter(estGrand).map(({numero}) => numero));
  morceaux.forEach(morceau => {
    morceau.numerote = estGrand(morceau) || (!numerosVisibles.has(morceau.numero) && morceau.marge > 0);
  });
};

/**
 * Découpe un modèle en morceaux d'un seul tenant : une zone coupée en deux par une autre donne deux morceaux.
 * @returns {{morceaux: object[], parZone: object[][], carte: Int16Array}} les morceaux, les mêmes rangés par zone, et l'indice de celui que contient chaque case
 */
const decouperModele = modele => {
  const zones = cartographierZones(modele);
  const groupes = separerMorceaux(zones);
  const parIndice = modele.zones.map(() => []);
  groupes.forEach(groupe => parIndice[groupe.zone].push(groupe));
  const carte = new Int16Array(GRILLE * GRILLE).fill(VIDE);
  const morceaux = modele.zones.flatMap((z, indice) => {
    const presents = parIndice[indice];
    const grands = presents.filter(({cases}) => cases.length >= TAILLE_MINIMALE);
    return (grands.length ? grands : [{cases: presents.flatMap(({cases}) => cases)}]).map(({cases}, rang) => (
      {cle: `${indice}-${rang}`, zone: indice, numero: z.numero, cases, x: 0, y: 0, marge: 0}));
  });
  morceaux.forEach((morceau, i) => {
    morceau.cases.forEach(j => { carte[j] = i; });
    delete morceau.cases;
  });
  placerNumeros(morceaux, carte, cartographierObstacles(modele));
  choisirNumerotes(morceaux);
  const parZone = modele.zones.map(() => []);
  morceaux.forEach(morceau => parZone[morceau.zone].push(morceau));
  return {morceaux, parZone, carte};
};

const DECOUPAGES_MAXIMUM = 12;
const decoupages = new Map();

/** Découpage d'un modèle, calculé une seule fois tant qu'il fait partie des derniers utilisés. */
const decoupageDe = modele => {
  const decoupage = decoupages.get(modele.id) ?? decouperModele(modele);
  decoupages.delete(modele.id);
  decoupages.set(modele.id, decoupage);
  if (decoupages.size > DECOUPAGES_MAXIMUM) decoupages.delete(decoupages.keys().next().value);
  return decoupage;
};

/** Morceaux qui composent une zone. */
const morceauxDeZone = (modele, indice) => decoupageDe(modele).parZone[indice];

/** Morceau situé en un point du dessin, ou le plus proche si le point tombe sur un contour. */
const morceauAu = (modele, x, y) => {
  if (x < 0 || y < 0 || x >= TAILLE || y >= TAILLE) return undefined;
  const {morceaux, carte} = decoupageDe(modele);
  const [colonne, ligne] = [Math.floor(x / CASE), Math.floor(y / CASE)];
  for (let rayon = 0; rayon <= 4; rayon++) {
    for (let dy = -rayon; dy <= rayon; dy++) {
      for (let dx = -rayon; dx <= rayon; dx++) {
        const [cx, cy] = [colonne + dx, ligne + dy];
        if (cx < 0 || cy < 0 || cx >= GRILLE || cy >= GRILLE) continue;
        const indice = carte[cy * GRILLE + cx];
        if (indice !== VIDE) return morceaux[indice];
      }
    }
  }
};

const DEMI_FEUTRE = 5;

/** Clés des morceaux touchés par un trait de feutre. */
const morceauxTraverses = (modele, trace) => {
  const {morceaux, carte} = decoupageDe(modele);
  const cles = new Set();
  const tamponner = (x, y) => [{x, y}, ...tour(8, angle => [polaire(x, y, DEMI_FEUTRE, angle)])].forEach(p => {
    if (p.x < 0 || p.y < 0 || p.x >= TAILLE || p.y >= TAILLE) return;
    const indice = carte[Math.floor(p.y / CASE) * GRILLE + Math.floor(p.x / CASE)];
    if (indice !== VIDE) cles.add(morceaux[indice].cle);
  });
  const points = [...trace.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)]);
  points.forEach(([x, y], i) => {
    const [px, py] = points[i - 1] ?? [x, y];
    const pas = Math.max(1, Math.ceil(Math.hypot(x - px, y - py) / CASE));
    for (let k = 1; k <= pas; k++) tamponner(px + (x - px) * k / pas, py + (y - py) * k / pas);
  });
  return cles;
};

/** Tracé qui recouvre toutes les cases d'une grille respectant une condition. */
const tracerCases = condition => {
  const rectangles = [];
  let precedents = new Map();
  for (let y = 0; y < GRILLE; y++) {
    const actuels = new Map();
    for (let x = 0; x < GRILLE; x++) {
      if (!condition(y * GRILLE + x)) continue;
      const debut = x;
      while (x + 1 < GRILLE && condition(y * GRILLE + x + 1)) x++;
      const cle = `${debut}-${x}`;
      const rectangle = precedents.get(cle) ?? {x: debut, y, l: x - debut + 1, h: 0};
      if (!rectangle.h) rectangles.push(rectangle);
      rectangle.h++;
      actuels.set(cle, rectangle);
    }
    precedents = actuels;
  }
  return rectangles.map(({x, y, l, h}) => `M${x * CASE} ${y * CASE}h${l * CASE}v${h * CASE + .4}h${-l * CASE}Z`).join('');
};

/** Partage la grille entre les morceaux d'une zone : la limite passe sous les formes qui les séparent. */
const partagerGrille = ({morceaux, carte}, freres) => {
  const partage = new Int16Array(GRILLE * GRILLE).fill(VIDE);
  const file = [];
  carte.forEach((indice, i) => {
    const rang = indice === VIDE ? VIDE : freres.indexOf(morceaux[indice]);
    if (rang === VIDE) return;
    partage[i] = rang;
    file.push(i);
  });
  for (const i of file) {
    for (const j of voisines(i)) {
      if (partage[j] !== VIDE) continue;
      partage[j] = partage[i];
      file.push(j);
    }
  }
  return partage;
};

/** Tracé qui isole un morceau des autres morceaux de sa zone. */
const decoupeDe = (modele, morceau) => {
  if (!morceau.decoupe) {
    const freres = morceauxDeZone(modele, morceau.zone);
    const partage = partagerGrille(decoupageDe(modele), freres);
    freres.forEach((frere, i) => { frere.decoupe = tracerCases(j => partage[j] === i); });
  }
  return morceau.decoupe;
};
