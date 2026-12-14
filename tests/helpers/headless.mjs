// Joueur automatique : une interface sans écran, pour dérouler des veillées entières dans les tests
// et les simulations. Il enregistre ce qui a été dit et décide selon une « politique » remplaçable.

import { Rng } from '../../app/js/core/rng.js';
import { MORT, legalMoves, cloneDonne, playCard } from '../../app/js/core/rules.js';
import { quickCard } from '../../app/js/core/ai.js';
import { forcingMove } from '../../app/js/core/final.js';
import { strength } from '../../app/js/core/cards.js';

export class Stop extends Error {
  constructor() {
    super('arrêt simulé');
    this.interrupt = true;
  }
}

/**
 * @param {object} o
 * @param {number} [o.seed]      graine des décisions du joueur automatique
 * @param {object} [o.policy]    surcharge : { choice, card, swap, explore, target }
 * @param {number} [o.stopAfter] interrompt la partie après N décisions (simule la fermeture de l'app)
 * @param {number} [o.startAt]   nombre de décisions déjà prises avant la reprise
 */
export function headlessUi({ seed = 1, policy = {}, stopAfter = Infinity, startAt = 0 } = {}) {
  // Le hasard du joueur automatique ne dépend que de (graine, numéro de la décision) : une partie
  // interrompue puis reprise à la décision N prend donc exactement les mêmes décisions ensuite.
  const rng = new Rng(seed);
  const log = { passages: [], choices: [], inputs: startAt, barks: 0, events: [], syncs: 0, cards: [] };
  const tick = () => {
    if (log.inputs >= stopAfter) throw new Stop();
    rng.state = (Math.imul(seed, 2654435761) ^ Math.imul(log.inputs + 1, 40503)) >>> 0;
    rng.next();
    log.inputs++;
  };
  const ui = {
    log,
    async passage(lines, ctx) {
      log.passages.push(ctx.key);
      for (const l of lines) {
        if (!Array.isArray(l) || typeof l[0] !== 'string' || typeof l[1] !== 'string') throw new Error('ligne mal formée dans ' + ctx.key);
      }
    },
    bark() {
      log.barks++;
    },
    fx(cue) {
      log.events.push(cue);
    },
    async knock() {
      tick();
      return true;
    },
    async choice(c) {
      tick();
      const open = c.options.filter((o) => !o.struck);
      if (!open.length) throw new Error('aucune option possible');
      let id = policy.choice ? policy.choice(c, rng) : null;
      if (id == null || !open.some((o) => o.id === id)) id = open[rng.int(open.length)].id;
      log.choices.push(id);
      return id;
    },
    async explore(e) {
      tick();
      let id = policy.explore ? policy.explore(e, rng) : null;
      if (id == null || !e.pool.some((h) => h.id === id)) id = e.pool[rng.int(e.pool.length)].id;
      log.choices.push('h:' + id);
      return id;
    },
    async pickCard(p) {
      tick();
      let card = policy.card ? policy.card(p, rng, ui) : null;
      if (card == null || !p.legal.includes(card)) card = p.legal[rng.int(p.legal.length)];
      log.cards.push(card);
      return card;
    },
    async pickSwap(p) {
      tick();
      const src = p.step === 'give' ? p.d.hands[0] : p.d.hands[MORT];
      let card = policy.swap ? policy.swap(p, rng) : null;
      if (card == null || !src.includes(card)) card = src[rng.int(src.length)];
      return card;
    },
    async table(ev, table) {
      log.events.push(ev.type);
      ui.lastTable = table;
    },
    async candles() {},
    async sync(view) {
      log.syncs++;
      ui.lastView = view;
    },
  };
  return ui;
}

// ───────────── politiques de jeu (pour les simulations) ─────────────

/** Joue les donnes ordinaires selon un mode ('seek' | 'avoid' | 'random') et vise une issue à minuit. */
export function strategy({ mode = 'random', target = null, relight = null, swap = null, hotspots = null, questions = null } = {}) {
  let hs = hotspots ? hotspots.slice() : null;
  return {
    card(p, rng) {
      const d = p.d;
      if (p.kind === 'final' && target != null) {
        const t = target === 'finalist' ? d.living.find((x) => x !== 0) ?? MORT : target;
        const c = forcingMove(d, 0, t);
        if (c != null) return c;
      }
      if (mode === 'random') return null;
      return quickCard(d, 0, mode);
    },
    swap(p, rng) {
      const d = p.d;
      const asc = (a, b) => strength(a, d.trump) - strength(b, d.trump) || a - b;
      if (mode === 'random') return null;
      if (p.step === 'give') {
        const h = d.hands[0].slice().sort(asc);
        return mode === 'seek' ? h[0] : h[h.length - 1];
      }
      const m = d.hands[MORT].slice().sort(asc);
      return mode === 'seek' ? m[m.length - 1] : m[0];
    },
    choice(c, rng) {
      if (c.kind === 'relight' && relight != null) return String(relight);
      if (c.kind === 'name' && c.options.some((o) => o.id === 'self')) return 'self';
      if (swap && c.options.some((o) => o.id === swap)) return swap;
      if (c.kind === 'question' && questions) {
        const q = c.options.find((o) => questions.includes(o.id));
        if (q) return q.id;
      }
      return null;
    },
    explore(e, rng) {
      if (!hs) return null;
      const next = hs.find((h) => e.pool.some((x) => x.id === h));
      if (next) hs = hs.filter((h) => h !== next);
      return next ?? null;
    },
  };
}

export { cloneDonne, playCard, legalMoves };
