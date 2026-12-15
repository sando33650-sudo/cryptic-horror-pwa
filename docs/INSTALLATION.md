# Installation et mise en ligne

> Sans révélations.

Le jeu est un **site statique** : le dossier `app/` suffit. Il n'y a ni serveur d'application, ni base de
données, ni étape de compilation.

## 1. Essayer tout de suite, sur un ordinateur

```bash
node tools/serve.mjs 8080 app
```

Ouvrir `http://localhost:8080/`. Sur `localhost`, tout fonctionne, y compris le hors-connexion.

## 2. Mettre le jeu à portée d'un iPhone ou d'un iPad

Safari n'active le service worker (donc le hors-connexion et l'installation complète) que sur une adresse
**HTTPS**. Il faut donc déposer le contenu de `app/` chez un hébergeur de fichiers statiques en HTTPS.
N'importe lequel convient ; le jeu n'emploie que des chemins relatifs et peut vivre dans un sous-dossier.

> ⚠️ **Aucune mise en ligne n'a été faite.** Publier le jeu, même à une adresse privée, est une décision du
> commanditaire. Les options ci-dessous sont décrites, non exécutées.

| Option | Ce qu'il faut | Remarques |
|---|---|---|
| GitHub Pages | Activer Pages sur le dépôt et publier le dossier `app/` | Le plus simple ; l'adresse est publique (pour un dépôt privé, selon l'offre GitHub) |
| Autre hébergeur statique (Cloudflare Pages, Netlify, serveur personnel…) | Déposer `app/` tel quel | Servir `sw.js` et `index.html` sans cache long (voir § 5) |
| Réseau local, sans HTTPS | `node tools/serve.mjs 8080 app` sur un ordinateur, puis `http://<adresse-de-l-ordinateur>:8080/` dans Safari | Le jeu se joue, mais **sans** hors-connexion ni installation complète (pas de service worker hors HTTPS) |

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
  transporter, utilisez l'export (§ 4).
- Safari peut effacer les données d'un site **non installé** resté plusieurs semaines sans visite.
  L'application installée n'est pas concernée. Le jeu l'indique dans ses réglages.

Sur Android ou sur ordinateur (Chrome, Edge) : menu du navigateur → « Installer l'application ».

## 4. Sauvegarde, export, import

- La veillée s'enregistre **seule**, à chaque décision, sur l'appareil uniquement (stockage local du navigateur,
  doublé d'une copie de secours). Rien n'est envoyé nulle part.
- **Exporter** : Réglages → « Exporter la veillée » donne un code texte (à copier ou à partager en fichier).
- **Importer** : depuis l'écran-titre, Réglages → « Importer une veillée », coller le code. Un code abîmé est
  refusé sans rien modifier.
- **Recommencer** : le jeu ne le propose pas de lui-même ; c'est un geste volontaire, depuis l'écran-titre :
  Réglages → « Rallumer les chandelles » (deux confirmations).

## 5. Mises à jour

- Le service worker met en cache tous les fichiers du jeu au premier chargement (liste et empreinte de version
  dans `app/sw.js`, écrites par `node tools/build-precache.mjs`).
- Quand une nouvelle version est mise en ligne, elle se télécharge en arrière-plan et **attend** : elle n'est
  jamais appliquée pendant une veillée. Depuis l'écran-titre, Réglages propose « Mettre à jour maintenant » ;
  sinon elle s'applique à la prochaine ouverture après fermeture complète du jeu.
- Une mise à jour ne touche pas à la partie : la sauvegarde est stockée à part et son format est versionné.
- Côté hébergeur : ne pas mettre de cache long sur `sw.js` ni sur `index.html` (le reste est géré par le
  service worker).

## 6. Avant une mise en ligne

```bash
npm test                         # tests unitaires (dont la vérification de la liste de mise en cache)
node tools/build-precache.mjs    # à relancer après toute modification de app/
node tests/e2e/run.mjs           # essais de bout en bout (Chromium)
```

Le dossier `app/dev/` (pages d'essai) n'est pas mis en cache par le service worker et peut être retiré de la
mise en ligne.
