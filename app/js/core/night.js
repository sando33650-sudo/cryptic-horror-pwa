// ⚠️ SPOILERS — la logique de la veillée : état, intentions des personnages, battements du récit.
//
// Sièges : 0 le joueur, 1 Fañch, 2 Marjan, 3 Naïg, 4 le Mort.
// Module pur : il n'emploie que l'interface abstraite fournie par le metteur en scène (director.js).

import { suitOf, strength, parseCard, fullDeck } from './cards.js';
import {
  MORT,
  dealDonne,
  buildDonne,
  currentSeat,
  isDone,
  legalMoves,
  mortCard,
  playCard,
  derTaker,
  swapWithMort,
  winningPlay,
} from './rules.js';
import { utilityFrom, chooseCard, chooseSwap } from './ai.js';
import { dealFinal, dealMemory, forcingMove, forcingMoves, openMove } from './final.js';

export const NOTCHES = 12;
export const HAND = 6;
export const DEALERS = [null, 1, 2, 3, 0, 1, 2, 3, 0];
export const COSTS = [0, 1, 1, 1, 1, 1, 1, 2, 3];
export const LAST_DONNE = 8;
export const actOf = (n) => (n <= 3 ? 1 : n <= 6 ? 2 : 3);
const WHO = { 1: 'f', 2: 'm', 3: 'n' };

export function newState(seed) {
  return {
    v: 1,
    seed,
    act: 0,
    donne: 0,
    interlude: 0,
    candles: { 1: NOTCHES, 2: NOTCHES, 3: NOTCHES },
    mortCandle: NOTCHES,
    vShown: NOTCHES,
    lastDer: { 1: 0, 2: 0, 3: 0 },
    ders: [],
    flags: {},
    asked: [],
    gTold: { 1: 0, 2: 0, 3: 0 },
    seen: [],
    vDits: 0,
    log: [],
    scene: { labels: {}, music: null, cam: 'black' },
    pending: null,
    finalist: null,
    outcome: null,
  };
}

export function candleView(s) {
  return { 0: s.flags.named ? NOTCHES : s.vShown, 1: s.candles[1], 2: s.candles[2], 3: s.candles[3], 4: s.mortCandle };
}

// ───────────────────────────── Questions (les dits) ─────────────────────────────

/** Questions que le joueur peut poser à chacun, dans l'ordre où elles se présentent. */
export const QUESTIONS = {
  1: [
    { id: 'f.door', act: 1 },
    { id: 'f.age', act: 1 },
    { id: 'f.fear', act: 1 },
    { id: 'f.sir', act: 2 },
    { id: 'f.brother', act: 2, need: (s) => s.flags.knowsAine },
    { id: 'f.swap', act: 3 },
    { id: 'f.threat', act: 3 },
    { id: 'f.want', act: 3 },
    { id: 'f.after', act: 3 },
  ],
  2: [
    { id: 'm.man', act: 1 },
    { id: 'm.four', act: 1 },
    { id: 'm.veilleur', act: 1, need: (s, notes) => notes.lid },
    { id: 'm.katell', act: 2 },
    { id: 'm.pray', act: 2 },
    { id: 'm.saw', act: 3 },
    { id: 'm.why', act: 3 },
    { id: 'm.after', act: 3 },
  ],
  3: [
    { id: 'n.mourning', act: 1 },
    { id: 'n.look', act: 1 },
    { id: 'n.song', act: 1, need: (s) => s.donne >= 2 },
    { id: 'n.der', act: 2 },
    { id: 'n.child', act: 2 },
    { id: 'n.why', act: 3 },
    { id: 'n.child2', act: 3 },
    { id: 'n.knew', act: 3 },
    { id: 'n.after', act: 3 },
  ],
};
export const QUESTION_TOTAL = Object.values(QUESTIONS).reduce((a, l) => a + l.length, 0) + 9;

/** Les questions offertes à cet instant (trois au plus) : celles de l'acte d'abord, puis les plus anciennes. */
export function availableQuestions(s, seat, notes = {}) {
  const act = s.act;
  // Après le nom, on ne repropose pas les questions d'avant : c'est un étranger qui les posait.
  const open = QUESTIONS[seat].filter(
    (q) => (act >= 3 ? q.act === 3 : q.act <= act) && !s.asked.includes(q.id) && (!q.need || q.need(s, notes)),
  );
  open.sort((a, b) => b.act - a.act);
  return open.slice(0, 3).map((q) => q.id);
}

const QUESTION_EFFECTS = {
  'f.swap': (s) => {
    s.flags.fanchAtoned = true;
    s.flags.knowsSwap = true;
  },
  'm.saw': (s) => {
    s.flags.marjanConfessed = true;
  },
  'n.child': (s) => {
    s.flags.clueYannig = true;
  },
  'n.mourning': (s) => {
    s.flags.knowsAine = true;
  },
  'f.brother': (s) => {
    s.flags.knowsAine = true;
  },
};

