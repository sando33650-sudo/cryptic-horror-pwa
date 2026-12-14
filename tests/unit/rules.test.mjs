import test from 'node:test';
import assert from 'node:assert/strict';
import { Rng } from '../../app/js/core/rng.js';
import { parseCard as C, suitOf, cardCode } from '../../app/js/core/cards.js';
import * as R from '../../app/js/core/rules.js';

test('le générateur est déterministe et sérialisable', () => {
  const a = new Rng(42);
  const b = new Rng(42);
  const xs = Array.from({ length: 5 }, () => a.next());
  const ys = Array.from({ length: 5 }, () => b.next());
  assert.deepEqual(xs, ys);
  const saved = a.state;
  const n1 = a.next();
  a.state = saved;
  assert.equal(a.next(), n1);
});

test('une donne distribue 6 cartes à 5 mains, une retourne, une carte qui dort', () => {
  const d = R.dealDonne({ rng: new Rng(7), living: [0, 1, 2, 3], handSize: 6, dealer: 3 });
  const all = [...Object.values(d.hands).flat(), d.turnUp, ...d.sleeping];
  assert.equal(new Set(all).size, 32);
  assert.equal(d.sleeping.length, 1);
  assert.equal(d.aine, 0);
  assert.equal(d.leader, 0);
  assert.equal(d.trump, suitOf(d.turnUp));
});

test("ordre de parole : le Mort parle en dernier, sauf s'il entame", () => {
  const d = R.dealDonne({ rng: new Rng(1), living: [0, 1, 2, 3], handSize: 6, dealer: 0 });
  assert.deepEqual(R.trickOrder(d), [1, 2, 3, 0, R.MORT]);
  d.leader = R.MORT;
  assert.deepEqual(R.trickOrder(d), [R.MORT, 1, 2, 3, 0]);
  d.leader = 3;
  assert.deepEqual(R.trickOrder(d), [3, 0, 1, 2, R.MORT]);
});

test('on doit fournir ; sinon tout est permis', () => {
  const hand = [C('7-epis'), C('R-clefs'), C('A-cloches')];
  assert.deepEqual(R.legalMoves(hand, [{ seat: 1, card: C('9-clefs') }]), [C('R-clefs')]);
  assert.equal(R.legalMoves(hand, [{ seat: 1, card: C('9-chandelles') }]).length, 3);
  assert.equal(R.legalMoves(hand, []).length, 3);
});

test("l'atout l'emporte ; la couleur demandée bat les défausses", () => {
  const trump = 2; // cloches
  const trick = [
    { seat: 0, card: C('R-epis') },
    { seat: 1, card: C('A-clefs') }, // défausse
    { seat: 2, card: C('7-cloches') }, // coupe
    { seat: 3, card: C('A-epis') },
  ];
  assert.equal(R.winningPlay(trick, trump).seat, 2);
  assert.equal(R.winningPlay(trick.slice(0, 2), trump).seat, 0);
  assert.equal(R.winningPlay([trick[0], trick[3]], trump).seat, 3);
});

function donneWith(hands, trump, leader = 0, living = [0, 1, 2, 3]) {
  const h = {};
  for (const s in hands) h[s] = hands[s].map(C);
  return {
    living,
    handSize: h[0].length,
    dealer: living[living.length - 1],
    aine: living[0],
    open: false,
    trump,
    turnUp: C('7-' + ['epis', 'clefs', 'cloches', 'chandelles'][trump]),
    hands: h,
    leader,
    trick: [],
    history: [],
    sleeping: [],
  };
}

test('le Mort lève au plus juste, sinon donne sa plus petite', () => {
  const d = donneWith(
    {
      0: ['9-epis', '7-clefs'],
      1: ['10-epis', '8-clefs'],
      2: ['V-epis', '9-clefs'],
      3: ['7-epis', '10-clefs'],
      4: ['D-epis', 'A-epis'],
    },
    2,
  );
  R.playCard(d, 0, C('9-epis'));
  R.playCard(d, 1, C('10-epis'));
  R.playCard(d, 2, C('V-epis'));
  R.playCard(d, 3, C('7-epis'));
  assert.equal(cardCode(R.mortCard(d)), 'D-epis'); // la dame suffit : il garde l'as
  const r = R.playCard(d, R.MORT, R.mortCard(d));
  assert.equal(r.winner, R.MORT);
  // Le Mort entame alors de sa plus forte.
  assert.equal(cardCode(R.mortCard(d)), 'A-epis');
});

test('le Mort qui ne peut pas lever donne sa plus petite, et coupe au plus juste quand il le peut', () => {
  const d = donneWith(
    { 0: ['A-epis', '7-clefs'], 1: ['8-epis', '8-clefs'], 4: ['9-epis', 'R-epis'] },
    2,
    0,
    [0, 1],
  );
  R.playCard(d, 0, C('A-epis'));
  R.playCard(d, 1, C('8-epis'));
  assert.equal(cardCode(R.mortCard(d)), '9-epis');

  const e = donneWith(
    { 0: ['A-epis', '7-clefs'], 1: ['8-epis', '8-clefs'], 4: ['9-cloches', 'R-cloches'] },
    2,
    0,
    [0, 1],
  );
  R.playCard(e, 0, C('A-epis'));
  R.playCard(e, 1, C('8-epis'));
  assert.equal(cardCode(R.mortCard(e)), '9-cloches');
});

test('une donne entière se joue, la der est attribuée, les coups illégaux sont refusés', () => {
  const rng = new Rng(99);
  const d = R.dealDonne({ rng, living: [0, 1, 2, 3], handSize: 6, dealer: 2 });
  assert.throws(() => R.playCard(d, 0, d.hands[0][0]), /pas au siège/);
  while (!R.isDone(d)) {
    const s = R.currentSeat(d);
    const c = s === R.MORT ? R.mortCard(d) : R.legalMoves(d.hands[s], d.trick)[0];
    R.playCard(d, s, c);
  }
  assert.equal(d.history.length, 6);
  assert.ok([0, 1, 2, 3, 4].includes(R.derTaker(d)));
  assert.equal(Object.values(d.hands).flat().length, 0);
  assert.throws(() => R.playCard(d, 0, 0), /finie/);
});

test('la part du Mort échange une carte du donneur avec une carte du Mort', () => {
  const d = R.dealDonne({ rng: new Rng(5), living: [0, 1, 2, 3], handSize: 6, dealer: 1 });
  const give = d.hands[1][0];
  const take = d.hands[R.MORT][0];
  R.swapWithMort(d, give, take);
  assert.ok(d.hands[1].includes(take) && !d.hands[1].includes(give));
  assert.ok(d.hands[R.MORT].includes(give) && !d.hands[R.MORT].includes(take));
  assert.throws(() => R.swapWithMort(d, give, take));
});
