# Documentation technique

> Sans révélations. Les noms de fichiers cités peuvent contenir le récit (`locales/`, `core/night.js`) : ils
> sont signalés par ⚠️.

## 1. Principes

| Choix | Raison |
|---|---|
| JavaScript natif en modules ES, sans framework ni empaqueteur | Rien à compiler, rien à maintenir, tout tient dans 1,2 Mo ; le code servi est le code lu |
| Texte et commandes dans le DOM, image dans un canvas 2D | Texte net, agrandissable, lisible par les aides techniques ; cibles tactiles réelles (boutons) |
| Décor dessiné et son synthétisé par le programme | Aucun fichier lourd, aucune licence tierce, chargement immédiat, hors-connexion trivial |
| Aucun serveur, aucune requête externe | Vie privée, pérennité, coût nul |
| Sauvegarde par journal d'événements | Reprise exacte après n'importe quelle interruption, sans jamais « recharger » un choix |
| Cœur du jeu séparé de l'interface | Le même cœur est joué par l'interface réelle et par un joueur automatique (tests, simulations) |

L'étude préalable des contraintes de Safari et d'iOS (vingt décisions, sources à l'appui) est dans
[`etude-pwa-ios.md`](etude-pwa-ios.md).

## 2. Modules

```
app/
  index.html            page unique ; symboles SVG des quatre couleurs de cartes
  css/main.css          feuille de style unique (zones sûres, paysage, accessibilité)
  sw.js                 service worker (mise en cache complète, cache d'abord, mise à jour différée)
  manifest.webmanifest  manifeste (standalone, chemins relatifs, identifiant stable)
  js/main.js            démarrage, écran-titre, lancement / reprise, pause, vie de la page
  js/i18n.js            langue, typographie française, textes d'interface
  js/core/              ── cœur : aucun accès au DOM ni au son ──
    rng.js              générateur pseudo-aléatoire à graine (reproductible)
    cards.js            cartes, couleurs, forces
    rules.js            règles du jeu de levées
    ai.js               adversaires : préférences + tirages de mondes possibles
    final.js            résolution exacte des donnes à cartes découvertes
    director.js         metteur en scène : battements, journal, reprise
    night.js            ⚠️ le déroulé de la nuit
  js/ui/
    stage.js            la scène dessinée (canvas 2D)
    game-ui.js          l'interface de jeu : réalise le contrat demandé par le metteur en scène
    screens.js          titre, avertissement, réglages, pause, boîte du jeu, à propos, après-jeu
    cards.js            cartes à l'écran (boutons + SVG)
  js/audio/engine.js    moteur sonore (Web Audio)
  js/platform/
    storage.js          réglages, sauvegarde, export / import
    pwa.js              service worker côté page, installation, mise à jour
  js/locales/fr/        ⚠️ tous les textes
  assets/fonts/         polices (OFL) ; assets/icons/ : icônes
```

## 3. Le metteur en scène et la sauvegarde

Le récit est une suite de **battements** nommés. Chaque battement est une fonction asynchrone qui parle à une
interface abstraite et rend le nom du battement suivant.

- **Au début de chaque battement**, on fige un instantané : `{ battement, état (JSON), état du générateur
  aléatoire, décisions: [] }`, écrit aussitôt.
- **Chaque décision du joueur** (carte jouée, choix, regard) passe par `Director.input()` : elle est ajoutée au
  journal et écrite immédiatement, de façon synchrone.
- **À la reprise**, le battement est rejoué en accéléré avec les décisions du journal. Le hasard étant
  déterministe, les adversaires rejouent exactement les mêmes cartes. Dès la dernière décision consommée,
  l'interface est resynchronisée (`ui.sync(vue)`) et le jeu continue en direct.
- Les effets sans conséquence (répliques d'ambiance, tics) utilisent un second générateur, hors sauvegarde.
- Si la relecture échoue (sauvegarde d'une autre version), le battement reprend à son début : on perd au pire
  quelques décisions du battement en cours, jamais la partie.

Conséquences : il n'existe aucun « chargement » d'un état antérieur ; fermer l'application à n'importe quel
instant est sans risque ; la sauvegarde est petite (quelques kilo-octets).

Format (clé `ldl.save.v1`) : `{ app, v, beat, s, rng, inputs, notes, bn, done, outcome, rev }`. Le champ `v`
versionne le format ; `rev` est l'horodatage (toujours croissant) de l'écriture. `validSave()` vérifie la forme
en profondeur (types, état interne lisible et complet) et refuse tout le reste : une sauvegarde abîmée est
ignorée, elle ne bloque pas le démarrage.

### Stockage

- `localStorage` pour l'écriture synchrone à chaque décision ; copie de secours dans IndexedDB (écrite un peu
  après, et sans attendre quand la page passe à l'arrière-plan). Au démarrage, la plus récente des deux copies
  l'emporte (`rev`).
- La lecture d'IndexedDB est bornée à 1,5 s : un navigateur qui ne répond pas n'empêche pas l'écran-titre.
- Effacement volontaire : les deux copies sont supprimées tout de suite et une marque datée est posée ; une
  copie plus ancienne que cette marque n'est jamais restaurée.
- Si une écriture est refusée (stockage plein ou interdit), le joueur en est averti une fois.
- `navigator.storage.persist()` est demandé (sans garantie sur iOS) ; l'état est affiché dans les réglages.
- Si le stockage est refusé (navigation privée), le jeu fonctionne en mémoire et le dit.
- Export : `LDL1.<somme de contrôle>.<base64url>`. L'import vérifie la somme, la forme et la version.

## 4. Contrat entre le cœur et l'interface

`game-ui.js` (jeu réel) et `tests/helpers/headless.mjs` (joueur automatique) réalisent les mêmes méthodes :

| Méthode | Rôle |
|---|---|
| `passage(lignes, ctx)` | Dire un passage : lignes `[locuteur, texte, …indications]` |
| `choice({ options, kind, prompt })` → id | Un choix (certaines options peuvent être barrées) |
| `knock(n)`, `explore({ pool })` → id | Gestes particuliers du récit |
| `pickCard({ legal, d, kind })` → carte, `pickSwap({ step })` → carte | Décisions de jeu |
| `table(ev, table)` | Événements de la donne : `deal`, `swap`, `play`, `trick`, `end` |
| `candles(vue, changement)`, `bark(ligne)`, `fx(indication)` | État visible, répliques d'ambiance, effets |
| `sync(vue)` | Remettre l'écran dans l'état de la partie (reprise) |

Indications reconnues dans les passages : `cam:`, `look:`, `sfx:`, `music:`, `light:`, `label:`, `wait:`, `br`.
Un test vérifie que chaque passage est bien formé et que chaque indication est connue.

Tout ce qui attend dans l'interface (délai, toucher) passe par une seule primitive (`wait`) : quitter la partie
interrompt proprement le récit en cours ; la pause suspend les délais.

## 5. Image

- Canvas 2D unique, plein écran, sous l'interface. Rendu à 30 images par seconde (5 si « réduire les effets »),
  arrêté quand la page est masquée.
- Définition plafonnée : densité de pixels ≤ 2 et budget de 2,8 millions de pixels (au-delà, la définition
  baisse plutôt que de saturer la mémoire graphique des iPad).
- Pas de `ctx.filter` (absent de Safari) ; le grain est un motif multiplié ; les polices sont attendues avant
  le premier dessin.
- Cadrages nommés ; pendant une donne, le cadrage garantit que les visages restent visibles sous la barre du
  haut, quel que soit le format (portrait, paysage, téléphone, tablette).

## 6. Son

- Un seul `AudioContext`, créé au premier geste **après** que le joueur a choisi de jouer avec le son ; relancé
  à chaque toucher si le système l'a suspendu ; suspendu quand la page passe à l'arrière-plan.
- Si le son reste bloqué au retour (appel, verrouillage), un bouton « Toucher pour reprendre » apparaît, et les
  sons sont écrits à l'écran tant que le blocage dure. L'état est revérifié par une minuterie indépendante, car
  la reprise peut ne jamais aboutir sur iOS.
- Les sons continus du récit sont notés dans l'état de la scène et rétablis à la reprise d'une partie.
- `navigator.audioSession.type` (iOS 16.4 et suivants) : `playback` par défaut (le son joue même avec le bouton
  silencieux, comme un jeu) ; réglage pour respecter le mode silencieux (`ambient`). La session n'est touchée
  qu'une fois le son lancé par le joueur : ouvrir le jeu ne coupe pas une musique en cours.
- Trois voies réglables séparément (musique, ambiance, effets) + volume général.
- Garde-fou de sortie : un écrêteur doux, transparent jusqu'à mi-course, qui plafonne à 0,8 (−1,9 dBFS). Pas de
  compresseur : son gain de rattrapage varie d'un navigateur à l'autre.
- Aucun sursaut sonore : toutes les entrées sont en fondu ; les sons brefs sont des chocs de bois ou de carte,
  jamais des cris soudains.
- Tous les sons sont mesurés automatiquement (`tests/e2e/audio-levels.mjs`, rendu hors ligne).
- Tout son porteur de sens a un équivalent écrit (sous-titres des sons, activés d'office quand le son est coupé).

## 7. PWA

- Manifeste : `display: standalone`, `start_url` et `scope` relatifs, `id` stable, icônes 192 / 512 /
  « maskable » ; `apple-touch-icon` 180 px opaque ; `viewport-fit=cover` et zones sûres (`env(safe-area-inset-*)`).
- Service worker classique à adresse stable (`sw.js`) : à l'installation, mise en cache de la liste complète ;
  ensuite cache d'abord, réseau en secours, page d'accueil en dernier recours pour une navigation hors ligne.
- Pas de `skipWaiting()` à l'installation : une nouvelle version attend la demande du joueur (écran-titre) ou
  la fermeture complète. `clients.claim()` à l'activation rend le premier chargement jouable hors ligne.
- La liste de mise en cache et l'empreinte de version sont générées (`tools/build-precache.mjs`) ; un test
  échoue si elles ne sont plus à jour.
- Le script du service worker est demandé sans cache HTTP (`updateViaCache: 'none'`) ; une nouvelle version est
  recherchée au retour sur la page, au plus toutes les trente minutes. Rien n'est appliqué sans le joueur.

### Vie de la page

- Page cachée (autre application, verrouillage, appel) : le dessin s'arrête, le son est suspendu, le récit ne
  s'écoule plus (`setHeld`), la copie de secours est écrite sans attendre.
- Pendant la veillée, l'écran est maintenu allumé (`navigator.wakeLock`, Safari 16.4 ; 18.4 pour une application
  installée). Le verrou est relâché en pause et à l'écran-titre, redemandé au retour. Sans l'API : aucun effet.
- Une commande qui vient d'apparaître ignore les touchers pendant 350 ms (un second toucher déjà parti ne joue
  pas une carte à la place du joueur).
- Sous un écran plein (pause, réglages), la scène n'est redessinée que quatre fois par seconde.
- Toute erreur inattendue ramène à l'écran-titre avec un message ; il n'y a pas d'écran noir sans issue.

## 8. Accessibilité

- Texte : trois tailles (18,7 / 22,0 / 25,8 px mesurés sur un iPhone émulé) ; vitesse d'apparition réglable
  jusqu'à « immédiate » ; contraste renforcé (réglage du jeu, ou préférence système `prefers-contrast`).
- Rythme du jeu de cartes réglable ; confirmation optionnelle de chaque carte ; aucune action chronométrée.
- « Réduire les effets » : plus de vacillement, de fondus ni de tremblements (activé d'office si le système
  demande moins d'animations).
- Les quatre couleurs de cartes ont des **formes** distinctes ; l'atout est indiqué par un liseré et par écrit ;
  les cartes jouables sont relevées, les autres assombries **et** signalées aux aides techniques.
- Les cartes et les choix sont de vrais boutons, nommés (« Roi de cloches (atout) ») ; un journal (`role="log"`)
  reprend chaque réplique, chaque carte jouée, chaque son sous-titré et l'état des chandelles.
- Cibles tactiles d'au moins 44 points ; aucun geste complexe (ni glisser, ni appui long, ni clavier).
- Pause à tout moment ; relecture des dernières répliques ; avertissement de contenu avant de commencer.
- Sous un écran de réglages ou de pause, le jeu est rendu inerte (`inert`) et le focus est rendu à la fermeture.
- Lors de la dernière séquence, les conséquences possibles de chaque carte sont écrites au-dessus d'elle et
  dans son nom accessible, et un second toucher est exigé.

## 9. Vie privée et sécurité

- Aucune requête hors de l'origine du jeu (vérifié par un essai automatisé) ; aucune bibliothèque tierce.
- Aucune donnée personnelle ; aucune permission demandée (ni micro, ni caméra, ni notifications, ni position).
- Les textes sont échappés avant insertion ; une sauvegarde importée ne contient que des identifiants et des
  nombres, validés avant usage.
- Les effets du récit ne touchent jamais au système : pas de fausses alertes, pas d'accès aux fichiers.

## 10. Ajouter une langue

1. Copier `app/js/locales/fr/` vers `app/js/locales/<code>/` et traduire les fichiers.
2. L'enregistrer dans `app/js/i18n.js` (`LOCALES`).
3. Adapter `typo()` si la langue n'emploie pas la typographie française.
4. `node tools/build-precache.mjs`, puis `npm test` (un test vérifie la complétude des textes).

Aucun texte n'est écrit en dur dans le code : interface, récit, sous-titres et noms des cartes viennent tous
du dossier de langue.

## 11. Outils

| Commande | Effet |
|---|---|
| `node tools/serve.mjs [port] [dossier]` | Serveur statique local |
| `node tools/build-precache.mjs [--check]` | Écrit (ou vérifie) la liste de mise en cache dans `app/sw.js` |
| `node tools/make-icons.mjs` | Redessine les icônes (demande Chromium) |
| `node tools/sim-balance.mjs [N] [graine]` | ⚠️ Simulation d'équilibrage sur N veillées |
| `npm test` | Tests unitaires |
| `node tests/e2e/run.mjs [filtre]` | Essais de bout en bout dans Chromium |
| `node tests/e2e/audio-levels.mjs` | Mesure des niveaux sonores |

Pour les essais automatisés uniquement, `window.__ldlTimeScale` accélère l'écoulement du temps dans l'interface ;
cette variable n'existe pas en jeu normal.