// ───────────────────────────── Intentions des personnages ─────────────────────────────

/**
 * Ce que chacun veut de la der, selon l'heure. Les nombres sont des préférences, pas des probabilités.
 * Marjan joue sûr, Naïg joue juste, Fañch joue trop vite (peu de réflexion, beaucoup d'à-peu-près).
 * Quand le Mort lève la der, quelqu'un doit dire une chose vraie sur lui : aucun des trois n'y tient.
 */
export function persona(s, seat) {
  const act = s.act;
  if (s.donne === 1 && act === 1) {
    // La première donne : on veut entendre l'étranger. Tous lui poussent la der.
    const want = { 1: { 0: 6, 1: -10, 2: -3, 3: -3, 4: -2 }, 2: { 0: 6, 1: -5, 2: -8, 3: -5, 4: -2 }, 3: { 0: 7, 1: -2, 2: -2, 3: -6, 4: -3 } }[seat];
    const think = { 1: { samples: 14, noise: 0.6 }, 2: { samples: 40, noise: 0 }, 3: { samples: 24, noise: 0.1 } }[seat];
    return { ...think, intent: seat === 1 ? 'push' : 'avoid', utility: utilityFrom(want), modes: {} };
  }
  if (seat === 1) {
    const base = { samples: 10, noise: 1.2 };
    if (act === 3 && s.flags.fanchAtoned) {
      return { ...base, noise: 0.3, intent: 'seek', utility: utilityFrom({ 1: 8, 2: -4, 3: -4 }), modes: { 1: 'seek', 2: 'seek', 3: 'seek' } };
    }
    return {
      ...base,
      intent: 'push',
      utility: utilityFrom({ 0: 4, 1: -10, 2: -2, 3: -2, 4: -1 }),
      modes: act >= 3 ? { 2: 'seek', 3: 'seek' } : act === 2 ? { 3: 'seek' } : {},
    };
  }
  if (seat === 2) {
    const base = { samples: 40, noise: 0 };
    if (act === 3) {
      return { ...base, intent: 'seek', utility: utilityFrom({ 2: 9, 3: -8, 1: -6, 4: 1, 0: -1 }), modes: { 2: 'seek', 3: 'seek' } };
    }
    if (act === 2) {
      return { ...base, intent: 'block', utility: utilityFrom({ 3: -8, 2: -3, 1: -5, 4: 2 }), modes: { 3: 'seek' } };
    }
    return { ...base, intent: 'avoid', utility: utilityFrom({ 0: -2, 1: -5, 2: -8, 3: -5, 4: 1 }), modes: {} };
  }
  // Naïg
  const base = { samples: 24, noise: 0.1 };
  if (act === 3) {
    return { ...base, intent: 'seek', utility: utilityFrom({ 3: 10, 2: -6, 1: -3, 0: -2 }), modes: { 2: 'seek', 3: 'seek' } };
  }
  if (act === 2) {
    return { ...base, intent: 'seek', utility: utilityFrom({ 3: 8, 0: 1, 4: -1, 1: -2, 2: -4 }), modes: { 3: 'seek' } };
  }
  return { ...base, intent: 'avoid', utility: utilityFrom({ 0: 3, 1: -1, 2: -1, 3: -6, 4: -1 }), modes: {} };
}

/** Ce que veut le vivant désigné, à minuit, cartes sur table. */
export function finalUtility(s, seat) {
  if (seat === 1) return s.flags.fanchAtoned ? utilityFrom({ 1: 10, 0: -2, 4: -6 }) : utilityFrom({ 1: -10, 0: 6, 4: -4 });
  if (seat === 2) return utilityFrom({ 2: 10, 4: 1, 0: -6 });
  return utilityFrom({ 3: 10, 4: -2, 0: -6 });
}

// ───────────────────────────── La salle ─────────────────────────────

/** Ce qu'on peut regarder pendant l'intermède k (1 à 8). */
export function hotspotPool(s, k) {
  const seen = new Set(s.seen);
  const out = [];
  const add = (id) => {
    if (!seen.has(id)) out.push(id);
  };
  if (!s.flags.named) {
    ['clock', 'hearth', 'mort', 'window', 'dog', 'bowl', 'litclos', 'mirror', 'door'].forEach(add);
    if (k >= 3) add('cradle');
    if (k >= 2) add('box');
    if (s.flags.relitSeen) add('candle');
    if (k >= 4) {
      for (const [a, b] of [['clock', 'clock2'], ['mort', 'mort2'], ['window', 'window2'], ['mirror', 'mirror2']]) {
        if (seen.has(a)) add(b);
      }
    }
  } else {
    ['talkM', 'talkN', 'talkF', 'mort3', 'cradle3', 'dog3'].forEach(add);
    if (!s.flags.stubs) add('box');
    if (k === 8) out.push('swap');
  }
  out.push('stay');
  return out;
}

