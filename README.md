# La Dernière Levée

Jeu narratif d'horreur psychologique, cryptique, **à jouer une fois, en une soirée**.
Application web progressive (PWA) pensée d'abord pour iPhone et iPad, et adaptée aux tablettes Android
(format de référence : Samsung Galaxy Tab A9+) : installable depuis Safari, Chrome ou Samsung Internet,
jouable hors connexion, entièrement tactile. En français (architecture prête pour d'autres langues).

> **Sans révélations.** Ce fichier, comme tout ce qui se trouve hors de `docs/SPOILERS/`, ne dévoile rien du
> récit. Le dossier `docs/SPOILERS/` contient le scénario, les secrets et les fins : ne l'ouvrez pas avant
> d'avoir joué. Les fichiers `app/js/locales/` (textes du jeu) et `app/js/core/night.js` (déroulé) sont
> eux aussi des révélations.

## Ce que c'est

- Une seule veillée, d'une heure environ (estimation ; aucune séance humaine ne l'a encore mesurée), qui
  s'enregistre seule et se reprend à tout moment.
- Aucune publicité, aucun achat, aucun compte, aucune collecte de données, aucun serveur : un site statique.
- Aucune image ni aucun son enregistrés : le décor est peint et éclairé par le programme, image par image,
  et le son est synthétisé.
- Aucune dépendance à l'exécution : JavaScript natif (modules ES), HTML, CSS. Poids total : environ 1,5 Mo.

## Jouer

En local, sur un ordinateur (Node 18 ou plus récent) :

```bash
node tools/serve.mjs 8080 app
```

puis ouvrir `http://localhost:8080/`. Pour l'installer sur iPhone, iPad ou tablette Android (écran d'accueil,
hors connexion), le dossier `app/` doit être servi en **HTTPS** : voir
[`docs/INSTALLATION.md`](docs/INSTALLATION.md), qui décrit aussi un essai sur tablette Android par câble, sans
mise en ligne.

## Arborescence

| Chemin | Contenu |
|---|---|
| `app/` | **Le jeu** (ce dossier, et lui seul, est à mettre en ligne) |
| `app/js/core/` | Règles du jeu de cartes, adversaires, déroulé de la nuit, sauvegarde par journal (⚠️ `night.js` : révélations) |
| `app/js/ui/` | Moteur de la scène (canvas : matière, lumière, émission, tirage), interface de jeu, écrans |
| `app/js/ui/art/` | Le dessin : salle, figures, dehors, textures, palette |
| `app/js/audio/` | Moteur sonore synthétisé (Web Audio) |
| `app/js/platform/` | Stockage local, export/import, installation et mises à jour, geste Retour et vibrations (Android) |
| `app/js/locales/fr/` | Tous les textes (⚠️ révélations) |
| `app/sw.js`, `app/manifest.webmanifest` | Service worker et manifeste |
| `tests/` | Tests unitaires (`node:test`) et essais de bout en bout (Chromium, émulation) |
| `tools/` | Serveur local, liste de mise en cache, icônes, captures d'écran par format, simulation d'équilibrage |
| `experiments/` | Prototypes et simulations de la phase de conception |
| `docs/` | Documentation sans révélations (technique, installation, tests, recherche, licences, limites, continuité) |
| `docs/SPOILERS/` | ⚠️ Laboratoire de concepts, bible narrative, GDD, bible artistique et sonore, expérimentations détaillées, revues critiques |

## Vérifier

```bash
npm test                          # tests unitaires (règles, adversaires, récit, reprise, mise en cache)
node tests/e2e/run.mjs            # veillées complètes automatisées dans Chromium (émulation iPhone / iPad / Galaxy Tab A9+)
node tools/serve.mjs 8123 app &   # puis :
node tests/e2e/audio-levels.mjs   # mesure des niveaux de tous les sons
node tools/sim-balance.mjs 120    # simulation d'équilibrage (⚠️ la sortie nomme des éléments du récit)
```

Après toute modification de `app/`, relancer `node tools/build-precache.mjs` (liste des fichiers mis en cache).

Les essais sont des tests automatisés et des émulations dans Chromium : **aucun essai n'a été fait sur un
iPhone, un iPad ou une Galaxy Tab réels, ni sur le moteur de Safari, ni sur Samsung Internet**. Détail et listes
de contrôle manuelles :
[`docs/RAPPORT-DE-TESTS.md`](docs/RAPPORT-DE-TESTS.md).

## Documentation

- [`docs/CONTINUITE.md`](docs/CONTINUITE.md) — résumé de continuité (état, décisions, livrables, suites)
- [`docs/INSTALLATION.md`](docs/INSTALLATION.md) — mise en ligne, installation sur iPhone/iPad et sur Android, mises à jour, sauvegardes
- [`docs/technique/documentation-technique.md`](docs/technique/documentation-technique.md) — architecture et choix techniques
- [`docs/technique/etude-pwa-ios.md`](docs/technique/etude-pwa-ios.md) — étude des contraintes Safari / iOS
- [`docs/RAPPORT-DE-TESTS.md`](docs/RAPPORT-DE-TESTS.md) — ce qui a été testé, comment, et ce qui ne l'a pas été
- [`docs/EXPERIMENTATIONS.md`](docs/EXPERIMENTATIONS.md) — résumé des expérimentations (sans révélations)
- [`docs/recherche/`](docs/recherche/LISEZ-MOI.md) — dossier de recherche et bibliographies vérifiées
- [`docs/LICENCES.md`](docs/LICENCES.md) — licences
- [`docs/LIMITES-CONNUES.md`](docs/LIMITES-CONNUES.md) — limites connues

## État

Version candidate 1.1.0 (compatibilité Android, refonte de l'image) sur la branche `dev/cryptic-horror`.

**En ligne depuis le 20 décembre 2026**, avec l'accord du commanditaire, pour l'installer sur tablette et
téléphone : <https://sando33650-sudo.github.io/cryptic-horror-pwa/> (GitHub Pages, branche `gh-pages`, qui ne contient que le dossier `app/`).

Rien n'est fusionné dans `main`. Toute nouvelle mise en ligne reste une décision du commanditaire
(voir [`docs/INSTALLATION.md`](docs/INSTALLATION.md), § 7).
