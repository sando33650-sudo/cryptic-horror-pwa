// Intelligence des joueurs de la Veille.
//
// Chaque personnage a une *intention* : une table d'utilité sur « qui lève la der ».
// Il ne voit que ce qu'un joueur honnête verrait (sa main, celle du Mort, la retourne, les cartes tombées).
// Pour choisir, il imagine des mondes compatibles avec ce qu'il sait (échantillonnage), y déroule la fin
// de la donne avec une politique simple, et retient la carte dont l'issue moyenne le sert le mieux
// (Monte-Carlo à information parfaite, « PIMC »). Le hasard vient du générateur déterministe de la partie.

import { suitOf, strength, fullDeck } from './cards.js';
import {
  MORT,
  cloneDonne,
  currentSeat,
  isDone,
  legalMoves,
  beats,
  winningPlay,
  mortCard,
  playCard,
  derTaker,
  knownVoids,
  seenBy,
} from './rules.js';

/** Utilité à partir d'une table { siège: valeur } (0 par défaut). */
export const utilityFrom = (table) => (taker) => table[taker] ?? 0;

/**
 * Politique rapide et déterministe, utilisée pour dérouler les mondes imaginés
 * (et par les joueurs du tutoriel).
 * mode 'seek'  : garder ses fortes cartes pour la fin ;
 * mode 'avoid' : s'en défaire tôt, ne pas gagner l'avant-dernière levée.
 */
export function quickCard(d, seat, mode) {
  const hand = d.hands[seat];
  const trump = d.trump;
  const legal = legalMoves(hand, d.trick);
  if (legal.length === 1) return legal[0];
  const sorted = legal.slice().sort((a, b) => strength(a, trump) - strength(b, trump) || a - b);
  const left = hand.length;
  const lowest = sorted[0];
  const highest = sorted[sorted.length - 1];

  if (mode === 'seek') {
    if (left === 2 && d.trick.length) {
      // Avant-dernière levée : la gagner au plus juste si l'on garde encore une forte carte.
      const best = winningPlay(d.trick, trump);
      const winners = sorted.filter((c) => beats(c, best.card, trump));
      if (winners.length > 1) return winners[0];
    }
    return lowest;
  }

  // 'avoid'
  if (!d.trick.length) return left === 2 ? lowest : highest;
  const best = winningPlay(d.trick, trump);
  const under = sorted.filter((c) => !beats(c, best.card, trump));
  if (left === 2) return under.length ? under[under.length - 1] : highest;
  return highest;
}

/** Imagine une répartition des cartes inconnues compatible avec ce que sait le siège. */
export function sampleWorld(d, seat, rng) {
  const w = cloneDonne(d);
  if (d.open) return w;
  const seen = seenBy(d, seat);
  const unknown = fullDeck().filter((c) => !seen.has(c));
  const others = d.living.filter((s) => s !== seat);
  const voids = knownVoids(d);
  for (let attempt = 0; attempt < 24; attempt++) {
    rng.shuffle(unknown);
    let k = 0;
    let ok = true;
    for (const s of others) {
      const n = d.hands[s].length;
      const h = unknown.slice(k, k + n);
      k += n;
      if (attempt < 23 && h.some((c) => voids[s].has(suitOf(c)))) {
        ok = false;
        break;
      }
      w.hands[s] = h;
    }
    if (ok) break;
  }
  return w;
}

/** Déroule la donne jusqu'au bout avec la politique rapide ; renvoie qui lève la der. */
export function rollout(w, modes) {
  while (!isDone(w)) {
    const s = currentSeat(w);
    playCard(w, s, s === MORT ? mortCard(w) : quickCard(w, s, modes[s] ?? 'avoid'));
  }
  return derTaker(w);
}

/**
 * Choix d'une carte par un personnage.
 * @param {object} d        la donne
 * @param {number} seat
 * @param {object} persona  { utility(taker), modes: {siège: 'seek'|'avoid'}, samples, noise }
 * @param {import('./rng.js').Rng} rng
 */
export function chooseCard(d, seat, persona, rng) {
  const legal = legalMoves(d.hands[seat], d.trick);
  if (legal.length === 1) return legal[0];
  const samples = d.open ? 1 : persona.samples ?? 32;
  const score = new Map(legal.map((c) => [c, 0]));
  for (let k = 0; k < samples; k++) {
    const world = sampleWorld(d, seat, rng);
    for (const c of legal) {
      const w = cloneDonne(world);
      playCard(w, seat, c);
      score.set(c, score.get(c) + persona.utility(rollout(w, persona.modes ?? {})));
    }
  }
  const noise = persona.noise ?? 0;
  let best = legal[0];
  let bestScore = -Infinity;
  // Parcours trié : à score égal, la plus petite carte (on ne gaspille pas).
  const ordered = legal.slice().sort((a, b) => strength(a, d.trump) - strength(b, d.trump) || a - b);
  for (const c of ordered) {
    const s = score.get(c) / samples + (noise ? (rng.next() - 0.5) * noise : 0);
    if (s > bestScore + 1e-9) {
      bestScore = s;
      best = c;
    }
  }
  return best;
}

/** « La part du Mort » jouée par un personnage donneur : l'échange qui sert le mieux son intention. */
export function chooseSwap(d, persona, rng) {
  const dealer = d.dealer;
  const hand = d.hands[dealer];
  const mort = d.hands[MORT];
  const samples = persona.swapSamples ?? 10;
  let best = null;
  let bestScore = -Infinity;
  for (const give of hand) {
    for (const take of mort) {
      let sc = 0;
      for (let k = 0; k < samples; k++) {
        const w = sampleWorld(d, dealer, rng);
        w.hands[dealer] = hand.filter((c) => c !== give).concat([take]);
        w.hands[MORT] = mort.filter((c) => c !== take).concat([give]);
        sc += persona.utility(rollout(w, persona.modes ?? {}));
      }
      if (sc > bestScore + 1e-9) {
        bestScore = sc;
        best = { give, take };
      }
    }
  }
  return best;
}