const HOTSPOTS = {
  clock: (g) => g.say('h.clock'),
  clock2: (g) => g.say('h.clock2'),
  hearth: async (g) => {
    await g.say('h.hearth');
    g.s.flags.knowsAine = true;
  },
  mort: (g) => g.say('h.mort'),
  mort2: async (g) => {
    await g.say('h.mort2.ask');
    const c = await g.choice([opt(g, 'lift', 'c.lift'), opt(g, 'leave', 'c.leave')]);
    if (c === 'lift') g.s.flags.sawFace = true;
    await g.say('h.mort2.' + c);
  },
  mort3: (g) => g.say('h.mort3'),
  window: (g) => g.say('h.window'),
  window2: (g) => g.say('h.window2'),
  dog: async (g) => {
    await g.say('h.dog');
    g.s.flags.dog = true;
  },
  dog3: async (g) => {
    await g.say('h.dog3');
    g.s.flags.dog = true;
  },
  bowl: (g) => g.say('h.bowl'),
  litclos: async (g) => {
    await g.say('h.litclos');
    g.s.flags.clueRiou = true;
  },
  mirror: (g) => g.say('h.mirror'),
  mirror2: async (g) => {
    await g.say('h.mirror2.ask');
    const c = await g.choice([opt(g, 'lift', 'c.lift'), opt(g, 'leave', 'c.leave')]);
    if (c === 'lift') g.s.flags.liftedVeil = true;
    await g.say('h.mirror2.' + c);
  },
  cradle: async (g) => {
    await g.say('h.cradle');
    g.s.flags.clueYannig = true;
  },
  cradle3: async (g) => {
    await g.say('h.cradle3');
    g.s.flags.heldSon = true;
  },
  box: async (g) => {
    await g.sayT('h.box');
    g.s.flags.stubs = true;
  },
  door: (g) => g.say('h.door'),
  candle: (g) => g.say('h.candle'),
  talkM: (g) => g.say('h.talkM'),
  talkN: (g) => g.say('h.talkN'),
  talkF: async (g) => {
    if (g.s.flags.fanchAtoned) return g.say('h.talkF.atoned');
    await g.say('h.talkF.open');
    const c = await g.choice([opt(g, 'say', 'c.talkF.say'), opt(g, 'silent', 'c.talkF.silent')]);
    if (c === 'say') {
      g.s.flags.fanchAtoned = true;
      g.s.flags.fanchFree = true; // il l'a dit sans y être tenu par le jeu
      g.s.flags.knowsSwap = true;
    }
    await g.say('h.talkF.' + c);
  },
  swap: async (g) => {
    await g.say('h.swap.ask');
    const so = g.text.swapOptions;
    const c = await g.choice(['1-2', '1-3', '2-3', 'none'].map((id) => ({ id, text: so[id] })));
    if (c === 'none') {
      await g.say('h.swap.leave');
      return;
    }
    const [a, b] = c.split('-').map(Number);
    const s = g.s;
    [s.candles[a], s.candles[b]] = [s.candles[b], s.candles[a]];
    s.flags.swapped = [a, b];
    await g.candles({ kind: 'swap', a, b });
    await g.say('h.swap.done');
  },
  stay: (g) => g.sayT('h.stay'),
};

function opt(g, id, key) {
  return { id, text: g.text.ui[key] };
}

// ───────────────────────────── La donne ─────────────────────────────

/** La donne pour rire : préparée à la main, elle mène toujours la der au joueur. */
export function tutorialDonne() {
  const hands = {
    0: ['10-epis', 'R-cloches', 'A-chandelles'],
    1: ['V-epis', '9-clefs', '8-epis'],
    2: ['7-epis', '10-clefs', '9-chandelles'],
    3: ['9-epis', '8-clefs', '7-chandelles'],
    4: ['D-epis', 'A-clefs', '7-clefs'],
  };
  const deck = [];
  for (let n = 0; n < 3; n++) for (const seat of [0, 1, 2, 3, 4]) deck.push(parseCard(hands[seat][n]));
  deck.push(parseCard('7-cloches'));
  const used = new Set(deck);
  for (const c of fullDeck()) if (!used.has(c)) deck.push(c);
  return buildDonne({ deck, living: [0, 1, 2, 3], handSize: 3, dealer: 2 });
}

const lowest = (cards, trump) => cards.slice().sort((a, b) => strength(a, trump) - strength(b, trump) || a - b)[0];

