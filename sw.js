// Service worker de La Dernière Levée : met tout le jeu en cache au premier chargement, puis sert le cache
// d'abord. Le jeu fonctionne ensuite sans réseau. Aucune requête ne sort vers un autre site.
//
// Mise à jour : une nouvelle version s'installe à côté de l'ancienne et ATTEND. Elle ne prend la main que
// lorsque le joueur le demande depuis l'écran-titre (ou quand le jeu a été entièrement fermé) : jamais en
// pleine veillée. La partie est enregistrée ailleurs (localStorage / IndexedDB) et n'est pas concernée.

/* PRECACHE:BEGIN (bloc écrit par tools/build-precache.mjs — ne pas modifier à la main) */
const VERSION = '1.1.0-f69c241162';
const FILES = [
  './',
  'assets/fonts/IMFellEnglish-400.woff2',
  'assets/fonts/IMFellEnglish-400i.woff2',
  'assets/fonts/OFL-imfellenglish.txt',
  'assets/fonts/OFL-spectral.txt',
  'assets/fonts/Spectral-400.woff2',
  'assets/fonts/Spectral-400i.woff2',
  'assets/fonts/Spectral-600.woff2',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'css/main.css',
  'index.html',
  'js/audio/engine.js',
  'js/core/ai.js',
  'js/core/cards.js',
  'js/core/director.js',
  'js/core/final.js',
  'js/core/night.js',
  'js/core/rng.js',
  'js/core/rules.js',
  'js/i18n.js',
  'js/locales/fr/dits.js',
  'js/locales/fr/endings.js',
  'js/locales/fr/index.js',
  'js/locales/fr/story.js',
  'js/locales/fr/ui.js',
  'js/locales/fr/world.js',
  'js/main.js',
  'js/platform/device.js',
  'js/platform/pwa.js',
  'js/platform/storage.js',
  'js/ui/art/figures.js',
  'js/ui/art/kit.js',
  'js/ui/art/layout.js',
  'js/ui/art/outside.js',
  'js/ui/art/room.js',
  'js/ui/art/textures.js',
  'js/ui/cards.js',
  'js/ui/game-ui.js',
  'js/ui/screens.js',
  'js/ui/stage.js',
  'manifest.webmanifest',
];
/* PRECACHE:END */

const PREFIX = 'ldl-';
const CACHE = PREFIX + VERSION;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      try {
        return await fetch(req);
      } catch (e) {
        if (req.mode === 'navigate') {
          const page = await cache.match('index.html');
          if (page) return page;
        }
        throw e;
      }
    })(),
  );
});
