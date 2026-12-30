# Coloriages magiques

Application web de coloriage pour téléphone, en HTML, CSS et JavaScript, sans dépendance à installer.

- **130 dessins en 13 catégories** : animaux, océan, dinosaures, véhicules, espace, nature, gourmandises, contes, fêtes, mandalas, et trois catégories « Expert » de 120 à 330 zones
- **Mode magique** : zones numérotées, avec des couleurs modifiables
- **Mode libre** : pot de peinture, feutre dans la zone choisie et gomme
- Zoom à deux doigts, annulation, export en PNG et sauvegarde dans le navigateur

## Organisation

- `index.html` : l'interface et le coloriage
- `formes.js` : la palette et les formes réutilisables (`ovale`, `etoile`, `nuage`, `fleur`...)
- `morceaux.js` : le découpage des zones en morceaux d'un seul tenant et la place des numéros
- `motifs.js` : les motifs qui remplissent une forme (écailles, losanges, hexagones...)
- `dessins/` : un fichier par catégorie

## Ajouter un dessin

Dans un fichier de `dessins/`, ajouter un appel à `dessin(id, nom, zones, {yeux, traits})`. Les zones vont de l'arrière vers l'avant et portent un nom de couleur : la palette est numérotée automatiquement.

Pour un dessin très détaillé, utiliser `grandDessin(id, nom, () => zones, {yeux, traits})`, qui ne calcule ses zones qu'au premier affichage.

Une fois un dessin en ligne, ajouter ses nouvelles zones à la fin de la liste, sinon les coloriages déjà commencés se décalent.

## Publier une nouvelle version

Augmenter le même numéro dans `version.json` et dans la constante `VERSION` de `index.html` : les téléphones qui ont gardé l'ancienne version se mettent alors à jour tout seuls.
