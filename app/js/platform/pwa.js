// Installation et mises à jour. Le service worker met tout le jeu en cache au premier chargement ;
// une nouvelle version attend, et ne s'applique que si le joueur le demande depuis l'écran-titre.

export const pwa = {
  standalone: false,
  ios: false,
  canPrompt: false,
  offlineReady: false,
  updateReady: false,
  reg: null,
  deferred: null,

  init() {
    const nav = navigator;
    // installée : « standalone » sur iOS, « fullscreen » sur Android (voir display_override dans le manifeste)
    const mode = (m) => typeof matchMedia === 'function' && matchMedia(`(display-mode: ${m})`).matches;
    this.standalone = mode('standalone') || mode('fullscreen') || mode('minimal-ui') || nav.standalone === true;
    this.ios = /iPad|iPhone|iPod/.test(nav.userAgent) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferred = e;
      this.canPrompt = true;
    });
    window.addEventListener('appinstalled', () => {
      this.deferred = null;
      this.canPrompt = false;
    });
    if (!('serviceWorker' in nav) || location.protocol === 'file:') return;
    nav.serviceWorker
      .register('sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        this.reg = reg;
        const watch = (w) => {
          if (!w) return;
          const check = () => {
            if (w.state === 'installed' && nav.serviceWorker.controller) this.updateReady = true;
            if (w.state === 'activated' || w.state === 'installed') this.offlineReady = true;
          };
          w.addEventListener('statechange', check);
          check();
        };
        if (reg.waiting && nav.serviceWorker.controller) this.updateReady = true;
        if (reg.active) this.offlineReady = true;
        watch(reg.installing);
        reg.addEventListener('updatefound', () => watch(reg.installing));
      })
      .catch(() => {
        /* hors HTTPS ou navigateur sans service worker : le jeu marche, sans le hors-connexion */
      });
  },

  /** Regarde s'il existe une version plus récente (au plus une fois par demi-heure ; rien n'est appliqué sans le joueur). */
  check() {
    const now = Date.now();
    if (!this.reg || now - (this.checkedAt || 0) < 30 * 60 * 1000) return;
    this.checkedAt = now;
    this.reg.update().catch(() => {});
  },

  prompt() {
    if (!this.deferred) return;
    this.deferred.prompt();
    this.deferred = null;
    this.canPrompt = false;
  },

  /** Active la version en attente, puis recharge la page (la partie, enregistrée à part, n'est pas touchée). */
  applyUpdate() {
    const w = this.reg && this.reg.waiting;
    if (!w) return;
    navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
    w.postMessage({ type: 'skip-waiting' });
  },
};
