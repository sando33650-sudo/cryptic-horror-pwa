// Règles d'une donne de la Veille.
//
//  - On fournit à la couleur demandée ; sinon on coupe ou on se défausse (rien n'oblige à couper).
//  - La plus forte lève ; l'atout l'emporte sur les autres couleurs.
//  - Le Mort parle en dernier (sauf s'il entame) : il lève s'il le peut, au plus juste ;
//    sinon il donne sa plus petite carte. S'il entame, il entame de sa plus forte.
//  - Qui lève entame. Seule compte la dernière levée : la der.
//
// Le module est pur (aucun accès au DOM) : il sert au jeu, aux tests et aux simulations.

import { suitOf, rankOf, strength, fullDeck } from './cards.js';

export const MORT = 4;

/**
 * Distribue une donne.
 * @param {object} o
 * @param {import('./rng.js').Rng} o.rng
 * @param {number[]} o.living  sièges vivants, dans le sens du jeu (ex. [0,1,2,3])
 * @param {number} o.handSize
 * @param {number} o.dealer    siège du donneur (un vivant)
 * @param {boolean} [o.open]   cartes sur table (information parfaite)
 * @param {number} [o.leader]  premier à entamer (par défaut : l'aîné, à gauche du donneur)
 */
export function dealDonne({ rng, living, handSize, dealer, open = false, leader }) {
  const deck = rng.shuffle(fullDeck());
  return buildDonne({ deck, living, handSize, dealer, open, leader });
}

/** Construit une donne à partir d'un paquet ordonné (donnes préparées, tests). */
export function buildDonne({ deck, living, handSize, dealer, open = false, leader }) {
  const seats = [...living, MORT];
  const hands = {};
  for (const s of seats) hands[s] = [];
  let k = 0;
  for (let n = 0; n < handSize; n++) {
    for (const s of seats) hands[s].push(deck[k++]);
  }
  const turnUp = deck[k++];
  const di = living.indexOf(dealer);
  const aine = living[(di + 1) % living.length];
  return {
    living: living.slice(),
    handSize,
    dealer,
    aine,
    open,
    trump: suitOf(turnUp),
    turnUp,
    hands,
    leader: leader ?? aine,
    trick: [],
    history: [],
    sleeping: deck.slice(k),
  };
}

export function cloneDonne(d) {
  const hands = {};
  for (const s in d.hands) hands[s] = d.hands[s].slice();
  return {
    ...d,
    living: d.living,
    hands,
    trick: d.trick.map((p) => ({ seat: p.seat, card: p.card })),
    history: d.history.slice(),
  };
}

/** Ordre de parole pour la levée en cours. */
export function trickOrder(d) {
  const L = d.living;
  const order = [];
  if (d.leader === MORT) {
    order.push(MORT);
    const i0 = L.indexOf(d.aine);
    for (let i = 0; i < L.length; i++) order.push(L[(i0 + i) % L.length]);
  } else {
    const i0 = L.indexOf(d.leader);
    for (let i = 0; i < L.length; i++) order.push(L[(i0 + i) % L.length]);
    order.push(MORT);
  }
  return order;
}

export function currentSeat(d) {
  return trickOrder(d)[d.trick.length];
}

export function isDone(d) {
  return d.history.length === d.handSize;
}

export function legalMoves(hand, trick) {
  if (!trick.length) return hand.slice();
  const led = suitOf(trick[0].card);
  const follow = hand.filter((c) => suitOf(c) === led);
  return follow.length ? follow : hand.slice();
}

/** La carte a bat-elle la carte b, actuellement maîtresse ? */
export function beats(a, b, trump) {
  const sa = suitOf(a);
  const sb = suitOf(b);
  if (sa === sb) return rankOf(a) > rankOf(b);
  return sa === trump;
}

/** Le jeu maître dans une levée (éventuellement incomplète). */
export function winningPlay(trick, trump) {
  let best = trick[0];
  for (let i = 1; i < trick.length; i++) {
    if (beats(trick[i].card, best.card, trump)) best = trick[i];
  }
  return best;
}

/** La carte que joue le Mort. Entièrement déterminée par sa main et la levée : chacun peut la prévoir. */
export function mortCard(d) {
  const hand = d.hands[MORT];
  const trump = d.trump;
  const asc = (a, b) => strength(a, trump) - strength(b, trump) || a - b;
  if (!d.trick.length) {
    // Il entame de sa plus forte.
    return hand.slice().sort((a, b) => -asc(a, b))[0];
  }
  const legal = legalMoves(hand, d.trick);
  const best = winningPlay(d.trick, trump);
  const winners = legal.filter((c) => beats(c, best.card, trump));
  if (winners.length) return winners.sort(asc)[0]; // au plus juste
  return legal.sort(asc)[0]; // sa plus petite
}

/**
 * Joue une carte. Renvoie { trickDone, winner, donneDone }.
 * Lève une erreur si le coup est illégal : l'interface ne doit jamais pouvoir en produire.
 */
export function playCard(d, seat, card) {
  if (isDone(d)) throw new Error('la donne est finie');
  if (currentSeat(d) !== seat) throw new Error(`ce n'est pas au siège ${seat} de jouer`);
  const hand = d.hands[seat];
  if (!legalMoves(hand, d.trick).includes(card)) throw new Error('carte illégale');
  hand.splice(hand.indexOf(card), 1);
  d.trick.push({ seat, card });
  if (d.trick.length < d.living.length + 1) return { trickDone: false, winner: null, donneDone: false };
  const winner = winningPlay(d.trick, d.trump).seat;
  d.history.push({ leader: d.leader, plays: d.trick, winner });
  d.trick = [];
  d.leader = winner;
  return { trickDone: true, winner, donneDone: isDone(d) };
}

export function derTaker(d) {
  if (!isDone(d)) return null;
  return d.history[d.history.length - 1].winner;
}

/** « La part du Mort » : le donneur lui donne une carte et lui en reprend une, à la vue de tous. */
export function swapWithMort(d, give, take) {
  const hand = d.hands[d.dealer];
  const mort = d.hands[MORT];
  if (!hand.includes(give) || !mort.includes(take)) throw new Error('échange impossible');
  hand.splice(hand.indexOf(give), 1, take);
  mort.splice(mort.indexOf(take), 1, give);
}

/** Couleurs dont chaque siège s'est montré dépourvu (il n'a pas fourni). */
export function knownVoids(d) {
  const voids = {};
  for (const s of [...d.living, MORT]) voids[s] = new Set();
  const scan = (plays) => {
    if (!plays.length) return;
    const led = suitOf(plays[0].card);
    for (const p of plays) if (suitOf(p.card) !== led) voids[p.seat].add(led);
  };
  for (const h of d.history) scan(h.plays);
  scan(d.trick);
  return voids;
}

/** Toutes les cartes déjà vues par un siège donné (sa main, le Mort, la retourne, les cartes jouées). */
export function seenBy(d, seat) {
  const seen = new Set([...d.hands[seat], ...d.hands[MORT], d.turnUp]);
  for (const h of d.history) for (const p of h.plays) seen.add(p.card);
  for (const p of d.trick) seen.add(p.card);
  return seen;
}
