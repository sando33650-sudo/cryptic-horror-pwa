// Joueur automatique pour les essais en navigateur : il lit l'écran (DOM) et touche ce qu'un joueur toucherait.
import { createRequire } from 'node:module';

export function loadPlaywright() {
  const require = createRequire('/opt/node-tools/node_modules/');
  try {
    return require('playwright');
  } catch {
    return createRequire(import.meta.url)('playwright');
  }
}

/** Réglages rapides pour dérouler une partie entière en quelques dizaines de secondes. */
export const FAST_SETTINGS = {
  v: 1, sound: false, vol: { master: 0.8, music: 0.7, ambience: 0.75, sfx: 0.8 }, captions: true, silentSwitch: false,
  textSize: 0, textSpeed: 2, pace: 1, reduceFx: true, contrast: false, confirmCard: false, warned: true,
};

/** Ce que montre l'écran, en une lecture. */
export async function readScreen(page) {
  return page.evaluate(() => {
    const vis = (id) => {
      const e = document.getElementById(id);
      return !!e && !e.hidden;
    };
    const q = (s) => [...document.querySelectorAll(s)];
    const hand = document.getElementById('hand');
    return {
      overlay: vis('overlay'),
      overlayButtons: vis('overlay') ? q('#overlay .btn').map((b) => b.textContent.trim()) : [],
      heading: vis('overlay') ? (document.querySelector('#overlay h1, #overlay h2') || {}).textContent || '' : '',
      carton: vis('carton'),
      cartonReady: vis('carton') && document.getElementById('carton-next').classList.contains('ready'),
      dialogue: vis('dialogue'),
      ready: vis('dialogue') && document.getElementById('next').classList.contains('ready'),
      line: vis('dialogue') ? document.getElementById('line').textContent : vis('carton') ? document.getElementById('carton-text').textContent : '',
      speaker: vis('dialogue') ? document.getElementById('speaker').textContent : '',
      knock: vis('choices') && !!document.querySelector('#choices .knock'),
      choices: vis('choices') ? q('#choices .choice').map((b) => ({ text: b.firstChild ? b.firstChild.textContent : b.textContent, struck: b.classList.contains('struck'), armed: b.classList.contains('armed') })) : [],
      grid: vis('choices') && document.getElementById('choices').classList.contains('grid'),
      prompt: vis('choices') ? (document.querySelector('#choices .prompt') || {}).textContent || '' : '',
      handActive: vis('hand') && !hand.classList.contains('waiting'),
      legal: vis('hand') && !hand.classList.contains('waiting') ? q('#hand .card.legal, #hand .card.pick').map((b) => b.dataset.card) : [],
      hand: vis('hand') ? q('#hand .card').map((b) => b.dataset.card) : [],
      armedCard: vis('hand') ? (document.querySelector('#hand .card.armed') || { dataset: {} }).dataset.card || null : null,
      paths: vis('hand') ? q('#hand .card .paths').length : 0,
      table: vis('table'),
      hint: document.getElementById('hint').textContent,
      chips: document.getElementById('chips').textContent,
      topbar: vis('topbar'),
    };
  });
}

/**
 * Joue jusqu'à ce que `until(screen, stats)` soit vrai, ou jusqu'à `maxSteps`.
 * `pick(screen, kind, options)` peut imposer un choix (rendre un indice) ; sinon le hasard (graine fixe) décide.
 */
export async function runBot(page, { until, maxSteps = 6000, seed = 1, pick, onScreen, title = 'auto' } = {}) {
  let s = seed >>> 0 || 1;
  const rnd = (n) => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return Math.floor((s / 4294967296) * n);
  };
  const stats = { steps: 0, lines: 0, choices: 0, cards: 0, knocks: 0, explores: 0, cartons: 0, idle: 0, seen: [] };
  let last = '';
  for (let i = 0; i < maxSteps; i++) {
    const sc = await readScreen(page);
    stats.steps++;
    if (onScreen) await onScreen(sc, stats);
    if (until && (await until(sc, stats))) return stats;
    if (sc.overlay) {
      if (title === 'stop') return stats;
      const b = sc.overlayButtons;
      const idx = b.findIndex((x) => /Reprendre la veillée|Frapper à la porte|J’ai compris|Jouer sans le son/.test(x));
      if (idx < 0) return stats;
      await page.locator('#overlay .btn').nth(idx).click();
    } else if (sc.knock) {
      await page.locator('#choices .knock').click();
      stats.knocks++;
    } else if (sc.choices.length) {
      const open = sc.choices.map((c, k) => ({ ...c, k })).filter((c) => !c.struck);
      const explore = sc.prompt.includes('Une chose');
      let k = pick ? pick(sc, explore ? 'explore' : 'choice', open) : null;
      if (k == null) k = open[rnd(open.length)].k;
      const btn = page.locator('#choices .choice').nth(k);
      await page.waitForTimeout(60); // le jeu ignore les touchers trop précoces (garde-fou contre le double toucher)
      await btn.click();
      if (explore) {
        await btn.click();
        stats.explores++;
      } else stats.choices++;
    } else if (sc.handActive && sc.legal.length) {
      let c = pick ? pick(sc, 'card', sc.legal) : null;
      // Une carte déjà désignée attend un second toucher : on confirme, comme le ferait un joueur.
      if (c == null && sc.armedCard && sc.legal.includes(sc.armedCard)) c = sc.armedCard;
      if (c == null) c = sc.legal[rnd(sc.legal.length)];
      await page.locator(`#hand .card[data-card="${c}"]`).click();
      stats.cards++;
    } else if (sc.carton) {
      if (sc.cartonReady) {
        if (sc.line !== last) stats.cartons++;
        last = sc.line;
        await page.locator('#carton-next').click({ force: true });
      } else await page.waitForTimeout(40);
    } else if (sc.dialogue) {
      if (sc.ready) {
        if (sc.line !== last) stats.lines++;
        last = sc.line;
        await page.locator('#next').click({ force: true });
      } else await page.waitForTimeout(25);
    } else {
      stats.idle++;
      await page.waitForTimeout(40);
    }
  }
  stats.exhausted = true;
  return stats;
}
