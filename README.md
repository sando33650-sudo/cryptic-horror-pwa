# La Dernière Levée

Jeu narratif d'horreur psychologique, cryptique, **à jouer une fois, en une soirée**.
Application web progressive (PWA) pensée d'abord pour iPhone et iPad : installable depuis Safari,
jouable hors connexion, entièrement tactile. En français (architecture prête pour d'autres langues).

> **Sans révélations.** Ce fichier, comme tout ce qui se trouve hors de `docs/SPOILERS/`, ne dévoile rien du
> récit. Le dossier `docs/SPOILERS/` contient le scénario, les secrets et les fins : ne l'ouvrez pas avant
> d'avoir joué. Les fichiers `app/js/locales/` (textes du jeu) et `app/js/core/night.js` (déroulé) sont
> eux aussi des révélations.

## Ce que c'est

- Une seule veillée, d'une heure environ (estimation ; aucune séance humaine ne l'a encore mesurée), qui
  s'enregistre seule et se reprend à tout moment.
- Aucune publicité, aucun achat, aucun compte, aucune collecte de données, aucun serveur : un site statique.
- Aucune image ni aucun son enregistrés : le décor est dessiné et le son synthétisé par le programme.
- Aucune dépendance à l'exécution : JavaScript natif (modules ES), HTML, CSS. Poids total : environ 1,2 Mo.

## Jouer

En local, sur un ordinateur (Node 18 ou plus récent) :

```bash
node tools/serve.mjs 8080 app
```

puis ouvrir `http://localhost:8080/`. Pour l'installer sur iPhone ou iPad (écran d'accueil, hors connexion),
le dossier `app/` doit être servi en **HTTPS** : voir [`docs/INSTALLATION.md`](docs/INSTALLATION.md).

## Arborescence

| Chemin | Contenu |
|---|---|
| `app/` | **Le jeu** (ce dossier, et lui seul, est à mettre en ligne) |
| `app/js/core/` | Règles du jeu de cartes, adversaires, déroulé de la nuit, sauvegarde par journal (⚠️ `night.js` : révélations) |
| `app/js/ui/` | Scène dessinée (canvas), interface de jeu, écrans |
| `app/js/audio/` | Moteur sonore synthétisé (Web Audio) |
| `app/js/platform/` | Stockage local, export/import, installation et mises à jour |
| `app/js/locales/fr/` | Tous les textes (⚠️ révélations) |
| `app/sw.js`, `app/manifest.webmanifest` | Service worker et manifeste |
| `tests/` | Tests unitaires (`node:test`) et essais de bout en bout (Chromium, émulation) |
| `tools/` | Serveur local, liste de mise en cache, icônes, simulation d'équilibrage |
| `experiments/` | Prototypes et simulations de la phase de conception |
| `docs/` | Documentation sans révélations (technique, installation, tests, recherche, licences, limites, continuité) |
| `docs/SPOILERS/` | ⚠️ Laboratoire de concepts, bible narrative, GDD, bible artistique et sonore, expérimentations détaillées, revues critiques |

## Vérifier

```bash
npm test                          # tests unitaires (règles, adversaires, récit, reprise, mise en cache)
node tests/e2e/run.mjs            # veillées complètes automatisées dans Chromium (émulation iPhone / iPad)
node tools/serve.mjs 8123 app &   # puis :
node tests/e2e/audio-levels.mjs   # mesure des niveaux de tous les sons
node tools/sim-balance.mjs 120    # simulation d'équilibrage (⚠️ la sortie nomme des éléments du récit)
```

Après toute modification de `app/`, relancer `node tools/build-precache.mjs` (liste des fichiers mis en cache).

Les essais sont des tests automatisés et des émulations dans Chromium : **aucun essai n'a été fait sur un
iPhone ou un iPad réel, ni sur le moteur de Safari**. Détail et liste de contrôle manuelle :
[`docs/RAPPORT-DE-TESTS.md`](docs/RAPPORT-DE-TESTS.md).

## Documentation

- [`docs/CONTINUITE.md`](docs/CONTINUITE.md) — résumé de continuité (état, décisions, livrables, suites)
- [`docs/INSTALLATION.md`](docs/INSTALLATION.md) — mise en ligne, installation sur iPhone/iPad, mises à jour, sauvegardes
- [`docs/technique/documentation-technique.md`](docs/technique/documentation-technique.md) — architecture et choix techniques
- [`docs/technique/etude-pwa-ios.md`](docs/technique/etude-pwa-ios.md) — étude des contraintes Safari / iOS
- [`docs/RAPPORT-DE-TESTS.md`](docs/RAPPORT-DE-TESTS.md) — ce qui a été testé, comment, et ce qui ne l'a pas été
- [`docs/EXPERIMENTATIONS.md`](docs/EXPERIMENTATIONS.md) — résumé des expérimentations (sans révélations)
- [`docs/recherche/`](docs/recherche/LISEZ-MOI.md) — dossier de recherche et bibliographies vérifiées
- [`docs/LICENCES.md`](docs/LICENCES.md) — licences
- [`docs/LIMITES-CONNUES.md`](docs/LIMITES-CONNUES.md) — limites connues

## État

Version candidate 1.0.0 sur la branche `dev/cryptic-horror`. Rien n'est fusionné dans `main`, rien n'est publié
ni mis en production : ces décisions appartiennent au commanditaire.
