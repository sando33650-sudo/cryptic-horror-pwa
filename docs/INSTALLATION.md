# Installation et mise en ligne

> Sans révélations.

Le jeu est un **site statique** : le dossier `app/` suffit. Il n'y a ni serveur d'application, ni base de
données, ni étape de compilation.

## 1. Essayer tout de suite, sur un ordinateur

```bash
node tools/serve.mjs 8080 app
```

Ouvrir `http://localhost:8080/`. Sur `localhost`, tout fonctionne, y compris le hors-connexion.

## 2. Mettre le jeu à portée d'un iPhone, d'un iPad ou d'une tablette Android

Safari, Chrome et Samsung Internet n'activent le service worker (donc le hors-connexion et l'installation
complète) que sur une adresse **HTTPS**. Il faut donc déposer le contenu de `app/` chez un hébergeur de
fichiers statiques en HTTPS. (Pour un simple essai sur tablette Android sans mise en ligne : § 4.)
N'importe lequel convient ; le jeu n'emploie que des chemins relatifs et peut vivre dans un sous-dossier.

> ⚠️ **Aucune mise en ligne n'a été faite.** Publier le jeu, même à une adresse privée, est une décision du
> commanditaire. Les options ci-dessous sont décrites, non exécutées.

| Option | Ce qu'il faut | Remarques |
|---|---|---|
| GitHub Pages | Activer Pages sur le dépôt et publier le dossier `app/` | Le plus simple ; l'adresse est publique (pour un dépôt privé, selon l'offre GitHub) |
| Autre hébergeur statique (Cloudflare Pages, Netlify, serveur personnel…) | Déposer `app/` tel quel | Servir `sw.js` et `index.html` sans cache long (voir § 6) |
| Réseau local, sans HTTPS | `node tools/serve.mjs 8080 app` sur un ordinateur, puis `http://<adresse-de-l-ordinateur>:8080/` dans le navigateur de l'appareil | Le jeu se joue, mais **sans** hors-connexion ni installation complète (pas de service worker hors HTTPS) |

Types de fichiers à servir correctement : `.js` → `text/javascript`, `.webmanifest` → `application/manifest+json`,
`.woff2` → `font/woff2`.

## 3. Installer sur l'écran d'accueil (iPhone, iPad)

1. Ouvrir l'adresse du jeu dans **Safari**.
2. Toucher le bouton **Partager** (le carré avec une flèche vers le haut).
3. Choisir **« Sur l'écran d'accueil »**, puis **« Ajouter »**.
4. Lancer le jeu depuis son icône : il s'ouvre en plein écran et fonctionne sans réseau.

Le jeu rappelle ces étapes dans son menu (« Installer sur l'appareil »).

Deux particularités d'iOS à connaître :

- **Installez avant de commencer.** Sur iPhone et iPad, l'application installée et l'onglet Safari n'ont pas le
  même stockage : une veillée commencée dans Safari n'apparaît pas dans l'application installée. Pour la
  transporter, utilisez l'export (§ 5).
- Safari peut effacer les données d'un site **non installé** resté plusieurs semaines sans visite.
  L'application installée n'est pas concernée. Le jeu l'indique dans ses réglages.

Sur ordinateur (Chrome, Edge) : menu du navigateur → « Installer l'application ».

## 4. Tablette Android — Samsung Galaxy Tab A9+ (SM-X210)

Le jeu est le même que sur iPhone et iPad : une seule application web, qui s'adapte. Sur la Galaxy Tab A9+
(11 pouces, 1920 × 1200), il se joue en paysage comme en portrait ; en paysage, la salle occupe le haut de
l'écran et le jeu de cartes le bas.

> ⚠️ **Rien de ce qui suit n'a été essayé sur une tablette réelle.** La tablette est émulée dans Chromium (même
> moteur que Chrome pour Android) : taille d'écran, densité, toucher, geste Retour. Voir
> `docs/RAPPORT-DE-TESTS.md`.

### Installer (adresse HTTPS)

Avec **Chrome** :

1. Ouvrir l'adresse du jeu.
2. Menu **⋮** → **« Ajouter à l'écran d'accueil »** (ou « Installer l'application »).
3. Confirmer **« Installer »**, puis lancer le jeu depuis son icône.

Avec **Samsung Internet** :

1. Ouvrir l'adresse du jeu.
2. Menu **☰** → **« Ajouter à »** → **« Écran d'accueil »** (ou l'icône d'installation de la barre d'adresse).
3. Lancer le jeu depuis son icône.

