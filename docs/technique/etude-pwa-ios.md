# Étude technique — PWA sur iOS / iPadOS (Safari, WebKit)

Constats arrêtés au **14 décembre 2026**. Document sans divulgâcheur.

Périmètre : jeu narratif en PWA (JavaScript natif, modules ES, Canvas 2D + DOM, audio entièrement procédural en Web Audio API, aucun serveur applicatif, hors-ligne après le premier chargement), installé depuis Safari par « Sur l'écran d'accueil », cibles prioritaires iPhone, iPad, iPad Pro.

---

## 0. Méthode, versions et limites

### 0.1 Convention de marquage

- **[V: URL]** : constat lu pendant cette session dans la source citée (14/12/2026).
- **[V: BCD › clé]** : constat lu dans les données de compatibilité MDN (`@mdn/browser-compat-data` 8.1.13, publié le 10/12/2026), colonne « Safari on iOS ». Ce sont les données qui alimentent les tableaux de compatibilité de developer.mozilla.org. La clé nomme la fonctionnalité ; le chemin exact dans le fichier peut différer légèrement.
- **[NV]** : mémoire non vérifiée cette session, ou déduction. À confirmer sur appareil.

« Vérifié » veut dire « lu dans la source », jamais « testé sur un appareil ». Aucun iPhone ou iPad physique n'est accessible depuis l'environnement de travail (voir `docs/CONTINUITE.md`) : tout ce qui dépend du matériel est renvoyé à la check-list finale.

### 0.2 Versions courantes constatées