/** Les joueurs de la donne pour rire : Naïg entame de son épi, chacun donne ensuite sa plus petite carte permise. */
export function tutorialAi(seat, d) {
  const legal = legalMoves(d.hands[seat], d.trick);
  const lead = parseCard('9-epis');
  if (!d.trick.length && legal.includes(lead)) return lead;
  return lowest(legal, d.trump);
}

/** À minuit : pour chaque carte jouable, les issues que le Veilleur peut encore imposer après l'avoir jouée. */
export function finalPaths(d, finalist) {
  const out = {};
  for (const c of legalMoves(d.hands[0], d.trick)) out[c] = [];
  for (const target of finalist == null ? [0, MORT] : [0, finalist, MORT]) {
    for (const c of forcingMoves(d, 0, target)) out[c].push(target);
  }
  return out;
}

async function pickCard(g, d, extra = {}) {
  const legal = legalMoves(d.hands[0], d.trick);
  const card = await g.input(() => g.ui.pickCard({ legal, d, kind: g.table.kind, ...extra, ...g.ctx() }));
  if (!legal.includes(card)) throw new Error('carte refusée');
  return card;
}

/** Joue une donne entière. `hooks` permet au récit de s'intercaler (tutoriel, souvenir, minuit). */
async function playDonne(g, d, { ai, hooks = {}, info = {} }) {
  g.table = { d, ...info };
  await g.tableEvent({ type: 'deal' });
  if (hooks.afterDeal) await hooks.afterDeal(d);
  while (!isDone(d)) {
    const seat = currentSeat(d);
    const trickNo = d.history.length + 1;
    if (hooks.beforePlay) await hooks.beforePlay(seat, trickNo, d);
    let card;
    if (seat === MORT) card = mortCard(d);
    else if (seat === 0) card = await pickCard(g, d, { trickNo, ...(hooks.cardInfo ? hooks.cardInfo(d) : {}) });
    else card = ai(seat, d);
    const led = d.trick.length ? suitOf(d.trick[0].card) : null;
    const res = playCard(d, seat, card);
    await g.tableEvent({ type: 'play', seat, card, trickNo, cut: led != null && suitOf(card) !== led && suitOf(card) === d.trump });
    if (hooks.afterPlay) await hooks.afterPlay(seat, card, trickNo, d);
    if (res.trickDone) {
      await g.tableEvent({ type: 'trick', winner: res.winner, trickNo, last: res.donneDone });
      if (hooks.afterTrick) await hooks.afterTrick(res.winner, trickNo, res.donneDone, d);
    }
  }
  await g.tableEvent({ type: 'end', taker: derTaker(d) });
  return derTaker(d);
}

function shortest(s) {
  const lost = [1, 2, 3].filter((x) => s.candles[x] < NOTCHES);
  if (!lost.length) return null;
  const min = Math.min(...lost.map((x) => s.candles[x]));
  const tied = lost.filter((x) => s.candles[x] === min);
  tied.sort((a, b) => s.lastDer[b] - s.lastDer[a] || b - a);
  return tied[0];
}
export { shortest };

/** Le geste du couteau : décrit en entier la première fois, d'un mot ensuite. */
function notchKey(s, cost) {
  if (cost !== 1) return 'dit.notch.' + cost;
  if (s.flags.notchSeen) return 'dit.notch.1.again';
  s.flags.notchSeen = true;
  return 'dit.notch.1';
}

function afterDonne(n) {
  if (n === 3) return 'act1.end';
  if (n === 6) return 'name';
  return 'interlude';
}

function afterInterlude(k) {
  // intermèdes : 1 (après la donne 1), 2, 3 (après dix heures), 4, 5, 6 (après les règles d'onze heures), 7, 8 (avant minuit)
  if (k === 8) return 'mid.measure';
  return 'donne.open';
}

// ───────────────────────────── Les battements ─────────────────────────────

