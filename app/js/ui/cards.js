// Les cartes : de vrais boutons (lisibles par les aides techniques), dessinés en SVG.
// Quatre couleurs à la forme distincte — épis, clefs, cloches, chandelles — pour ne jamais dépendre de la teinte.
import { SUITS, RANKS, suitOf, rankOf, isRedSuit, strength } from '../core/cards.js';
import { t } from '../i18n.js';

// Les figures et l'as portent un cartouche : losange du valet, médaillon de la dame, couronne du roi, rayons de l'as.
const FIGURES = { V: 'valet', D: 'dame', R: 'roi', A: 'as' };

export function cardName(c, trump) {
  const suit = SUITS[suitOf(c)];
  const rank = t('rank.' + RANKS[rankOf(c)]);
  const base = t(suit === 'epis' ? 'card.name' : 'card.name.c', { rank, suit: t('suit.' + suit) });
  return base + (trump === suitOf(c) ? t('card.trump') : '');
}

/** Le nom de la carte dans une phrase : « le roi de cloches », « l'as d'épis ». */
export function cardNameThe(c) {
  const suit = SUITS[suitOf(c)];
  return t(suit === 'epis' ? 'card.name' : 'card.name.c', { rank: t('rank.the.' + RANKS[rankOf(c)]), suit: t('suit.' + suit) });
}

export function cardEl(c, { trump = null, tag = 'div' } = {}) {
  const el = document.createElement(tag);
  const suit = SUITS[suitOf(c)];
  const rank = RANKS[rankOf(c)];
  const fig = FIGURES[rank];
  el.className = 'card ' + (isRedSuit(suitOf(c)) ? 'red' : 'black') + (trump === suitOf(c) ? ' trump' : '') + (fig ? ' fig' : '');
  el.dataset.card = String(c);
  if (tag === 'button') el.type = 'button';
  el.setAttribute('aria-label', cardName(c, trump));
  el.innerHTML =
    `<span class="rk" aria-hidden="true">${rank}</span>` +
    `<svg class="st" aria-hidden="true"><use href="#s-${suit}"/></svg>` +
    (fig ? `<svg class="orn" viewBox="0 0 100 100" aria-hidden="true"><use href="#o-${fig}"/></svg>` : '') +
    `<svg class="big" aria-hidden="true"><use href="#s-${suit}"/></svg>` +
    `<svg class="st b" aria-hidden="true"><use href="#s-${suit}"/></svg>`;
  return el;
}

/** Main rangée : par couleur (l'atout à droite), puis par force. */
export function sortForDisplay(hand, trump) {
  const order = (s) => (s === trump ? 9 : s);
  return hand.slice().sort((a, b) => order(suitOf(a)) - order(suitOf(b)) || strength(a, trump) - strength(b, trump));
}

export function suitChip(suit) {
  const name = SUITS[suit];
  return `<span class="chip ${isRedSuit(suit) ? 'red' : ''}"><svg aria-hidden="true"><use href="#s-${name}"/></svg>${t('table.trump')} : ${t('suit.' + name)}</span>`;
}