| Élément | Constat | Source |
|---|---|---|
| Safari 26.0 (iOS/iPadOS 26) | Publié le 15 septembre 2025 | [V: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/] |
| Safari 27.0 | Article WebKit du 17 septembre 2026 | [V: https://webkit.org/blog/18325/webkit-features-for-safari-27-0/] |
| Safari 27.1 | Article du 23 octobre 2026 (prise en charge de l'iPhone pliable « iPhone Duo ») | [V: https://webkit.org/blog/18486/webkit-features-for-safari-27-1/] |
| Safari 27.2 | Article du 26 octobre 2026 ; version « courante » dans BCD 8.1.13 | [V: https://webkit.org/blog/18515/webkit-features-for-safari-27-2/] |
| Safari 27.3 | Notes de version Apple datées « December 14, 2026 — 27.3 (20626.1.29) » ; encore « bêta » dans BCD 8.1.13 ; pas encore d'article WebKit | [V: https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes] |
| Playwright 1.66 | Embarque WebKit 27.2, Chromium 160, Firefox 162 | [V: https://playwright.dev/docs/release-notes] |

**Cible recommandée** : concevoir pour iOS/iPadOS 26 et 27, dégrader proprement jusqu'à 16.4 par détection de fonctionnalités. WebKit demande explicitement d'éviter le reniflage d'agent utilisateur [V: https://webkit.org/blog/18486/webkit-features-for-safari-27-1/].

### 0.3 Sources accessibles et refusées

- Accessibles et utilisées : webkit.org, developer.mozilla.org, web.dev, playwright.dev, **developer.apple.com** (contrairement à l'hypothèse de départ, le proxy l'a laissé passer : notes de version Safari, AVAudioSession, Human Interface Guidelines, deux pages d'archive).
- Les tableaux de compatibilité MDN sont chargés depuis `bcd.developer.mozilla.org`, refusé par le proxy. Contournement : paquet officiel `@mdn/browser-compat-data` 8.1.13 récupéré sur le registre npm (mêmes données, même éditeur).
- Refusés par le proxy (non insisté) : caniuse.com, bcd.developer.mozilla.org, bugs.webkit.org (les bogues 264218 et 254545 cités par BCD n'ont donc pas pu être lus).
- Non tentés : GitHub (issues, documentation GitHub Pages), Stack Overflow.

---

## Résumé exécutif — 20 décisions d'architecture

1. **Cible** : iOS/iPadOS 26–27 (courant : 27.2 ; 27.3 daté du jour), dégradation jusqu'à 16.4 par détection de fonctionnalités, jamais par agent utilisateur.
2. **Manifest** `.webmanifest` comme source de vérité : `display: standalone`, `id` stable, `start_url` et `scope` relatifs ; icône `apple-touch-icon` 180×180 opaque en plus des icônes du manifest ; rien ne dépend de `orientation`, `background_color`, `fullscreen`.
3. **Installation** : pas d'invite programmatique ; écran-guide « Partager → Sur l'écran d'accueil », détection du mode installé, et partie lancée de préférence dans l'app installée (son stockage est isolé de Safari).
4. **Habillage** : `viewport-fit=cover`, fond noir sur `html`/`body`, `color-scheme: dark` déclaré statiquement, marges `env(safe-area-inset-*)`, barre d'état `black-translucent` (à valider sur appareil).
5. **Service worker** classique `sw.js` à la racine du périmètre, URL stable, précache versionné et préfixé de tous les fichiers (`addAll`, tout ou rien), stratégie cache d'abord, même origine uniquement, aucune ressource tierce.
6. **Mise à jour** : pas de `skipWaiting()` à l'installation ; bascule uniquement à l'écran-titre (message + rechargement sur `controllerchange`), `updateViaCache: 'none'`, `registration.update()` au retour au premier plan.
7. **Sauvegarde** : écriture synchrone dans `localStorage` + copie IndexedDB, enregistrement versionné (`schema`, `rev`), écrit à chaque étape narrative et sur `visibilitychange`/`pagehide` ; jamais manipulé par le service worker.
8. **Durabilité** : `navigator.storage.persist()` au mieux, gestion de `QuotaExceededError`, mode dégradé sans service worker ni IndexedDB (mode Isolement), réouverture d'IndexedDB sur erreur.
9. **Export/import** : code de sauvegarde textuel, partagé en `.txt` par Web Share (fichiers), sinon presse-papiers, sinon `<textarea>` ; import par collage ou `<input type="file">`.
10. **Déverrouillage audio** : un seul `AudioContext`, créé et repris dans le `click` d'un vrai bouton ; graphe reconstructible à tout moment depuis l'état du jeu.
11. **Session audio** : `navigator.audioSession.type = 'playback'` seulement après un choix explicite « Activer le son » ; réglage « Respecter le mode silencieux » (`ambient`) ; test sonore d'accueil ; sous-titres sonores toujours disponibles.
12. **Machine d'état audio** pilotée par `AudioContext.statechange` + `visibilitychange`/`pageshow` : `suspend()` en arrière-plan, reprise tentée au retour, sinon bouton « Toucher pour reprendre » ; ne pas compter sur `audioSession.state`.
13. **Synthèse** : bruits par `AudioBuffer` pré-générés et bouclés, une seule `ConvolverNode` à réponse impulsionnelle procédurale conservée toute la session, `AudioWorklet` seulement si indispensable (fichier autonome, sans `import`), fréquence d'échantillonnage jamais codée en dur.
14. **Mise en page** fluide en portrait et en paysage, de 382×368 px jusqu'à l'iPad Pro (multitâche iPad, iPhone pliable) ; aucun verrouillage d'orientation, pas d'API Fullscreen ; unités `dvh` et zones sûres.
15. **Gestes système** : document non défilant (`position: fixed; inset: 0`), `touch-action: none` sur le canvas et `manipulation` sur l'interface, `-webkit-user-select` et `-webkit-touch-callout` hors texte narratif ; pas de `user-scalable=no`.
16. **Canvas** : DPR plafonné à 2 et budget de pixels, 4096 px maximum par côté, peu de calques réutilisés, sprites pré-rendus, pas de `ctx.filter`, `shadowBlur` évité, texte narratif en DOM ; boucle basée sur le temps, rendu à la demande, redessin complet depuis l'état.
17. **Entrées** : Pointer Events + `click` pour toute action (VoiceOver), survol limité à `@media (hover: hover)`, cibles de 44×44 pt au moins, appui long maison avec alternative, aucune dépendance aux haptiques.
18. **Cycle de vie** : l'app peut être tuée à tout instant en arrière-plan ; état sérialisable, reprise à froid fidèle ; Wake Lock pendant la lecture, redemandé à chaque retour au premier plan.
19. **Accessibilité** : boutons DOM réels, récit dans une région `role="log"` alimentée par ajout, sous-titres pour les sons procéduraux, `prefers-reduced-motion` et `prefers-contrast`, Dynamic Type via `font: -apple-system-body` + réglage de taille en jeu.
20. **Déploiement et tests** : hébergement statique HTTPS en chemins relatifs, noms de stockage préfixés, origine définitive choisie avant toute diffusion ; Playwright WebKit pour la mise en page et la logique (déclaré « moteur émulé »), projet Chromium pour le service worker et le hors-ligne, check-list sur appareil réel par le commanditaire.

---

## 1. Installation

### Constats

- **Depuis iOS/iPadOS 26, tout site ajouté à l'écran d'accueil s'ouvre par défaut comme une app web**, sans aucune condition d'installabilité ; l'utilisateur peut décocher « Ouvrir comme app web » au moment de l'ajout, auquel cas l'icône ouvre le site dans le navigateur. Manifest et icônes restent pris en compte. [V: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/]
- **Aucune invite d'installation programmatique** : `beforeinstallprompt`, `appinstalled` et `navigator.install` ne sont pas pris en charge sur Safari iOS. [V: BCD › api.Window.beforeinstallprompt_event, api.Window.appinstalled_event, api.Navigator.install] ; l'élément `<install>` et `navigator.install` sont propres à Chrome. [V: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable]
- L'ajout se fait par le menu de partage ; depuis iOS 16.4 il est aussi possible depuis les navigateurs tiers (Chrome, Edge, Firefox, Orion). [V: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable] [V: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/]
- **Membres du manifest sur Safari iOS** [V: BCD › html.manifest.*] : `name`, `short_name`, `scope`, `start_url`, `display` (11.3) ; seule la valeur `standalone` est honorée (`fullscreen` et `minimal-ui` : non) ; `theme_color` (15) ; `icons` (15.4) ; `id` (16.4) ; **non pris en charge** : `background_color`, `orientation`, `shortcuts`, `display_override`. `fullscreen` se rabat sur `standalone`. [V: https://web.dev/learn/pwa/installation]
- Le manifest est téléchargé au chargement de la page depuis 15.4. Les icônes du manifest ne servent que s'il n'y a pas d'`apple-touch-icon` et si leur `purpose` vaut `any` ou est absent ; **`apple-touch-icon` est prioritaire**. [V: https://webkit.org/blog/12445/new-webkit-features-in-safari-15-4/] [V: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/]
- Tailles documentées d'`apple-touch-icon` : 152, 167, 180 px (document de 2016). [V: https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html] Les zones transparentes d'une icône sont remplies par le système. [V: https://web.dev/learn/pwa/web-app-manifest] Sans icône, iOS fabrique un monogramme (16.4). [V: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/]
- **`id`** : résolu par rapport à l'origine de `start_url` ; MDN recommande de toujours le fournir. [V: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/id] `scope` et `start_url` se résolvent par rapport à l'URL du manifest. [V: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/start_url]
- **Balises `apple-mobile-web-app-*`** : web.dev déconseille `apple-mobile-web-app-capable` (repli historique utilisé quand le manifest ne se charge pas, qui ignore `start_url` et `scope`). [V: https://web.dev/learn/pwa/web-app-manifest] Le document Apple de 2014 indique que `apple-mobile-web-app-status-bar-style` est sans effet sans `apple-mobile-web-app-capable`, et que `black-translucent` place le contenu sur tout l'écran, sous la barre d'état. [V: https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariHTMLRef/Articles/MetaTags.html] Savoir si le style de barre d'état fonctionne aujourd'hui avec le seul manifest : **[NV]**, à vérifier sur appareil.
- Avec `black-translucent`, l'origine [0,0] est au sommet physique de l'écran, les pictogrammes système sont blancs et la couleur de thème est ignorée. [V: https://web.dev/learn/pwa/enhancements]
- `<meta name="theme-color">` : « à partir de Safari sur iOS 26, la couleur de thème n'est utilisée que pour les apps web installées ». [V: BCD › html.elements.meta.name.theme-color]
- **Écran de lancement** : iOS ne génère pas d'écran de lancement à partir du manifest [V: https://web.dev/learn/pwa/web-app-manifest] ; les `apple-touch-startup-image` doivent correspondre exactement à la taille de l'appareil (plus de 25 images pour couvrir le parc), faute de quoi l'écran est blanc. [V: https://web.dev/learn/pwa/enhancements] (constat web.dev daté de 2024). Le document Apple de 2016 dit qu'à défaut, l'image de lancement est une capture du dernier écran affiché. [V: https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html] Comportement réel sur iOS 26/27 (éclair blanc ou non) : **[NV]**.
- Plusieurs installations de la même app sont possibles, chacune avec son stockage isolé. [V: https://web.dev/learn/pwa/installation]
- **Détection du mode installé** : `navigator.standalone` existe sur iOS. [V: https://web.dev/learn/pwa/enhancements] Attention : dans une app web installée avec `display: standalone`, `display-mode: standalone` est **faux** et `display-mode: fullscreen` est **vrai** (bogue 264218). [V: BCD › css.at-rules.media.display-mode] Il faut donc tester les deux.
- Sur iOS, un changement des métadonnées du manifest (nom, icône) exige une réinstallation pour être pris en compte. [V: https://web.dev/learn/pwa/update]
- Le Simulateur d'Xcode permet de tester les apps web d'écran d'accueil depuis Safari 17.0 (Mac requis). [V: https://webkit.org/blog/14445/webkit-features-in-safari-17-0/]

### Recommandations

- Le manifest est la source de vérité. Figer `name`, `short_name`, `id`, `start_url`, `scope` et l'icône **avant** toute diffusion.
- Fournir une icône `apple-touch-icon` 180×180 PNG **opaque**, fond plein, sans coins arrondis (iOS applique son masque), plus les icônes 192 et 512 du manifest pour les autres plateformes. Effet des modes d'icônes teintées d'iOS 26 sur une icône web : **[NV]**.
- Ne pas inclure `apple-mobile-web-app-capable` par défaut. Ajouter `apple-mobile-web-app-status-bar-style` et vérifier sur appareil ; l'interface doit rester correcte que la barre d'état soit translucide ou non (les zones sûres s'en chargent, section 5).
- Pas d'invite : un écran-guide illustré (bouton Partager, puis « Sur l'écran d'accueil », laisser « Ouvrir comme app web » coché), affiché quand la page tourne dans un onglet.
- Écran de lancement : fond noir en style « inline » dans le `<head>` pour limiter l'éclair ; décider après test sur appareil s'il faut générer les `apple-touch-startup-image` au build.

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#000000">
<style>html,body{background:#000;margin:0}</style>
<link rel="manifest" href="./manifest.webmanifest">
<link rel="apple-touch-icon" href="./icons/apple-touch-icon-180.png">
<meta name="apple-mobile-web-app-title" content="TITRE">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
```

```json
{
  "id": "identifiant-stable-du-jeu",
  "name": "TITRE DU JEU",
  "short_name": "TITRE",
  "lang": "fr",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#000000",
  "icons": [
    { "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

```js
export const isStandalone = () =>
  navigator.standalone === true ||
  matchMedia('(display-mode: standalone)').matches ||
  matchMedia('(display-mode: fullscreen)').matches;   // vrai sur iOS en app installée (bogue 264218)
```

---

## 2. Service worker et hors-ligne

### Constats

- Service worker et Cache Storage : Safari iOS 11.3 ; modules ES dans les workers : 15 ; `updateViaCache` : 11.3 ; préchargement de navigation : 15.4 ; **non pris en charge** : Background Sync, Periodic Background Sync, Background Fetch. [V: BCD › api.ServiceWorker, api.Cache, api.ServiceWorkerRegistration.updateViaCache, api.SyncManager, api.PeriodicSyncManager, api.BackgroundFetchManager] Safari 27.0 ajoute l'API de routage statique. [V: https://webkit.org/blog/18325/webkit-features-for-safari-27-0/]
- **Cycle de vie** : le navigateur compare le script octet par octet, revérifie à la navigation, ignore par défaut le cache HTTP pour le script ; un nouveau worker reste en attente tant que l'ancien contrôle un client, sauf `skipWaiting()`. [V: https://web.dev/articles/service-worker-lifecycle] web.dev met en garde contre `skipWaiting()` sans précaution (page chargée avec l'ancienne version, ressources servies par la nouvelle). [V: https://web.dev/learn/pwa/update]
- `cache.addAll()` échoue en bloc si une seule réponse n'est pas 2xx ; les réponses opaques (tierces, sans CORS) sont comptées avec une majoration de plusieurs mégaoctets. [V: https://web.dev/learn/pwa/caching]
- **Quota** (depuis iOS 17) : jusqu'à 60 % du disque par origine pour les navigateurs, et de même pour les apps web d'écran d'accueil ; `navigator.storage.estimate()` disponible ; `QuotaExceededError` à gérer. [V: https://webkit.org/blog/14403/updates-to-storage-policy/] La limite historique de 50 Mio pour l'API Cache (2018) n'est plus la règle. [V: https://webkit.org/blog/8090/workers-at-your-service/]
- **Éviction** : par origine entière, la moins récemment utilisée d'abord, quand le quota global est dépassé, sous pression de stockage, ou par ITP ; les origines avec une page active ou en mode persistant sont épargnées. [V: https://webkit.org/blog/14403/updates-to-storage-policy/] Dans Safari (onglet), ITP supprime tout le stockage inscriptible par script, **y compris les enregistrements de service worker et leur cache**, après 7 jours d'utilisation de Safari sans interaction avec le site ; les apps web d'écran d'accueil en sont exemptées. [V: https://webkit.org/tracking-prevention/] [V: https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/]
- WebKit rappelait en 2018 que les enregistrements et caches inutilisés sont supprimés après quelques semaines et que l'app doit y résister. [V: https://webkit.org/blog/8090/workers-at-your-service/] Safari 26.6 désinscrit automatiquement un service worker dont le script principal est introuvable. [V: https://webkit.org/blog/18178/webkit-features-for-safari-26-6/]
- **Mode Isolement (Lockdown Mode)** : désactive Cache API, CacheStorage, Service Workers et Web Locks (16.4), puis IndexedDB (17.0). [V: https://developer.apple.com/documentation/safari-release-notes/safari-16_4-release-notes] [V: https://developer.apple.com/documentation/safari-release-notes/safari-17-release-notes]
- **`await` au niveau racine d'un module** : conformité complète seulement depuis Safari 27 ; prise en charge partielle de 15 à 26. [V: https://webkit.org/blog/18227/fixing-top-level-await-in-safari/] [V: BCD › javascript.operators.await.top_level]
- Depuis iOS 26, l'inspecteur web inspecte automatiquement les service workers. [V: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/]
- Requêtes `Range` : à traiter explicitement dans un service worker pour les médias. [V: https://web.dev/articles/sw-range-requests] Sans objet ici tant que l'audio reste procédural (aucun fichier média).
- Non vérifiés : activation d'un worker en attente lors d'un lancement à froid de l'app installée ; échec des navigations servies depuis une réponse redirigée ; prise en charge de `new Request(url, { cache: 'reload' })` (clé absente de BCD) : **[NV]**.

### Recommandations

- Script **classique** d'un seul fichier, `sw.js`, à la racine du périmètre, **dont le nom ne change jamais**. Liste de précache exhaustive générée au build, version injectée dans le script (un octet modifié suffit à déclencher la mise à jour).
- Tout précacher à l'installation : le jeu est soit entièrement disponible hors-ligne, soit pas installé. Aucune ressource tierce (polices, CDN).
- Cache d'abord pour les GET de même origine ; toute navigation reçoit `index.html` ; pas de paramètres d'URL.
- Ne supprimer que ses propres caches (préfixe), jamais `caches.keys()` en bloc : l'origine peut être partagée (section 11).
- Mise à jour appliquée **uniquement à l'écran-titre**, jamais en cours de partie ; le format de sauvegarde est migré par l'application, pas par le worker.
- Sans service worker (mode Isolement, navigation privée éventuelle) : le jeu doit fonctionner en ligne et l'annoncer (« hors-ligne indisponible sur cet appareil »).
- Pas d'`await` au niveau racine dans les modules.

```js
// sw.js — script classique
const VERSION = '__VERSION_BUILD__';
const PREFIX = 'jeu-';                               // préfixe propre au jeu
const CACHE = `${PREFIX}precache-${VERSION}`;
const ASSETS = ['./', './index.html', './manifest.webmanifest' /* … liste générée */];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })));
  })());                                             // pas de skipWaiting() ici
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req.mode === 'navigate' ? './index.html' : req);
    return hit || fetch(req);
  })());
});
```

```js
// Côté page
let updateRequested = false, reloading = false;

export async function registerSW() {
  if (!('serviceWorker' in navigator)) return null;
  const reg = await navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!updateRequested || reloading) return;       // ignore la première prise de contrôle
    reloading = true;
    location.reload();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') reg.update().catch(() => {});
  });
  return reg;
}

export function applyUpdateIfIdle(reg) {             // à appeler seulement à l'écran-titre
  if (reg && reg.waiting) { updateRequested = true; reg.waiting.postMessage('SKIP_WAITING'); }
}
```

---

## 3. Stockage des sauvegardes

### Constats

- **Isolation Safari / app installée** : sur iOS, le stockage n'est pas partagé entre Safari et chaque icône installée. [V: https://web.dev/learn/pwa/detection] « Les données de site des apps web d'écran d'accueil sont isolées de Safari. » [V: https://webkit.org/tracking-prevention/] Une partie commencée dans Safari **n'est pas** retrouvée dans l'app installée.
- Seule exception : depuis iOS 17.2, les **cookies** sont copiés vers l'app web au moment de l'ajout à l'écran d'accueil ; « aucun autre type de stockage local n'est copié ». [V: https://webkit.org/blog/14787/webkit-features-in-safari-17-2/]
- **Plafond de 7 jours (ITP)** : dans Safari, IndexedDB, LocalStorage, SessionStorage, enregistrements de service worker et cache sont effacés après 7 jours d'utilisation de Safari sans interaction avec le site ; les apps web d'écran d'accueil sont exemptées. [V: https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/] [V: https://webkit.org/tracking-prevention/] MDN décrit de même l'éviction proactive de Safari. [V: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]
- **Quota et éviction** : voir section 2. `navigator.storage.persist()` est accordé sans invite, selon des heuristiques « comme le fait que le site soit ouvert en app web d'écran d'accueil ». [V: https://webkit.org/blog/14403/updates-to-storage-policy/] `persist`/`persisted` : 15.2 ; `estimate` : 17. [V: BCD › api.StorageManager]
- Le stockage est **par origine** : deux sites sur la même origine partagent quota et données ; Web Storage est limité à environ 5 Mio. [V: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]
- Fragilités documentées par les notes de version Apple : « données de site évincées de façon inattendue » (corrigé 17.4) ; « connexions IndexedDB définitivement rompues jusqu'au rechargement de la page » (corrigé 26.5) ; transaction IndexedDB bloquée (corrigé 27). [V: https://developer.apple.com/documentation/safari-release-notes/safari-17_4-release-notes] [V: https://developer.apple.com/documentation/safari-release-notes/safari-26_5-release-notes] [V: https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes] Sur certains iOS 14, le premier `indexedDB.open()` ne répondait jamais. [V: BCD › api.IDBFactory.open]
- Mode Isolement : IndexedDB désactivé (17.0). [V: https://developer.apple.com/documentation/safari-release-notes/safari-17-release-notes]
- **Export** : `navigator.share` 12.2, partage de fichiers et `canShare` 14, activation utilisateur transitoire requise ; types partageables incluant `text/plain` (`.txt`) mais **pas JSON**. [V: BCD › api.Navigator.share] [V: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share] `showSaveFilePicker`/`showOpenFilePicker` : non. `clipboard.writeText` : 13.4, sur geste utilisateur. [V: BCD › api.Window.showSaveFilePicker, api.Clipboard.writeText] Safari 27.2 corrige un échec de l'API Clipboard à la première tentative. [V: https://webkit.org/blog/18515/webkit-features-for-safari-27-2/]
- Non vérifiés : suppression des données quand l'icône est supprimée ; comportement de la navigation privée ; `<a download>` sur un Blob dans l'app installée ; copie des cookies créés en JavaScript lors de l'installation ; durée de vie de ces cookies sous ITP : **[NV]**.

### Recommandations

- **La partie se joue dans l'app installée.** En onglet Safari : proposer l'installation d'abord ; si le joueur continue, l'avertir que la progression ne suivra pas dans l'app installée et peut être effacée par Safari.
- Sauvegarde minuscule (état narratif) : **écriture synchrone dans `localStorage`** (fiable dans `pagehide`) et **copie asynchrone dans IndexedDB**. Au chargement, prendre l'enregistrement valide de `rev` le plus élevé. Deux mécanismes indépendants couvrent la panne de l'un.
- Enregistrement `{ schema, rev, state }`, migrations explicites par `schema`, validation à la lecture (une sauvegarde illisible ne doit jamais bloquer le lancement).
- Clés et noms de base **préfixés** (origine potentiellement partagée).
- Appeler `navigator.storage.persist()` une fois en mode installé ; ne rien promettre sur le résultat.
- Expérience en une seule traversée : écrire à chaque étape narrative, pas seulement à la fermeture.
- Export/import manuel accessible depuis l'écran-titre : c'est la seule portabilité réelle entre Safari, l'app installée et un autre appareil.

```js
const KEY = 'jeu.save.v1';

export function saveSync(state) {
  const rec = { schema: 1, rev: Date.now(), state };
  try { localStorage.setItem(KEY, JSON.stringify(rec)); } catch { /* quota, stockage indisponible */ }
  idbPut(rec).catch(() => reopenIdbLater());         // copie asynchrone, jamais bloquante
}

export async function exportSave(code) {             // à appeler depuis un 'click'
  const file = new File([code], 'sauvegarde.txt', { type: 'text/plain' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return 'partage'; }
    catch (e) { if (e.name === 'AbortError') return 'annule'; }
  }
  try { await navigator.clipboard.writeText(code); return 'copie'; } catch { /* suite */ }
  return 'manuel';                                   // afficher le code dans un <textarea readonly>
}
```

---

## 4. Audio (critique)

### Constats

- **Déverrouillage** : sur Safari iOS, un `AudioContext` neuf est suspendu jusqu'à un `resume()` déclenché par une action de l'utilisateur ; `AudioContext` sans préfixe depuis 14.5. [V: BCD › api.AudioContext] Les notes 16.4 mentionnent « n'exiger qu'une activation utilisateur transitoire pour le rendu Web Audio ». [V: https://developer.apple.com/documentation/safari-release-notes/safari-16_4-release-notes]
- **État `interrupted`** : état propre aux interruptions extérieures à l'app (appel, app de conférence prenant le matériel audio). « Sur Safari iOS, quand l'utilisateur quitte la page (changement d'onglet, navigateur réduit, écran éteint), l'état passe à `interrupted` et le contexte doit être repris. » Règles de transition : `suspend()` pendant une interruption donne `suspended` ; `resume()` sur un contexte suspendu pendant une interruption donne `interrupted` ; un contexte déjà suspendu ne passe pas tout seul à `interrupted`. [V: https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/state] Valeur `interrupted` et événement `statechange` présents depuis iOS 9. [V: BCD › api.BaseAudioContext.state]
- **Audio Session API** : `navigator.audioSession.type` depuis 16.4 (« sous-ensemble » de l'API) ; **`audioSession.state` et son événement `statechange` ne sont pas pris en charge** sur Safari iOS. [V: https://webkit.org/blog/13966/webkit-features-in-safari-16-4/] [V: BCD › api.AudioSession]
- Type par défaut `auto` : chaque source a son type par défaut ; **un `AudioContext` vaut `ambient`**, et le type retombe sur `ambient` si rien d'autre n'est actif. Types disponibles : `auto`, `ambient`, `playback`, `transient`, `transient-solo`, `play-and-record`. [V: https://developer.mozilla.org/en-US/docs/Web/API/Audio_Session_API] [V: https://developer.mozilla.org/en-US/docs/Web/API/AudioSession/type]
- **Commutateur silencieux** : côté natif, la catégorie « ambient » est coupée par le commutateur Silencieux et par le verrouillage de l'écran et se mélange aux autres sons ; la catégorie « playback » continue en mode silencieux et, par défaut, interrompt les autres sons. [V: https://developer.apple.com/documentation/avfaudio/avaudiosession/category-swift.struct/ambient] [V: https://developer.apple.com/documentation/avfaudio/avaudiosession/category-swift.struct/playback] La correspondance entre les types web et ces catégories est une **déduction** : **[NV]**. Conséquence probable : un jeu 100 % Web Audio sans réglage est **muet quand l'iPhone est en mode silencieux**.
- `HTMLMediaElement.volume` est en lecture seule sur iOS (toujours 1). [V: BCD › api.HTMLMediaElement.volume] Ne pas mixer avec des balises `<audio>`.
- **Fréquence d'échantillonnage** : par défaut celle du périphérique de sortie ; options `sampleRate` et `latencyHint` depuis 14.5 ; `baseLatency` 14.5 ; `outputLatency` 18.4. [V: https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/AudioContext] [V: BCD › api.AudioContext]
- **Nœuds** : Convolver, WaveShaper, BiquadFilter depuis iOS 6 ; StereoPanner, ConstantSource, IIRFilter, `cancelAndHoldAtTime` depuis 14.5. [V: BCD › api.ConvolverNode, api.StereoPannerNode, api.AudioParam.cancelAndHoldAtTime]
- **AudioWorklet** : 14.5 ; blocs de 128 échantillons ; `process()` doit renvoyer `true` pour rester actif ; **`import` non pris en charge dans les worklets**. [V: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_AudioWorklet] [V: BCD › javascript.statements.import.worklet_support]
- **Bogues corrigés récemment** (donc présents sur les versions antérieures encore en circulation) :
  - 15.2 : dérive de `AudioContext.currentTime` en Bluetooth [V: https://developer.apple.com/documentation/safari-release-notes/safari-15_2-release-notes] ;
  - 16.3 : son Web Audio dégradé au passage haut-parleur → casque [V: https://developer.apple.com/documentation/safari-release-notes/safari-16_3-release-notes] ;
  - 17.6 : distorsion avec les AudioWorklets [V: https://developer.apple.com/documentation/safari-release-notes/safari-17_6-release-notes] ;
  - 26.2 : élément audio muet à la réouverture d'une app web d'écran d'accueil [V: https://webkit.org/blog/17640/webkit-features-for-safari-26-2/] ;
  - 27.2 : décodage AAC par `decodeAudioData` [V: https://webkit.org/blog/18515/webkit-features-for-safari-27-2/] ;
  - 27.3 : `currentFrame` à 0 pour un AudioWorklet créé contexte suspendu ; processeur détruit trop tôt ; `exponentialRampToValueAtTime` de durée nulle produisant NaN ; `ConvolverNode.buffer = null` ne libérant pas la réponse impulsionnelle ; bornage de `loopStart`/`loopEnd`. [V: https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes]
- Safari 26 ajoute des protections contre les scripts de pistage connus lisant les résultats Web Audio. [V: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/] Sans incidence tant que le jeu ne tire aucune logique d'une relecture audio.
- Non vérifiés : comportement réel du commutateur silencieux selon le type ; poursuite du son en arrière-plan ou écran verrouillé avec `playback` ; coût processeur et nombre maximal de nœuds ; valeurs réelles de fréquence d'échantillonnage et comportement au changement de sortie (casque, Bluetooth, AirPlay) ; besoin d'un geste pour reprendre après une interruption : **[NV]**.

### Recommandations

- **Un seul `AudioContext`**, créé dans le gestionnaire `click` d'un vrai `<button>` (« Commencer », casque conseillé), `resume()` appelé de façon synchrone dans ce même gestionnaire.
- **Type de session choisi explicitement.** Par défaut proposé : `playback` (le son joue même en mode silencieux, au prix d'interrompre la musique du joueur). Réglage « Respecter le mode silencieux » : `ambient`. Le choix se fait au moment où le joueur accepte le son, jamais dans son dos.
- **Test sonore d'accueil** (« Entendez-vous ce son ? ») : aucune API vérifiée ne permet de lire l'état du commutateur ; c'est le seul garde-fou, notamment sous iOS 16.4 où `audioSession` n'existe pas.
- **Machine d'état unique** : la source de vérité est « le jeu veut du son » ET « la page est visible ». En arrière-plan : `suspend()` explicite, quel que soit le type de session. Au retour : tenter `resume()`, et si l'état n'est pas `running` peu après, afficher « Toucher pour reprendre » (bouton qui rappelle `resume()` dans son `click`). Ne jamais supposer que `resume()` aboutit.
- **Graphe reconstructible** : toute l'ambiance se déduit de l'état du jeu (lieu, tension, voix actives). Après reprise, changement de fréquence ou recréation du contexte, on reconstruit, on ne « rejoue » pas un historique.
- **Horloge** : planifier à partir de `ctx.currentTime` relu au moment de planifier ; ne jamais accumuler d'instants absolus à travers une suspension.
- **Bruit** : deux ou trois `AudioBuffer` de bruit (2 à 4 s) générés une fois, joués en `loop = true` sur toute leur longueur (pas de `loopStart`/`loopEnd`), colorés par filtres. Pas d'AudioWorklet pour du simple bruit.
- **Réverbération** : une seule `ConvolverNode`, réponse impulsionnelle générée à `ctx.sampleRate`, conservée toute la session, alimentée par des départs ; ne pas créer ni détruire de convolueurs en cours de jeu.
- **Automations** : `setTargetAtTime` ou rampes linéaires ; jamais de rampe exponentielle de durée nulle ni vers 0.
- **AudioWorklet** seulement si une synthèse l'exige : fichier autonome sans `import`, nœud créé après la résolution de `resume()`, `process()` renvoie toujours `true`.
- **Budget** : fixer un plafond de voix simultanées et mesurer sur le plus ancien appareil visé ; prévoir un mode « audio allégé » (sans convolution).
- Ne jamais coder 44100 ou 48000 : toute durée en secondes, tout tampon dimensionné avec `ctx.sampleRate`.

```js
// audio.js
let ctx = null;
let wanted = false;                                   // le jeu veut du son

export function enableAudio({ respectSilent = false } = {}) {
  // Appel synchrone depuis un gestionnaire 'click'.
  if (navigator.audioSession) {
    try { navigator.audioSession.type = respectSilent ? 'ambient' : 'playback'; } catch { /* ignoré */ }
  }
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'interactive' });   // pas de sampleRate imposé
    ctx.addEventListener('statechange', syncAudio);
    buildGraph(ctx);                                  // idempotent, déduit de l'état du jeu
  }
  wanted = true;
  return ctx.resume();
}

export function syncAudio() {
  if (!ctx) return;
  const shouldRun = wanted && document.visibilityState === 'visible';
  if (!shouldRun && ctx.state === 'running') ctx.suspend();
  if (shouldRun && ctx.state !== 'running') ctx.resume().catch(() => {});
  setTimeout(() => ui.showTapToResume(shouldRun && ctx.state !== 'running'), 300);
}
document.addEventListener('visibilitychange', syncAudio);
addEventListener('pageshow', syncAudio);

export function makeImpulse(ctx, seconds = 2.5, decay = 3) {
  const n = Math.floor(seconds * ctx.sampleRate);
  const buf = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay);
  }
  return buf;
}
```

---

## 5. Affichage

### Constats

- **Encoche, coins, indicateur d'accueil** : `viewport-fit=cover` puis `env(safe-area-inset-*)`, combinables avec `max()`. [V: https://webkit.org/blog/7929/designing-websites-for-iphone-x/] `env()` depuis 11.3. [V: BCD › css.types.env] Valeurs réelles autour de la Dynamic Island : **[NV]**.
- **Unités de viewport** : `100vh` est trop haut sur mobile quand l'interface du navigateur est visible ; `svh`, `lvh`, `dvh` depuis 15.4. [V: https://web.dev/blog/viewport-units] [V: https://webkit.org/blog/12445/new-webkit-features-in-safari-15-4/] Correctifs `dvh`/`svh` en 16.1 et 17.4. [V: https://developer.apple.com/documentation/safari-release-notes/safari-16_1-release-notes] [V: https://developer.apple.com/documentation/safari-release-notes/safari-17_4-release-notes]
- **Orientation** : `orientation` du manifest et `screen.orientation.lock()` ne sont pas pris en charge ; `screen.orientation.type`, `angle` et l'événement `change` existent depuis 16.4. [V: BCD › html.manifest.orientation, api.ScreenOrientation.lock] [V: https://webkit.org/blog/13966/webkit-features-in-safari-16-4/] **Aucun moyen web de verrouiller l'orientation.**
- **Plein écran** : l'API Fullscreen n'existe que sur iPad, avec un bouton système en surimpression et sortie par balayage vers le bas, « inadaptée aux jeux ». [V: BCD › api.Element.requestFullscreen] Le « plein écran » du jeu est le mode installé.
- **Tailles de fenêtre** : avec l'iPhone pliable, les largeurs de viewport vont de 382 à 951 px et les hauteurs de 368 à 902 px (extérieur portrait 382×580 ; extérieur paysage 594×368 ; intérieur portrait 669×867 ; intérieur paysage 951×585 ; côte à côte 385×571, hauteurs `svh`). Les API Device Posture et Viewport Segments sont derrière des drapeaux. Safari prolonge la couleur de fond de la page derrière ses commandes. [V: https://webkit.org/blog/18486/webkit-features-for-safari-27-1/] Sur iPad, le multitâche impose aussi des fenêtres de taille arbitraire **[NV]**.
- **Zoom** : `user-scalable=no` et `maximum-scale` sont ignorés par défaut depuis iOS 10, et MDN les déconseille pour l'accessibilité. [V: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport] `touch-action` : 9.3 (`manipulation`), 13 (`none`, `pan-x`, `pinch-zoom`). [V: BCD › css.properties.touch-action] Un événement non standard `gesturestart` existe. [V: BCD › api.Element.gesturestart_event]
- **Rebond** : `overscroll-behavior` depuis 16, **partiel** : sans effet sur un conteneur sans débordement défilable [V: BCD › css.properties.overscroll-behavior] ; les notes 16.4 annoncent un correctif pour `none` quand la page est trop petite pour défiler. [V: https://developer.apple.com/documentation/safari-release-notes/safari-16_4-release-notes] Le plus sûr reste un document qui ne défile pas.
- **Sélection et menus** : `user-select` exige le préfixe `-webkit-` ; `text-size-adjust` aussi. [V: BCD › css.properties.user-select, css.properties.text-size-adjust] L'événement `contextmenu` n'est pas émis sur iOS. [V: BCD › api.Element.contextmenu_event] `-webkit-touch-callout: none` : **[NV]**.
- **Mode sombre** : `color-scheme` depuis 13 (balise meta 12.2). [V: BCD › css.properties.color-scheme] **Adaptive Dark Mode** (Safari 27.3) transforme les pages claires quand l'utilisateur l'active ; les pages déjà sombres ou déclarant `color-scheme: light dark` ne sont pas modifiées, les `<canvas>` non plus ; refus possible par `only light` ; la déclaration doit être statique (HTML/CSS), pas posée en JavaScript. [V: https://webkit.org/blog/18541/introducing-adaptive-dark-mode/] Application aux apps web installées : **[NV]**.
- Notes 27.3 : correction d'un « flou trop prononcé en haut de l'écran » dans les apps web d'écran d'accueil ; nouvelle clé de viewport `interactive-widget` (clavier). [V: https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes] Le système dessine donc un effet en haut de l'écran sur les versions 26/27 : à observer sur appareil.
- Geste de retour par balayage depuis le bord en mode installé : **[NV]**.

### Recommandations

- **Portrait et paysage tous deux pris en charge**, mise en page par contraintes (grille, `clamp()`, `min()`), minimum 382×368 px. Si une scène exige un format, la cadrer (bandes noires) plutôt que demander de tourner l'appareil.
- Racine `position: fixed; inset: 0` ; `html`/`body` en `overflow: hidden`, fond noir ; seuls des panneaux internes défilent (journal du récit), avec `overscroll-behavior: contain`.
- Zones sûres appliquées à l'interface, pas au canvas : le décor va bord à bord, les commandes restent dans la zone sûre. Rien d'essentiel dans les 60 px du haut tant que le flou système n'a pas été observé.
- `touch-action: none` sur le canvas, `manipulation` sur l'interface ; ne pas désactiver le zoom dans la balise viewport.
- `color-scheme: dark` dans le HTML et le CSS statiques.
- Recalculer la mise en page sur `resize` et sur `screen.orientation` `change` ; ne jamais déduire l'appareil de la taille.

```css
:root { color-scheme: dark; -webkit-text-size-adjust: 100%; }
html, body { margin: 0; height: 100%; background: #000; overflow: hidden; overscroll-behavior: none; }
#app   { position: fixed; inset: 0; }
#scene { width: 100%; height: 100%; display: block; touch-action: none; }
.ui {
  padding: max(12px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right))
           max(12px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
  touch-action: manipulation;
}
.ui, #scene { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
.recit { -webkit-user-select: text; user-select: text; overflow-y: auto; overscroll-behavior: contain; }
```

---

## 6. Canvas et performances

### Constats

- **Taille maximale** : MDN indique que « les appareils iOS limitent la taille du canvas à 4 096 × 4 096 pixels ». [V: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas]
- **Mémoire totale** : il existe une « limite maximale de mémoire canvas » dont le dépassement fait échouer la création de contexte (correctif 17.0) ; en 27.3, correction d'un contexte 2D « resté inutilisable après un échec temporaire d'allocation ». [V: https://developer.apple.com/documentation/safari-release-notes/safari-17-release-notes] [V: https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes] Valeur chiffrée de la limite : **[NV]**.
- **Perte de contexte 2D** : `contextlost`, `contextrestored` et `isContextLost()` ne sont pas pris en charge pour le 2D sur Safari iOS. [V: BCD › api.HTMLCanvasElement.contextlost_event] Aucun signal : il faut savoir tout redessiner.
- **Filtres** : `ctx.filter` n'est disponible que derrière un drapeau. [V: BCD › api.CanvasRenderingContext2D.filter] Safari 27.0 corrige un chargement « extrêmement lent sur iPhone causé par des filtres de flou à grand rayon ». [V: https://webkit.org/blog/18325/webkit-features-for-safari-27-0/] MDN recommande d'éviter `shadowBlur` et le rendu de texte dans la boucle, de pré-rendre hors écran et d'empiler des calques. [V: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas]
- **Disponibilités** : OffscreenCanvas 2D en 16.4, WebGL en 17.0 ; `ImageBitmap` 15 ; `willReadFrequently` 18 ; option `alpha` du contexte 2D non prise en charge ; `desynchronized` 15 ; `requestIdleCallback` absent ; `devicePixelContentBoxSize` absent. [V: https://webkit.org/blog/13966/webkit-features-in-safari-16-4/] [V: https://webkit.org/blog/14445/webkit-features-in-safari-17-0/] [V: BCD › api.OffscreenCanvas, api.Window.requestIdleCallback]
- **Polices dans le canvas** : `document.fonts.load()`/`ready` depuis iOS 10 ; correctif 16.4 pour du texte de police web « qui se rafraîchit ou disparaît » dans un canvas. [V: BCD › api.FontFaceSet] [V: https://developer.apple.com/documentation/safari-release-notes/safari-16_4-release-notes]
- **Relecture de pixels** : la navigation privée ajoute du bruit aux API d'empreinte (17.0), Safari 26 l'étend aux scripts de pistage connus, 27.3 corrige l'injection de bruit canvas. [V: https://webkit.org/blog/14445/webkit-features-in-safari-17-0/] [V: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/] Ne jamais fonder une logique de jeu sur `getImageData` ou `toDataURL`.
- **Arrière-plan** : `requestAnimationFrame` est suspendu et les minuteries ralenties quand la page est cachée. [V: https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API]
- Non vérifiés : cadence de `requestAnimationFrame` sur écran ProMotion (60 ou 120 Hz) et en mode économie d'énergie (30 Hz ?) — rien trouvé dans le blog WebKit, les notes Apple ni les notes Technology Preview 169 à 258 ; DPR réel des appareils ; seuils thermiques : **[NV]**.

### Recommandations

- **Plafonner la résolution** : DPR effectif limité à 2, budget total de pixels (valeur de départ 3,5 millions, choix d'ingénierie à ajuster sur appareil, pas une limite vérifiée), 4096 px par côté.
- **Peu de canvas** : un canvas de scène, au plus un ou deux calques, tous créés une fois et réutilisés ; les tampons hors écran (sprites, textures de grain, vignettes) sont alloués au chargement d'une scène, jamais par image.
- **Effets** : flou, grain, vignettage pré-calculés dans des tampons ou obtenus par compositing (`globalAlpha`, `globalCompositeOperation`) ; pas de `ctx.filter` ; `shadowBlur` proscrit dans la boucle ; éviter les gros `filter: blur()` CSS animés.
- **Texte narratif en DOM** (netteté, Dynamic Type, VoiceOver, sélection) ; le canvas ne porte que l'image.
- **Boucle** : pas de temps réel inutile. Rendu à la demande (drapeau « sale ») pour les écrans statiques ; animation d'ambiance limitée à 30 images par seconde ; mouvement calculé à partir du temps écoulé, `dt` borné (par exemple 100 ms) pour absorber les retours d'arrière-plan et toute cadence d'écran.
- **Reprise** : au retour au premier plan, après `resize` ou `pageshow`, redessiner intégralement depuis l'état.
- Attendre `document.fonts.load()` avant tout `fillText` avec une police embarquée.

```js
const MAX_DPR = 2, MAX_PIXELS = 3.5e6, MAX_SIDE = 4096;

export function resizeCanvas(canvas) {
  const r = canvas.getBoundingClientRect();
  if (!r.width || !r.height) return 1;
  let s = Math.min(window.devicePixelRatio || 1, MAX_DPR);
  s = Math.min(s, Math.sqrt(MAX_PIXELS / (r.width * r.height)), MAX_SIDE / Math.max(r.width, r.height));
  const w = Math.max(1, Math.round(r.width * s)), h = Math.max(1, Math.round(r.height * s));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  return s;                                           // échelle à appliquer avec ctx.setTransform
}

let last = 0, dirty = true, running = false;
function frame(t) {
  if (!running) return;
  const dt = Math.min(100, t - last); last = t;
  if (update(dt) || dirty) { draw(); dirty = false; }
  requestAnimationFrame(frame);
}
export const loop = {
  start() { if (!running) { running = true; last = performance.now(); dirty = true; requestAnimationFrame(frame); } },
  stop()  { running = false; },
};
```

---

## 7. Entrées tactiles

### Constats

- **Pointer Events** depuis iOS 13 (`setPointerCapture` 13, `getCoalescedEvents` 18.2) ; améliorations d'interopérabilité en 18.2 et 26.2. [V: BCD › api.PointerEvent] [V: https://webkit.org/blog/16301/webkit-features-in-safari-18-2/] [V: https://webkit.org/blog/17640/webkit-features-for-safari-26-2/]
- **Délai de 350 ms** : supprimé avec `width=device-width` à l'échelle initiale ou avec `touch-action: manipulation`. [V: https://webkit.org/blog/5610/more-responsive-tapping-on-ios/]
- **`:hover` reste collé** après un toucher sur iOS ; les requêtes média `hover` et `pointer` existent depuis iOS 9. [V: BCD › css.selectors.hover, css.at-rules.media.hover]
- **Appui long** : pas d'événement `contextmenu` sur iOS. [V: BCD › api.Element.contextmenu_event]
- **Taille des cibles** : zone de toucher d'au moins 44×44 pt ; taille par défaut des commandes iOS/iPadOS 44×44 pt, minimum 28×28 pt. [V: https://developer.apple.com/design/human-interface-guidelines/buttons] [V: https://developer.apple.com/design/human-interface-guidelines/accessibility]
- **Haptique** : `navigator.vibrate` et `GamepadHapticActuator` ne sont pas pris en charge. [V: BCD › api.Navigator.vibrate] Seul retour haptique web documenté : celui de `<input type="checkbox" switch>` (17.4), actif sur iOS 18. [V: https://webkit.org/blog/15865/webkit-features-in-safari-18-0/] Le déclencher par un basculement programmatique : **[NV]**, astuce fragile.
- **VoiceOver** : jusqu'à 27.3, une activation VoiceOver produisait un `click` (avec `detail` à 0) sans événements pointeur. [V: https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes] Une action liée uniquement à `pointerup` est donc inaccessible.
- Les événements synthétiques de test ne sont pas « de confiance » : ils ne déverrouillent ni l'audio ni le partage. [V: https://playwright.dev/docs/touch-events]

### Recommandations

- Pointer Events partout ; **toute action de jeu se déclenche sur `click`** d'un élément focalisable (`<button>`), les pointeurs ne servant qu'aux gestes continus (glisser, maintenir) sur le canvas.
- Styles de survol sous `@media (hover: hover)` ; retour visuel au toucher par `:active` ou classe posée sur `pointerdown`.
- Cibles de 44×44 px CSS au minimum, espacées ; zones interactives du canvas agrandies de la même façon.
- Appui long maison (minuterie + tolérance de déplacement), **toujours doublé d'une alternative simple** (bouton) : l'appui long est invisible et difficile pour certains joueurs.
- Aucune mécanique ne dépend du retour haptique ; le remplacer par le son et l'image.
- Pas de geste partant du bord de l'écran (conflits avec les gestes système).

```js
export function onLongPress(el, fn, ms = 500, slop = 10) {
  let timer = 0, x = 0, y = 0;
  const cancel = () => { clearTimeout(timer); timer = 0; };
  el.addEventListener('pointerdown', (e) => {
    cancel();
    if (!e.isPrimary) return;
    x = e.clientX; y = e.clientY;
    timer = setTimeout(() => { timer = 0; fn(e); }, ms);
  });
  el.addEventListener('pointermove', (e) => {
    if (timer && Math.hypot(e.clientX - x, e.clientY - y) > slop) cancel();
  });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(type, cancel);
}
```

---

## 8. Cycle de vie

### Constats

- `visibilitychange` complet depuis 14.5, mais ne se déclenche pas dans certains cas de navigation : écouter aussi `pagehide`. [V: BCD › api.Document.visibilitychange_event] `beforeunload` n'est pas pris en charge sur iOS ; `freeze`, `resume` et `wasDiscarded` non plus. [V: BCD › api.Window.beforeunload_event, api.Document.freeze_event]
- Ne jamais utiliser `unload` ; utiliser `pagehide` et `pageshow` (avec `event.persisted` pour un retour depuis le cache avant/arrière). [V: https://web.dev/articles/bfcache]
- Page cachée : `requestAnimationFrame` suspendu, minuteries ralenties [V: https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API] ; les heuristiques de ralentissement ont encore changé en 27.3. [V: https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes]
- **Wake Lock** : API disponible depuis 16.4 dans Safari, mais **fonctionnelle dans les apps web d'écran d'accueil seulement depuis iOS/iPadOS 18.4**. [V: https://webkit.org/blog/16574/webkit-features-in-safari-18-4/] [V: BCD › api.Navigator.wakeLock] Le verrou est relâché quand la page est cachée, se redemande sur `visibilitychange`, et peut être refusé (batterie faible). [V: https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API]
- Audio : passage à `interrupted` en quittant la page (section 4).
- IndexedDB : connexions pouvant rester rompues jusqu'au rechargement (corrigé 26.5, section 3).
- Non vérifiés : fréquence à laquelle iOS tue le processus d'une app web en arrière-plan ; relance à froid systématique ou reprise à chaud ; minuteries exactes en arrière-plan : **[NV]**. À traiter comme certain : **l'app peut être tuée sans préavis**.

### Recommandations

- **Tout état de jeu est sérialisable et déjà écrit** avant que le joueur ne quitte : sauvegarde à chaque étape narrative, plus une écriture synchrone sur `visibilitychange` (caché) et `pagehide`.
- **Reprise à froid fidèle** : au lancement, restaurer exactement la scène, le texte affiché et l'ambiance sonore (après le geste de déverrouillage). L'écran de reprise sert de geste audio (« Reprendre »).
- Aucune logique fondée sur le temps réel écoulé en arrière-plan ; les minuteries narratives comptent le temps de jeu visible.
- En arrière-plan : arrêter la boucle, suspendre l'audio, relâcher le Wake Lock. Au retour : redessiner, redemander le Wake Lock, synchroniser l'audio, vérifier la mise à jour.
- Wake Lock demandé seulement pendant les phases de lecture ou d'écoute sans interaction ; son absence (avant 18.4 en mode installé, ou refus) ne doit rien casser.

```js
let wake = null;
async function keepAwake() {
  if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
  try { wake = await navigator.wakeLock.request('screen'); } catch { /* refus : sans conséquence */ }
}

const flush = () => saveSync(game.snapshot());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { flush(); loop.stop(); }
  else { loop.start(); keepAwake(); }
});
addEventListener('pagehide', flush);
addEventListener('pageshow', (e) => { if (e.persisted) loop.start(); });
```

---

## 9. Accessibilité

### Constats

- **Préférences système** : `prefers-reduced-motion` (10.3), `prefers-contrast` (14.5) ; `prefers-reduced-transparency` non pris en charge ; `forced-colors` jamais vrai. [V: BCD › css.at-rules.media.prefers-reduced-motion, prefers-contrast, prefers-reduced-transparency, forced-colors]
- **Dynamic Type** : les mots-clés `font: -apple-system-body` (et voisins) suivent la taille de texte du système. [V: https://webkit.org/blog/3709/using-the-system-font-in-web-content/] `env(preferred-text-scale)` et la balise meta `text-scale` ne sont pas pris en charge. [V: BCD › css.types.env.preferred-text-scale] Comportement en app installée : **[NV]**.
- Repères Apple : texte agrandissable d'au moins 200 %, contraste 4,5:1, respect de « Réduire les animations », sous-titres pour l'audio. [V: https://developer.apple.com/design/human-interface-guidelines/accessibility]
- **Régions live** : elles doivent exister vides avant d'être alimentées ; `role="log"` vaut `aria-live="polite"` ; cumuler `role="alert"` et `aria-live="assertive"` fait lire deux fois sous VoiceOver iOS. [V: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions] Safari 27.2 corrige VoiceOver répétant le texte quand une région live est **re-rendue au lieu d'être complétée**. [V: https://webkit.org/blog/18515/webkit-features-for-safari-27-2/]
- Canvas : Safari 27.0 corrige `drawFocusIfNeeded` avec VoiceOver. [V: https://webkit.org/blog/18325/webkit-features-for-safari-27-0/] Un canvas reste opaque aux lecteurs d'écran sans équivalent DOM.
- `<dialog>` (15.4) et `inert` (15.5) disponibles pour les modales. [V: BCD › api.HTMLDialogElement, api.HTMLElement.inert]
- Désactiver le zoom nuit à l'accessibilité, et iOS l'ignore. [V: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport]

### Recommandations

- **Tout ce qui se lit ou s'active est en DOM** : récit, choix, menus. Le canvas est décoratif (`aria-hidden="true"`), et toute information portée par l'image a un équivalent textuel.
- Récit dans un conteneur `role="log"` présent dès le chargement, **alimenté par ajout de nœuds** (jamais de remplacement du contenu) ; effet « machine à écrire » purement visuel, le texte complet étant inséré d'un bloc pour VoiceOver.
- **Sous-titres sonores** : chaque événement sonore procédural porteur de sens émet une description textuelle (« [un grattement, derrière la cloison] ») affichable à l'écran ; réglage activé par défaut tant que l'audio n'est pas confirmé.
- `prefers-reduced-motion` : supprimer tremblements, flashs, parallaxes, glitchs ; conserver les fondus. Réglage équivalent en jeu, plus une option « sans effets lumineux brusques ».
- `prefers-contrast: more` : texte à contraste maximal, suppression des voiles et du grain sur les zones de lecture.
- Taille du texte : base Dynamic Type + curseur en jeu ; la mise en page doit tenir à 200 %.
- Ordre de focus cohérent, focus déplacé à l'ouverture des panneaux, `inert` sur l'arrière-plan des modales.
- Aucune énigme ne dépend uniquement du son, de la couleur, d'un geste fin ou d'un délai.

```css
@supports (font: -apple-system-body) {
  .recit-cadre { font: -apple-system-body; }          /* taille pilotée par Dynamic Type */
}
.recit { font-family: var(--police-recit, Georgia, serif); font-size: calc(1em * var(--echelle-texte, 1)); line-height: 1.5; }
@media (prefers-reduced-motion: reduce) { .tremble, .glitch { animation: none !important; } }
```

```html
<div class="recit-cadre"><div class="recit" role="log" aria-label="Récit"></div></div>
<canvas id="scene" aria-hidden="true"></canvas>
```

---

## 10. Test

### Constats

- Le WebKit de Playwright est dérivé de la branche principale de WebKit et **n'est pas Safari** (« ne fonctionne pas avec la version de marque de Safari ») ; pour s'en approcher, l'exécuter sur macOS. [V: https://playwright.dev/docs/browsers] Playwright 1.66 embarque WebKit 27.2. [V: https://playwright.dev/docs/release-notes]
- **Les service workers ne sont pris en charge que sur les navigateurs Chromium** dans Playwright. [V: https://playwright.dev/docs/service-workers]
- Les « appareils » simulent agent utilisateur, taille d'écran, viewport, tactile ; l'émulation couvre `colorScheme`, `reducedMotion`, `forcedColors`, `contrast` et le mode hors-ligne (requêtes HTTP). [V: https://playwright.dev/docs/emulation]
- Les événements tactiles émis par `dispatchEvent` ne sont pas « de confiance ». [V: https://playwright.dev/docs/touch-events]
- Le Simulateur d'Xcode teste les apps web d'écran d'accueil (17.0) et l'iPhone pliable (Xcode 27.1), mais exige un Mac. [V: https://webkit.org/blog/14445/webkit-features-in-safari-17-0/] [V: https://webkit.org/blog/18486/webkit-features-for-safari-27-1/]

### Ce que Playwright WebKit ne peut pas prouver

Installation et mode autonome réel, barre d'état, zones sûres réelles, écran de lancement ; service worker et hors-ligne sous WebKit ; isolation du stockage, ITP, éviction ; session audio, commutateur silencieux, interruptions, changement de sortie ; cadence réelle, chauffe, mémoire canvas ; VoiceOver ; Wake Lock ; gestes système. Tout résultat Playwright doit être libellé **« moteur WebKit émulé, pas un appareil iOS »**.

### Recommandations

- Trois familles de tests automatisés :
  1. **WebKit** (mise en page, logique, accessibilité structurelle, sauvegarde `localStorage`) sur plusieurs viewports, service worker bloqué ;
  2. **Chromium** pour le service worker, le précache complet, le hors-ligne et le scénario de mise à jour ;
  3. tests unitaires purs (machine d'état audio, migrations de sauvegarde, moteur narratif) sans navigateur.
- L'audio se teste par l'état du graphe et de la machine d'état, pas par l'écoute.
- La check-list finale est exécutée par le commanditaire sur appareil réel ; chaque passage est daté et consigné.

```js
// playwright.config.js — dimensions de l'iPhone pliable tirées de l'article WebKit 27.1 ; iPad : valeurs indicatives [NV]
import { defineConfig, devices } from '@playwright/test';
const wk = (viewport) => ({ browserName: 'webkit', viewport, deviceScaleFactor: 2, hasTouch: true, isMobile: true, serviceWorkers: 'block' });

export default defineConfig({
  projects: [
    { name: 'webkit-iphone',        use: { ...devices['iPhone 13'], serviceWorkers: 'block' } },
    { name: 'webkit-mini-portrait', use: wk({ width: 382, height: 580 }) },
    { name: 'webkit-mini-paysage',  use: wk({ width: 594, height: 368 }) },
    { name: 'webkit-pliable-large', use: wk({ width: 951, height: 585 }) },
    { name: 'webkit-ipad-portrait', use: wk({ width: 1024, height: 1366 }) },
    { name: 'chromium-sw-horsligne', use: { ...devices['Pixel 7'] } },
  ],
});
```

---

## 11. Déploiement statique

### Constats

- HTTPS obligatoire (ou `localhost`). [V: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable]
- Manifest : type `application/manifest+json`, extension `.webmanifest` recommandée. [V: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest] `scope` et `start_url` relatifs à l'URL du manifest, par exemple `"start_url": "./"`. [V: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/scope]
- L'en-tête `Service-Worker-Allowed` (11.3) élargit le périmètre d'un service worker [V: BCD › http.headers.Service-Worker-Allowed], mais suppose de contrôler les en-têtes : sur un hébergement statique, placer `sw.js` à la racine du sous-chemin.
- Le script du service worker n'est pas servi depuis le cache HTTP par défaut lors des vérifications de mise à jour. [V: https://web.dev/articles/service-worker-lifecycle]
- **Le stockage est par origine** : tous les sites servis sous une même origine (par exemple plusieurs projets sous un même domaine d'hébergement, chacun dans son sous-chemin) partagent quota, `localStorage`, IndexedDB et caches. [V: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria]
- Import maps : 16.4 ; `modulepreload` : 17 ; `Cache-Control: immutable` : 11. [V: BCD › html.elements.script.type.importmap, html.elements.link.rel.modulepreload, http.headers.Cache-Control.immutable]
- Changer les métadonnées du manifest impose une réinstallation sur iOS. [V: https://web.dev/learn/pwa/update]
- GitHub Pages (documentation non consultée, hôte non autorisé) : durée de cache HTTP, impossibilité de définir des en-têtes, type MIME servi pour `.webmanifest`, rôle de `.nojekyll`, redirection vers l'URL avec barre oblique finale, atomicité des déploiements : **[NV]**.

### Recommandations

- **Chemins relatifs partout** (`./`), aucune URL absolue ni chemin commençant par `/` : le même build fonctionne à la racine d'un domaine comme sous un sous-chemin.
- `sw.js`, `index.html` et `manifest.webmanifest` dans le même dossier racine ; enregistrement avec `scope: './'`.
- **Préfixer** tous les noms (caches, clés `localStorage`, base IndexedDB) et ne jamais faire de nettoyage global.
- **Choisir l'origine définitive avant toute diffusion** : changer de domaine ou de sous-domaine, c'est perdre les sauvegardes et l'installation de tous les joueurs. Un domaine personnalisé est une dépense : décision du commanditaire (voir `docs/CONTINUITE.md`).
- Chaque déploiement modifie `sw.js` (version injectée) ; ne jamais renommer ni supprimer `sw.js`.
- Précache avec `cache: 'reload'` et `updateViaCache: 'none'` pour ne pas dépendre de la politique de cache de l'hébergeur.
- Vérifier après déploiement : type MIME du manifest, absence de redirection sur `./` et `./index.html`, réponse 200 pour chaque fichier de la liste de précache (un 404 fait échouer toute l'installation du service worker).
- Modules ES natifs sans `await` racine ; pas de dépendance réseau au lancement en dehors de la vérification de mise à jour.

---

## 12. Points non vérifiés (récapitulatif)

À lever sur appareil réel ou par une source non accessible cette session :

1. Cadence de `requestAnimationFrame` sur écran ProMotion et en mode économie d'énergie.
2. Valeur chiffrée de la limite de mémoire canvas ; DPR réels.
3. Effet réel du commutateur silencieux selon `audioSession.type` ; correspondance types web ↔ catégories AVAudioSession.
4. Son en arrière-plan ou écran verrouillé avec `playback` ; besoin d'un geste pour reprendre après interruption ; comportement au changement de sortie audio.
5. Coût processeur et nombre maximal de nœuds Web Audio.
6. Fonctionnement d'`apple-mobile-web-app-status-bar-style` sans `apple-mobile-web-app-capable` ; prise en charge de `mobile-web-app-capable`.
7. Écran de lancement sur iOS 26/27 (éclair blanc, capture précédente, images de démarrage).
8. Flou système en haut de l'écran en app installée ; marges réelles autour de la Dynamic Island.
9. Geste de retour depuis le bord en mode installé ; efficacité de `-webkit-touch-callout`.
10. Activation d'un service worker en attente au lancement à froid ; `cache: 'reload'` ; navigations depuis une réponse redirigée.
11. Fréquence de destruction du processus en arrière-plan ; relance à froid ou à chaud.
12. Suppression des données à la suppression de l'icône ; navigation privée ; `<a download>` en app installée ; cookies JavaScript copiés à l'installation.
13. Dynamic Type et Adaptive Dark Mode dans une app web installée ; icônes teintées d'iOS 26.
14. Détails de GitHub Pages (cache, en-têtes, MIME, redirections).
15. Contenu des bogues WebKit 264218 et 254545 (bugs.webkit.org refusé) ; caniuse.com non consulté.
16. Comportement réel du WebKit de Playwright au-delà de sa documentation.

---

## 13. Check-list de test sur appareil réel

À remplir à chaque campagne. Répéter au minimum sur : un iPhone récent, un iPhone ancien encore pris en charge, un iPad, un iPad Pro.

**En-tête de campagne**

- Date : ____ Testeur : ____ Version du jeu (build) : ____
- Appareil : ____ Version iOS/iPadOS : ____ Mode économie d'énergie : oui / non
- Sortie audio : haut-parleur / casque filaire / Bluetooth

### A. Installation

- [ ] Dans Safari, l'écran-guide d'installation s'affiche et ses instructions correspondent aux libellés réels du menu Partager.
- [ ] « Sur l'écran d'accueil » propose le bon nom et la bonne icône ; l'option « Ouvrir comme app web » est cochée par défaut.
- [ ] L'icône sur l'écran d'accueil est nette, sans bord ni fond parasite (modes clair, sombre et teinté).
- [ ] Le lancement s'ouvre sans interface Safari, sur la bonne page.
- [ ] Noter ce qui s'affiche pendant le lancement (écran blanc, noir, capture précédente) et sa durée.
- [ ] La barre d'état est lisible ; noter si le contenu passe dessous (translucide) ou non.
- [ ] Le jeu se reconnaît comme « installé » (pas d'écran-guide).
- [ ] Installation avec « Ouvrir comme app web » décoché : le jeu s'ouvre dans Safari et affiche l'avertissement prévu.
- [ ] Installation depuis un autre navigateur (Chrome ou Firefox iOS), si disponible.

### B. Hors-ligne et mise à jour

- [ ] Après un premier lancement complet en ligne : activer le mode Avion, fermer l'app depuis le sélecteur d'apps, relancer : le jeu démarre et se joue intégralement.
- [ ] Hors-ligne, aucun élément manquant (police, icône, texte) sur un parcours complet.
- [ ] Lancement hors-ligne après redémarrage de l'appareil.
- [ ] Lancement hors-ligne après plusieurs jours sans ouverture (noter la durée).
- [ ] Mise à jour : déployer une version N+1, ouvrir l'app en ligne, revenir à l'écran-titre : la nouvelle version s'applique, la sauvegarde est conservée.
- [ ] Aucune bascule de version ne survient en cours de partie.
- [ ] Mode Isolement activé (si possible) : le jeu démarre en ligne et annonce l'absence de hors-ligne.

### C. Sauvegarde

- [ ] Jouer, fermer l'app depuis le sélecteur d'apps, relancer : reprise exacte au même point.
- [ ] Jouer, passer à une autre app pendant 30 minutes, revenir : état intact.
- [ ] Jouer, redémarrer l'appareil, relancer : état intact.
- [ ] Une partie commencée dans Safari n'apparaît pas dans l'app installée (attendu) et le message prévu l'explique.
- [ ] Export : la feuille de partage s'ouvre avec un fichier `.txt` ; « Enregistrer dans Fichiers » fonctionne ; la copie dans le presse-papiers fonctionne.
- [ ] Import par collage et par sélection de fichier : la partie est restaurée ; un code invalide est refusé proprement.
- [ ] Supprimer l'icône puis réinstaller : noter si la sauvegarde a disparu.
- [ ] Deux icônes installées : noter si les sauvegardes sont distinctes.

### D. Audio

- [ ] Aucun son avant le premier toucher ; le son démarre au toucher du bouton prévu, sans retard ni craquement.
- [ ] Commutateur silencieux actif, réglage par défaut : le son est audible. Noter le résultat exact.
- [ ] Commutateur silencieux actif, réglage « Respecter le mode silencieux » : le son est coupé et le jeu le signale (test sonore, sous-titres).
- [ ] Musique d'une autre app en cours : noter si elle est interrompue ou mélangée, dans chacun des deux réglages.
- [ ] Passage en arrière-plan : le son s'arrête immédiatement. Retour : il reprend seul ou via « Toucher pour reprendre », sans décalage ni doublon.
- [ ] Verrouillage de l'écran en cours de jeu, puis déverrouillage : même vérification.
- [ ] Appel entrant (refusé, puis accepté) : le son s'arrête ; il reprend correctement ensuite.
- [ ] Siri, alarme ou minuteur, dictée : même vérification.
- [ ] Brancher puis débrancher un casque filaire en cours de jeu : pas de son déformé, pas de changement de hauteur.
- [ ] Connecter puis déconnecter un casque Bluetooth : même vérification ; noter la latence perçue.
- [ ] Centre de contrôle et centre de notifications ouverts puis fermés : pas de coupure durable.
- [ ] Séance de 30 minutes : pas de dérive, de saturation ni de craquements ; réverbération stable.
- [ ] Volume matériel : les boutons agissent sur le volume du jeu.
- [ ] Après fermeture complète et relance : le son repart après le geste de reprise.

### E. Affichage

- [ ] Portrait et paysage (deux sens) : rien de coupé par l'encoche, la Dynamic Island, les coins ou l'indicateur d'accueil.
- [ ] Rotation en cours de scène : mise en page correcte, pas d'image étirée ni floue.
- [ ] Haut de l'écran en app installée : noter tout flou ou dégradé système et sa hauteur.
- [ ] iPad : Split View, Slide Over, Stage Manager, redimensionnement de fenêtre : le jeu reste utilisable à toutes les tailles.
- [ ] Aucun rebond ni défilement de la page entière ; seuls les panneaux prévus défilent.
- [ ] Double toucher et pincement : pas de zoom involontaire sur la scène.
- [ ] Appui long sur l'image, le texte d'interface, les boutons : pas de loupe, de sélection ni de menu parasite ; le texte narratif reste sélectionnable si prévu.
- [ ] Balayage depuis les bords gauche et droit : noter tout retour arrière ou sortie involontaire.
- [ ] Apparence système claire puis sombre : rendu identique.
- [ ] Safari 27.3 ou plus, mode sombre adaptatif activé : rendu inchangé.

### F. Performances

- [ ] Animations fluides sur chaque scène ; noter les scènes qui saccadent.
- [ ] Écran ProMotion : vitesse des animations identique à celle d'un écran 60 Hz.
- [ ] Mode économie d'énergie : vitesse identique, fluidité acceptable.
- [ ] Séance de 30 minutes : noter la chauffe et la consommation de batterie (pourcentage au début et à la fin).
- [ ] Après de nombreux changements de scène et rotations : pas d'écran noir, pas de canvas vide, pas de rechargement spontané.
- [ ] Texte du canvas (s'il y en a) : bonne police dès le premier affichage.

### G. Entrées

- [ ] Chaque bouton répond au premier toucher, sans délai perceptible.
- [ ] Aucun état de survol ne reste collé après un toucher.
- [ ] Toutes les cibles se touchent sans erreur au pouce, y compris près des bords.
- [ ] Appui long de jeu : se déclenche de façon fiable et s'annule en glissant ; son alternative fonctionne.
- [ ] Toucher à plusieurs doigts ou paume posée (iPad) : pas d'action fantôme.
- [ ] Apple Pencil, souris ou trackpad sur iPad : le jeu reste jouable.

### H. Cycle de vie

- [ ] Passage rapide entre apps (dix allers-retours) : pas de blocage, son et image cohérents.
- [ ] Retour après une longue mise en arrière-plan (une nuit) : reprise à chaud ou relance à froid, dans les deux cas au bon endroit. Noter lequel.
- [ ] Pendant une phase de lecture sans toucher : l'écran ne s'éteint pas (iOS 18.4 ou plus). Noter le comportement sur une version antérieure.
- [ ] Après retour d'arrière-plan : l'écran reste de nouveau allumé pendant la lecture.
- [ ] Batterie faible ou mode économie d'énergie : l'absence de maintien d'écran ne casse rien.

### I. Accessibilité

- [ ] VoiceOver : tous les boutons sont atteignables et nommés ; chaque choix est activable par double toucher.
- [ ] VoiceOver : chaque nouveau passage du récit est lu une fois, en entier, sans répétition.
- [ ] VoiceOver : le canvas n'est pas annoncé ; le focus ne se perd pas à l'ouverture et à la fermeture des panneaux.
- [ ] Réduire les animations : plus de tremblements, flashs ni glitchs ; le jeu reste compréhensible.
- [ ] Augmenter le contraste : texte nettement plus lisible.
- [ ] Taille du texte système au maximum, puis tailles d'accessibilité : le récit grossit, rien ne se chevauche ni ne sort de l'écran.
- [ ] Réglage de taille en jeu au maximum : même vérification.
- [ ] Sous-titres sonores activés : chaque son porteur de sens a sa description, synchrone.
- [ ] Parcours complet sans le son : le jeu reste faisable.
- [ ] Contrôle de sélection ou clavier externe (iPad) : navigation possible.

### J. Cas limites

- [ ] Navigation privée de Safari : le jeu démarre ou explique pourquoi il ne peut pas sauvegarder.
- [ ] Stockage de l'appareil presque plein : pas de plantage, message clair si la sauvegarde échoue.
- [ ] Premier chargement sur réseau lent ou coupé en cours de route : pas d'installation partielle ; un nouveau lancement en ligne répare.
- [ ] Changement d'heure ou de fuseau en cours de partie : sans effet.
