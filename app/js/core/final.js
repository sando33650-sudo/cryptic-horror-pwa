// La dernière levée : cartes sur table, information parfaite.
//
// À minuit ne restent à table que le Veilleur, le Mort et (s'il y en a une) la plus courte chandelle
// des vivants. Le jeu tire des donnes jusqu'à ce que le Veilleur puisse *forcer* chacune des issues,
// quoi que fasse l'autre : la fin est un choix, pas un coup de dés.

import { MORT, dealDonne, cloneDonne, currentSeat, isDone, legalMoves, mortCard, playCard, derTaker } from './rules.js';

/**
 * Le siège `chooser` peut-il imposer que `target` lève la der, quoi que jouent les autres vivants ?
 * (Recherche exhaustive ; les mains sont petites.)
 */
export function canForce(d, chooser, target) {
  if (isDone(d)) return derTaker(d) === target;
  const seat = currentSeat(d);
  if (seat === MORT) {
    const w = cloneDonne(d);
    playCard(w, MORT, mortCard(w));
    return canForce(w, chooser, target);
  }
  const moves = legalMoves(d.hands[seat], d.trick);
  if (seat === chooser) {
    for (const c of moves) {
      const w = cloneDonne(d);
      playCard(w, seat, c);
      if (canForce(w, chooser, target)) return true;
    }
    return false;
  }
  for (const c of moves) {
    const w = cloneDonne(d);
    playCard(w, seat, c);
    if (!canForce(w, chooser, target)) return false;
  }
  return true;
}

/** Les cartes de `chooser` qui conservent la possibilité de forcer `target`. */
export function forcingMoves(d, chooser, target) {
  const seat = currentSeat(d);
  if (seat !== chooser) return [];
  return legalMoves(d.hands[seat], d.trick).filter((c) => {
    const w = cloneDonne(d);
    playCard(w, seat, c);
    return canForce(w, chooser, target);
  });
}

/** Ensemble des issues encore atteignables si tout le monde y concourt. */
export function reachable(d, acc = new Set()) {
  if (isDone(d)) {
    acc.add(derTaker(d));
    return acc;
  }
  const seat = currentSeat(d);
  const moves = seat === MORT ? [mortCard(d)] : legalMoves(d.hands[seat], d.trick);
  for (const c of moves) {
    const w = cloneDonne(d);
    playCard(w, seat, c);
    reachable(w, acc);
  }
  return acc;
}

/**
 * Coup d'un vivant en information parfaite : il maximise son utilité en supposant l'autre vivant
 * hostile (pire cas) ; à pire cas égal, il préfère le coup qui lui laisse le plus d'issues favorables.
 */
export function openMove(d, seat, utility) {
  const moves = legalMoves(d.hands[seat], d.trick);
  if (moves.length === 1) return moves[0];
  let best = moves[0];
  let bestKey = [-Infinity, -Infinity];
  for (const c of moves) {
    const w = cloneDonne(d);
    playCard(w, seat, c);
    const worst = minimax(w, seat, utility, true);
    const hope = minimax(w, seat, utility, false);
    if (worst > bestKey[0] + 1e-9 || (Math.abs(worst - bestKey[0]) <= 1e-9 && hope > bestKey[1] + 1e-9)) {
      bestKey = [worst, hope];
      best = c;
    }
  }
  return best;
}

// paranoid = true : les autres vivants minimisent ; false : moyenne (adversaire supposé indifférent).
function minimax(d, me, utility, paranoid) {
  if (isDone(d)) return utility(derTaker(d));
  const seat = currentSeat(d);
  if (seat === MORT) {
    const w = cloneDonne(d);
    playCard(w, MORT, mortCard(w));
    return minimax(w, me, utility, paranoid);
  }
  const moves = legalMoves(d.hands[seat], d.trick);
  const vals = moves.map((c) => {
    const w = cloneDonne(d);
    playCard(w, seat, c);
    return minimax(w, me, utility, paranoid);
  });
  if (seat === me) return Math.max(...vals);
  if (paranoid) return Math.min(...vals);
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

/**
 * Donne de minuit. `finalist` : siège du vivant désigné, ou null (le Veilleur seul face au Mort).
 * Le Veilleur (siège 0) donne et entame.
 */
export function dealFinal(rng, finalist, handSize = 4) {
  const living = finalist == null ? [0] : [0, finalist];
  const targets = [...living, MORT];
  for (let attempt = 0; attempt < 5000; attempt++) {
    const d = dealDonne({ rng, living, handSize, dealer: 0, open: true, leader: 0 });
    if (targets.every((t) => canForce(d, 0, t))) return d;
  }
  throw new Error('aucune donne de minuit trouvée');
}

/**
 * Donne du souvenir (31 décembre 1912) : le Veilleur d'alors (siège `veilleur`) peut forcer la der
 * sur le joueur (siège 0), qui ne peut rien y faire — mais sa main n'est pas ridicule : il lève au
 * moins une autre levée si le Veilleur le veut bien, de sorte qu'il croie avoir une chance.
 */
export function dealMemory(rng, veilleur = 2, handSize = 4) {
  const living = [veilleur, 0];
  for (let attempt = 0; attempt < 5000; attempt++) {
    const d = dealDonne({ rng, living, handSize, dealer: veilleur, open: true, leader: veilleur });
    if (!canForce(d, veilleur, 0)) continue;
    // Le joueur ne doit pas pouvoir s'en tirer tout seul, quelle que soit la suite.
    if (canForce(d, 0, MORT) || canForce(d, 0, veilleur)) continue;
    return d;
  }
  throw new Error('aucune donne du souvenir trouvée');
}

/** Coup de celui qui force : n'importe quelle carte qui conserve le forçage (la plus petite). */
export function forcingMove(d, chooser, target) {
  const moves = forcingMoves(d, chooser, target);
  if (!moves.length) return null;
  return moves[0];
}