export const BEATS = {
  // ── Prologue ──
  'pro.road': async (g) => {
    await g.say('pro.road');
    await g.input(() => g.ui.knock(1));
    return 'pro.k2';
  },
  'pro.k2': async (g) => {
    await g.say('pro.knock1');
    await g.input(() => g.ui.knock(2));
    return 'pro.k3';
  },
  'pro.k3': async (g) => {
    await g.say('pro.knock2');
    await g.input(() => g.ui.knock(3));
    return 'pro.enter';
  },
  'pro.enter': async (g) => {
    await g.say('pro.knock3');
    await g.say('pro.enter');
    const c = await g.choice([opt(g, 'know', 'c.pro.know'), opt(g, 'refuse', 'c.pro.refuse'), opt(g, 'silent', 'c.pro.silent')]);
    g.s.flags.reply = c;
    await g.say('pro.reply.' + c);
    await g.say('pro.box');
    return 'tut.play';
  },

  // ── La donne pour rire ──
  'tut.play': async (g) => {
    await g.say('tut.deal');
    const d = tutorialDonne();
    const said = {};
    const once = async (k) => {
      if (said[k]) return;
      said[k] = true;
      await g.say(k);
    };
    await playDonne(g, d, {
      ai: tutorialAi,
      info: { kind: 'tutorial', n: 0, cost: 0 },
      hooks: {
        beforePlay: async (seat, t, dd) => {
          if (t === 1 && seat === 3) await once('tut.t1');
          if (t === 1 && seat === MORT) await once('tut.t1.mort');
          if (t === 2 && seat === 0) await once('tut.t2');
          if (t === 3 && dd.trick.length === 0) await once('tut.t3');
        },
      },
    });
    await g.say('tut.der');
    return 'tut.dit';
  },
  'tut.dit': async (g) => {
    const c = await g.choice([opt(g, 'count', 'c.tut.count'), opt(g, 'skip', 'c.tut.skip')]);
    if (c === 'count') g.s.flags.askedCount = true;
    await g.say(c === 'count' ? 'tut.count' : 'tut.count.skip');
    await g.say('tut.v1.ask');
    const vo = g.text.veilleurOptions.v1;
    const a = await g.truthfulChoice(
      [
        { id: 'road', text: vo.road },
        { id: 'far', text: vo.far },
        { id: 'town', text: vo.town, lie: true },
        { id: 'forgot', text: vo.forgot },
      ],
      { kind: 'dit' },
      () => g.say('dit.v.struck'),
    );
    g.s.log.push('tut.v1.' + a);
    await g.say('tut.v1.' + a);
    await g.say('tut.end');
    g.s.donne = 1;
    return 'donne.open';
  },

  // ── Une donne ──
  'donne.open': async (g) => {
    const s = g.s;
    const n = s.donne;
    s.act = actOf(n);
    if (!g.named && s.vShown < NOTCHES) {
      // La chandelle du Veilleur s'est refaite sans que personne y touche.
      s.vShown = NOTCHES;
      await g.candles({ kind: 'regrow', who: 0 });
      if (!s.flags.relitSeen) {
        s.flags.relitSeen = true;
        await g.say('dit.v.relit');
      }
    }
    if (n === 6) s.flags.knowsAine = true;
    const open = n === 5 && !s.flags.askedCount ? 'd5.open.first' : `d${n}.open`;
    if (g.has(open)) await g.say(open);
    return 'donne.play';
  },
  'donne.play': async (g) => {
    const s = g.s;
    const n = s.donne;
    const dealer = DEALERS[n];
    const d = dealDonne({ rng: g.rng, living: [0, 1, 2, 3], handSize: HAND, dealer });
    const told = {};
    const taker = await playDonne(g, d, {
      ai: (seat, dd) => chooseCard(dd, seat, persona(s, seat), g.rng),
      info: { kind: 'donne', n, cost: COSTS[n], dealer },
      hooks: {
        afterDeal: async (dd) => {
          // La part du Mort.
          let give, take;
          if (dealer === 0) {
            give = await g.input(() => g.ui.pickSwap({ step: 'give', d: dd, ...g.ctx() }));
            if (!dd.hands[0].includes(give)) throw new Error('part du Mort : carte refusée');
            take = await g.input(() => g.ui.pickSwap({ step: 'take', give, d: dd, ...g.ctx() }));
            if (!dd.hands[MORT].includes(take)) throw new Error('part du Mort : carte refusée');
          } else {
            ({ give, take } = chooseSwap(dd, persona(s, dealer), g.rng));
          }
          const feeds = strength(give, dd.trump) > strength(take, dd.trump);
          swapWithMort(dd, give, take);
          await g.tableEvent({ type: 'swap', dealer, give, take });
          if (dealer !== 0) {
            const key = feeds ? 'swap.feed' : 'swap.rob';
            if (!s.flags['b.' + key]) {
              s.flags['b.' + key] = true;
              g.bark(key);
              if (!feeds && dealer === 3) g.bark('swap.rob.naig');
            }
          }
          if (n === 7 && !s.flags['b.scramble']) {
            s.flags['b.scramble'] = true;
            g.bark('act3.scramble');
          }
        },
        beforePlay: async (seat, t, dd) => {
          // Les tics : qui sait les lire sait ce que chacun cherche.
          if (t === 4 && dd.trick.length === 0 && !told.tell) {
            told.tell = true;
            const tells = [];
            if (persona(s, 3).intent === 'seek') tells.push('tell.hum');
            if (persona(s, 2).intent !== 'avoid') tells.push('tell.lips');
            if (persona(s, 1).intent === 'push') tells.push('tell.drum');
            if (tells.length && g.crng.next() < 0.7) {
              const k = tells[g.crng.int(tells.length)];
              g.bark(k);
              if (!g.replaying && g.ui.fx) g.ui.fx('tell:' + k.slice(5));
            }
          }
          if (seat === MORT && dd.trick.length === 0 && !s.flags['b.mort.lead']) {
            s.flags['b.mort.lead'] = true;
            g.bark('mort.lead');
          }
        },
        afterTrick: async (winner, t, last) => {
          if (last) return;
          if (winner === MORT && g.crng.next() < 0.3) g.bark(s.act === 1 && g.crng.next() < 0.25 ? 'breton.pray' : 'mort.trick');
        },
      },
    });
    s.pending = { taker, n };
    s.ders.push(taker);
    return 'donne.der';
  },
  'donne.der': async (g) => {
    const s = g.s;
    const { taker, n } = s.pending;
    const cost = COSTS[n];
    if (taker === MORT) {
      s.mortCandle = Math.max(2, s.mortCandle - 1);
      // Avant le nom : une chose par heure et par personne. Après : la dernière, celle qu'on taisait à l'étranger.
      const tellers = [1, 2, 3].filter((x) => (g.named ? s.gTold[x] < 3 : s.gTold[x] < Math.min(2, s.act)));
      if (!tellers.length) {
        await g.say('dit.g.empty');
        await g.candles({ kind: 'notch', who: MORT, cost: 1 });
      } else {
        await g.say(g.named ? 'dit.g.ask.tu' : s.flags.gAsked ? 'dit.g.ask.again' : 'dit.g.ask');
        s.flags.gAsked = true;
        await g.candles({ kind: 'notch', who: MORT, cost: 1 });
        const lab = s.scene.labels;
        const who = await g.choice(
          tellers.map((x) => ({ id: String(x), text: g.text.ui[`who.${WHO[x]}.${lab[WHO[x]] || 'name'}`] })),
          { kind: 'who', prompt: g.text.ui['dit.who'] },
        );
        const seat = Number(who);
        const key = `dit.g.${seat}.${g.named ? 'c' : 'ab'[s.gTold[seat]]}`;
        s.gTold[seat] = g.named ? 3 : s.gTold[seat] + 1;
        s.log.push(key);
        if (key === 'dit.g.2.b') s.flags.knowsShortest = true;
        await g.say(key);
      }
    } else if (taker === 0) {
      if (!g.named) {
        if (s.act === 1 && !s.flags['b.fanch.push']) {
          s.flags['b.fanch.push'] = true;
          await g.sayBark('fanch.push');
          await g.sayBark('fanch.push.after');
        }
        await g.say('dit.v.owes');
        s.vShown = Math.max(1, s.vShown - cost);
        await g.say(notchKey(s, cost));
        await g.candles({ kind: 'notch', who: 0, cost });
        if (s.vDits < 4) {
          const k = 'v' + (2 + s.vDits);
          s.vDits++;
          await g.say(`dit.${k}.ask`);
          const vo = g.text.veilleurOptions[k];
          const ids = Object.keys(vo);
          // La première réponse écrite est celle qui ne peut pas être dite ; on ne la présente pas toujours en tête.
          const options = ids.map((id, i) => ({ id, text: vo[id], lie: i === 0 }));
          options.splice(s.vDits % ids.length, 0, options.shift());
          const a = await g.truthfulChoice(options, { kind: 'dit' }, () => g.say('dit.v.struck'));
          s.log.push(`dit.${k}.${a}`);
          if (k === 'v3' && a === 'wife') s.flags.saidWife = true;
          await g.say(`dit.${k}.${a}`);
        } else {
          await g.say('dit.v.spent');
        }
      } else {
        await g.say('dit.relight.ask');
        const u = g.text.ui;
        const c = await g.choice(
          [
            { id: '1', text: u['dit.relight.1'] },
            { id: '2', text: u['dit.relight.2'] },
            { id: '3', text: u['dit.relight.3'] },
            { id: 'none', text: u['dit.relight.none'] },
          ],
          { kind: 'relight' },
        );
        if (c === 'none') {
          await g.say('dit.relight.none');
        } else {
          const x = Number(c);
          s.candles[x] = Math.min(NOTCHES, s.candles[x] + cost);
          s.flags.relit = (s.flags.relit || 0) + 1;
          await g.candles({ kind: 'relight', who: x, cost });
          await g.say(x === 1 && !s.flags.fanchAtoned ? 'dit.relight.1.afraid' : 'dit.relight.' + x);
        }
      }
    } else {
      if (taker === 3 && s.act === 2 && !s.flags['b.naig.seek']) {
        s.flags['b.naig.seek'] = true;
        await g.sayBark('naig.seek.first');
        await g.sayBark('naig.seek.reply');
      } else if (taker === 2 && s.act === 2 && !s.flags['b.marjan.block']) {
        s.flags['b.marjan.block'] = true;
        await g.sayBark('marjan.block');
        await g.sayBark('marjan.block.reply');
      }
      s.candles[taker] = Math.max(1, s.candles[taker] - cost);
      s.lastDer[taker] = n;
      await g.sayT('dit.owes.' + taker);
      await g.say(notchKey(s, cost));
      await g.candles({ kind: 'notch', who: taker, cost });
      // Autant de dits que de crans : après onze heures, la der coûte double, puis triple.
      for (let k = 0; k < cost; k++) {
        const qs = availableQuestions(s, taker, g.beatNotes);
        if (!qs.length) {
          await g.say('dit.none');
          break;
        }
        if (k > 0) await g.say('dit.more.' + (cost - k));
        const q = await g.choice(
          qs.map((id) => ({ id, text: g.text.questions[id] })),
          { kind: 'question', prompt: g.text.ui[g.named ? 'dit.choose.tu' : 'dit.choose'] },
        );
        s.asked.push(q);
        let key = 'dit.' + q;
        if (q === 'f.want') key += s.flags.fanchAtoned ? '.atoned' : '.afraid';
        s.log.push(key);
        if (QUESTION_EFFECTS[q]) QUESTION_EFFECTS[q](s);
        await g.say(key);
      }
    }
    s.pending = null;
    return afterDonne(n);
  },

  // ── Entre deux donnes : une chose, une seule ──
  interlude: async (g) => {
    const s = g.s;
    const k = (s.interlude = s.interlude + 1);
    const pool = hotspotPool(s, k);
    await g.say(k === 8 ? 'int.prompt.last' : k === 1 ? 'int.prompt' : k === 6 ? 'int.prompt.tu' : 'int.prompt.again');
    const id = await g.input(() =>
      g.ui.explore({ pool: pool.map((h) => ({ id: h, text: g.text.hotspots[h] })), ...g.ctx() }),
    );
    if (!pool.includes(id)) throw new Error('lieu refusé');
    if (id !== 'stay' && id !== 'swap') s.seen.push(id);
    if (id !== 'stay') s.log.push('h.' + id);
    await HOTSPOTS[id](g);
    if (k < 8) s.donne += 1;
    return afterInterlude(k);
  },

  // ── Dix heures ──
  'act1.end': async (g) => {
    await g.say('act1.end');
    return 'interlude';
  },

  // ── Onze heures : le nom ──
  name: async (g) => {
    const s = g.s;
    await g.say('name.bell');
    const canSelf = !!s.flags.clueYannig && (!!s.flags.clueRiou || !!g.beatNotes.lid);
    let asked = false;
    let struck = false;
    let c;
    for (;;) {
      const opts = [];
      if (!asked) opts.push(opt(g, 'why', 'c.name.why'));
      if (canSelf) opts.push(opt(g, 'self', 'c.name.self'));
      opts.push({ ...opt(g, 'unknown', 'c.name.unknown'), struck });
      c = await g.choice(opts, { kind: 'name' });
      if (c === 'why') {
        asked = true;
        await g.say('name.why');
      } else if (c === 'unknown' && canSelf) {
        // Il sait. Il ne peut donc pas dire qu'il ne sait pas : le Veilleur ne ment pas.
        if (!struck) {
          struck = true;
          s.flags.lies = (s.flags.lies || 0) + 1;
          await g.say('name.struck');
        }
      } else break;
    }
    if (c === 'self') {
      s.flags.selfNamed = true;
      await g.say('name.self');
    } else {
      await g.say('name.told');
    }
    s.flags.named = true;
    s.vShown = NOTCHES;
    await g.say('name.silence');
    await g.candles({ kind: 'regrow', who: 0 });
    return 'name.look';
  },
  'name.look': async (g) => {
    const c = await g.choice([
      opt(g, 'candle', 'c.name.look.candle'),
      opt(g, 'mort', 'c.name.look.mort'),
      opt(g, 'her', 'c.name.look.her'),
    ]);
    g.s.flags.looked = c;
    for (const k of [c, ...['candle', 'mort', 'her'].filter((x) => x !== c)]) {
      await g.say(k === 'candle' && !g.s.flags.relitSeen ? 'name.look.candle.whole' : 'name.look.' + k);
    }
    await g.say('name.after');
    return 'memory';
  },

  // ── Le souvenir : 31 décembre 1912 ──
  memory: async (g) => {
    await g.say('mem.open');
    const d = dealMemory(g.rng, 2, 4);
    await playDonne(g, d, {
      ai: (seat, dd) => forcingMove(dd, 2, 0) ?? lowest(legalMoves(dd.hands[seat], dd.trick), dd.trump),
      info: { kind: 'memory', n: 0, cost: 0 },
      hooks: {
        beforePlay: async (seat, t) => {
          if (seat === 0 && t >= 2) await g.say('mem.t' + t);
        },
      },
    });
    await g.say('mem.der');
    await g.say('mem.back');
    g.s.flags.knowsSwap = true;
    return 'act3.rules';
  },
  'act3.rules': async (g) => {
    g.s.act = 3;
    await g.say('act3.rules');
    return 'interlude';
  },

  // ── Minuit ──
  'mid.measure': async (g) => {
    const s = g.s;
    s.act = 4;
    await g.say('mid.measure');
    if (s.flags.swapped) await g.say('mid.swapped');
    s.finalist = shortest(s);
    await g.say('mid.finalist.' + (s.finalist ?? 'none'));
    return 'mid.final';
  },
  'mid.final': async (g) => {
    const s = g.s;
    const f = s.finalist;
    await g.say('mid.deal');
    const d = dealFinal(g.rng, f, 4);
    const tag = f == null ? 'none' : f === 1 ? (s.flags.fanchAtoned ? '1.atoned' : '1.afraid') : String(f);
    // Douze coups : le premier avant la première carte, le douzième après la dernière, un par carte entre deux.
    // Sans vivant en face il n'y a que huit cartes : les trois coups qui manquent sonnent avec les passages.
    const perTrick = f == null ? 2 : 3;
    const taker = await playDonne(g, d, {
      ai: (seat, dd) => openMove(dd, seat, finalUtility(s, seat)),
      info: { kind: 'final', n: 9, cost: 0, finalist: f },
      hooks: {
        beforePlay: async (seat, t, dd) => {
          if (dd.trick.length === 0 && t >= 2) await g.say(`mid.say.${tag}.${t}`);
        },
        cardInfo: (dd) => ({ paths: finalPaths(dd, f), confirm: true }),
        afterPlay: async (seat, card, t, dd) => {
          const played = (t - 1) * perTrick + (dd.trick.length === 0 ? perTrick : dd.trick.length);
          if (played > 1 && (f == null || played < perTrick * 4)) g.fx('sfx:bellStroke');
        },
      },
    });
    await g.say('mid.last');
    s.outcome = taker === 0 ? 'veilleur' : taker === MORT ? 'mort' : String(taker);
    return 'end';
  },

  // ── La fin ──
  end: async (g) => {
    const s = g.s;
    const o = s.outcome;
    const fl = s.flags;
    const release = async (naigStays) => {
      await g.say('end.release');
      if (fl.heldSon) await g.say('end.release.held');
      else if (o !== '3') await g.say('end.release.notheld');
      if (naigStays) await g.say('end.release.naigStays');
      if (o === 'mort') await g.say('end.release.naigLaughs');
      if (fl.dog) await g.say('end.release.dog');
      await g.say('end.release.out');
    };
    if (o === 'mort') {
      await g.say('end.mort');
      await release(true);
    } else if (o === 'veilleur') {
      await g.say('end.veilleur');
      await g.say(fl.selfNamed ? 'end.veilleur.self' : 'end.veilleur.told');
      if (fl.heldSon) await g.say('end.veilleur.held');
      await g.say('end.veilleur.out');
    } else if (o === '3') {
      await g.say('end.3');
      await release(false);
    } else if (o === '1') {
      await g.say(fl.fanchAtoned ? 'end.1.atoned' : 'end.1.afraid');
      await release(true);
    } else {
      await g.say('end.2');
      if (fl.marjanConfessed) await g.say('end.2.confessed');
      await release(true);
    }
    return 'epilogue';
  },
  epilogue: async (g) => {
    await playEpilogue(g, g.s);
    g.s.act = 5;
    g.s.flags.finished = true;
    return 'after';
  },
};

/** Les passages de l'épilogue, dans l'ordre (sert aussi à le revoir après la fin). */
export function epilogueKeys(s) {
  const o = s.outcome;
  const fl = s.flags;
  const keys = [o === 'mort' || o === 'veilleur' ? 'epi.head' : 'epi.head.' + o, 'epi.tocsin'];
  if (o !== '1') keys.push('epi.fanch.leaves');
  keys.push(o === '1' && !fl.fanchAtoned ? 'epi.1.afraid' : 'epi.' + o);
  keys.push(fl.heldSon ? 'epi.yannig.held' : 'epi.yannig');
  if (fl.swapped) keys.push('epi.swapped');
  keys.push('epi.end');
  return keys;
}

async function playEpilogue(g, s) {
  for (const k of epilogueKeys(s)) await g.say(k);
}

/** Vrai si la carte est un atout ou la plus forte de la levée : petit outil pour l'interface. */
export function isWinning(d, play) {
  return d.trick.length > 0 && winningPlay(d.trick, d.trump) === play;
}
