// Les trente-deux cartes de la Veille.
// Identifiant : 0..31 ; couleur = id >> 3 ; rang = id & 7 (0 = sept … 7 = as).

export const SUITS = ['epis', 'clefs', 'cloches', 'chandelles'];
export const RANKS = ['7', '8', '9', '10', 'V', 'D', 'R', 'A'];
export const DECK_SIZE = 32;

export const suitOf = (c) => c >> 3;
export const rankOf = (c) => c & 7;
export const cardId = (suit, rank) => (suit << 3) | rank;

/** Les couleurs 0 et 3 (épis, chandelles) s'impriment en sanguine ; 1 et 2 (clefs, cloches) en noir. */
export const isRedSuit = (suit) => suit === 0 || suit === 3;

export function fullDeck() {
  return Array.from({ length: DECK_SIZE }, (_, i) => i);
}

/** Code court lisible, utile aux tests et aux journaux : « R-cloches ». */
export function cardCode(c) {
  return `${RANKS[rankOf(c)]}-${SUITS[suitOf(c)]}`;
}

export function parseCard(code) {
  const [r, s] = code.split('-');
  const rank = RANKS.indexOf(r);
  const suit = SUITS.indexOf(s);
  if (rank < 0 || suit < 0) throw new Error(`carte inconnue : ${code}`);
  return cardId(suit, rank);
}

/** Force d'une carte pour les comparaisons « au plus juste » : l'atout passe devant. */
export function strength(c, trump) {
  return rankOf(c) + (suitOf(c) === trump ? 8 : 0);
}

/** Tri d'affichage d'une main : par couleur, l'atout à droite, rang croissant. */
export function sortHand(hand, trump) {
  const key = (c) => {
    const s = suitOf(c);
    return (s === trump ? 4 : s) * 8 + rankOf(c);
  };
  return hand.slice().sort((a, b) => key(a) - key(b));
}