Le jeu rappelle ces étapes dans son menu (« Installer sur l'appareil ») et, si le navigateur le permet, propose
un bouton d'installation directe.

### Ce qui est propre à Android

- **Plein écran** : installé, le jeu s'ouvre sans barre d'état ni barre de navigation (elles reviennent d'un
  glissement depuis le bord).
- **Geste ou bouton Retour** : il ne fait pas quitter la veillée par mégarde. En jeu, il ouvre la pause ;
  sur un écran de réglages, il le referme. Un second Retour immédiat quitte toujours : le joueur n'est jamais
  retenu, et la partie est déjà enregistrée.
- **Vibrations** : deux moments du jeu s'accompagnent d'une vibration brève. Réglages → « Vibrations » les
  coupe ; « Réduire les effets » aussi. (La Galaxy Tab A9+ en Wi-Fi n'a pas forcément de moteur de vibration :
  dans ce cas, il ne se passe simplement rien.)
- **Stockage** : l'application installée par Chrome emploie le stockage de Chrome ; une veillée commencée dans
  l'onglet s'y retrouve donc (contrairement à iOS). Chrome et Samsung Internet, eux, ne partagent rien :
  d'un navigateur à l'autre, passer par l'export (§ 5). *Comportement attendu, non vérifié sur appareil.*
- **Qualité d'image automatique** : si la tablette ne tient pas la cadence, le jeu baisse de lui-même d'un
  cran la finesse de l'image (jamais la lisibilité). Aucun réglage à faire.

### Essayer sur la tablette sans mise en ligne

Deux moyens, qui ne publient rien :

| Moyen | Ce qu'il faut | Ce qu'on obtient |
|---|---|---|
| **Câble USB** | Un ordinateur avec `adb` (outils Android), le débogage USB activé sur la tablette. Sur l'ordinateur : `node tools/serve.mjs 8080 app`, puis `adb reverse tcp:8080 tcp:8080`. Sur la tablette, ouvrir `http://localhost:8080/` dans Chrome | Tout fonctionne comme en HTTPS (pour un navigateur, `localhost` est une adresse sûre) : hors-connexion et installation comprises. *Non essayé.* |
| **Wi-Fi local** | `node tools/serve.mjs 8080 app` sur un ordinateur du même réseau ; sur la tablette, `http://<adresse-de-l-ordinateur>:8080/` | Le jeu se joue en entier, **sans** installation ni hors-connexion. Pour les essayer quand même : `chrome://flags/#unsafely-treat-insecure-origin-as-secure`, y inscrire cette adresse (réglage d'essai, à retirer ensuite) |

### Pourquoi pas un fichier APK ?

Une application Android empaquetée (« Trusted Web Activity ») n'a pas été produite : elle doit pointer vers une
adresse HTTPS où le jeu est hébergé — donc vers une publication, qui n'a pas été décidée — et les outils de
construction Android ne sont pas accessibles depuis l'environnement de développement (restriction réseau,
respectée). L'application installée depuis Chrome offre déjà l'icône, le plein écran et le hors-connexion.

## 5. Sauvegarde, export, import

- La veillée s'enregistre **seule**, à chaque décision, sur l'appareil uniquement (stockage local du navigateur,
  doublé d'une copie de secours). Rien n'est envoyé nulle part.
- **Exporter** : Réglages → « Exporter la veillée » donne un code texte (à copier ou à partager en fichier).
- **Importer** : depuis l'écran-titre, Réglages → « Importer une veillée », coller le code. Un code abîmé est
  refusé sans rien modifier.
- **Recommencer** : le jeu ne le propose pas de lui-même ; c'est un geste volontaire, depuis l'écran-titre :
  Réglages → « Rallumer les chandelles » (deux confirmations).

## 6. Mises à jour

- Le service worker met en cache tous les fichiers du jeu au premier chargement (liste et empreinte de version
  dans `app/sw.js`, écrites par `node tools/build-precache.mjs`).
- Quand une nouvelle version est mise en ligne, elle se télécharge en arrière-plan et **attend** : elle n'est
  jamais appliquée pendant une veillée. Depuis l'écran-titre, Réglages propose « Mettre à jour maintenant » ;
  sinon elle s'applique à la prochaine ouverture après fermeture complète du jeu.
- Une mise à jour ne touche pas à la partie : la sauvegarde est stockée à part et son format est versionné.
- Côté hébergeur : ne pas mettre de cache long sur `sw.js` ni sur `index.html` (le reste est géré par le
  service worker).

## 7. Avant une mise en ligne

```bash
npm test                         # tests unitaires (dont la vérification de la liste de mise en cache)
node tools/build-precache.mjs    # à relancer après toute modification de app/
node tests/e2e/run.mjs           # essais de bout en bout (Chromium)
node tools/make-screenshots.mjs  # si l'écran-titre a changé : captures de la fenêtre d'installation d'Android
```

Le dossier `app/dev/` (pages d'essai) n'est pas mis en cache par le service worker et peut être retiré de la
mise en ligne. Le dossier `app/assets/screenshots/` ne sert qu'à la fenêtre d'installation d'Android (deux
captures de l'écran-titre, qui ne montrent rien du récit) ; il n'est pas mis en cache non plus.
