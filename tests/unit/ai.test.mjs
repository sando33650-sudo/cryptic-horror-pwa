import test from 'node:test';
import assert from 'node:assert/strict';
import { Rng } from '../../app/js/core/rng.js';
import * as R from '../../app/js/core/rules.js';
import { chooseCard, chooseSwap, utilityFrom, sampleWorld } from '../../app/js/core/ai.js';
import { canForce, dealFinal, dealMemory, openMove, forcingMove, reachable } from '../../app/js/core/final.js';

function playOut(d, personas, rng) {
  while (!R.isDone(d)) {
    const s = R.currentSeat(d);
    R.playCard(d, s, s === R.MORT ? R.mortCard(d) : chooseCard(d, s, personas[s], rng));
  }
  return R.derTaker(d);
}

test("un monde imaginé respecte ce que le siège sait (ses cartes, le Mort, les couleurs manquantes)", () => {
  const rng = new Rng(3);
  const d = R.dealDonne({ rng, living: [0, 1, 2, 3], handSize: 6, dealer: 3 });
  for (let i = 0; i < 9; i++) {
    const s = R.currentSeat(d);
    R.playCard(d, s, s === R.MORT ? R.mortCard(d) : R.legalMoves(d.hands[s], d.trick)[0]);
  }
  const voids = R.knownVoids(d);
  for (let k = 0; k < 30; k++) {
    const w = sampleWorld(d, 1, rng);
    assert.deepEqual(w.hands[1], d.hands[1]);
    assert.deepEqual(w.hands[R.MORT], d.hands[R.MORT]);
    for (const s of [0, 2, 3]) assert.equal(w.hands[s].length, d.hands[s].length);
    const all = Object.values(w.hands).flat();
    assert.equal(new Set(all).size, all.length);
    for (const s of [0, 2, 3]) {
      for (const c of w.hands[s]) assert.ok(!voids[s].has(c >> 3), 'couleur connue comme absente');
    }
  }
});

test("l'intention pèse : qui cherche la der la lève bien plus souvent que qui l'évite", () => {
  const rng = new Rng(2026);
  const avoid = (s) => ({ utility: utilityFrom({ [s]: -1 }), modes: {}, samples: 16 });
  const seek = (s) => ({ utility: utilityFrom({ [s]: 1 }), modes: { [s]: 'seek' }, samples: 16 });
  let seekWins = 0;
  let avoidWins = 0;
  const N = 120;
  for (let i = 0; i < N; i++) {
    const d1 = R.dealDonne({ rng, living: [0, 1, 2, 3], handSize: 6, dealer: i % 4 });
    if (playOut(d1, { 0: seek(0), 1: avoid(1), 2: avoid(2), 3: avoid(3) }, rng) === 0) seekWins++;
    const d2 = R.dealDonne({ rng, living: [0, 1, 2, 3], handSize: 6, dealer: i % 4 });
    if (playOut(d2, { 0: avoid(0), 1: avoid(1), 2: avoid(2), 3: avoid(3) }, rng) === 0) avoidWins++;
  }
  assert.ok(seekWins / N > 0.4, `chercher : ${seekWins}/${N}`);
  assert.ok(avoidWins / N < 0.2, `éviter : ${avoidWins}/${N}`);
});

test('le donneur IA choisit un échange légal avec le Mort', () => {
  const rng = new Rng(11);
  const d = R.dealDonne({ rng, living: [0, 1, 2, 3], handSize: 6, dealer: 2 });
  const sw = chooseSwap(d, { utility: utilityFrom({ 2: 1 }), modes: { 2: 'seek' }, swapSamples: 4 }, rng);
  assert.ok(d.hands[2].includes(sw.give));
  assert.ok(d.hands[R.MORT].includes(sw.take));
});

test('la donne de minuit laisse au Veilleur le pouvoir de forcer chacune des trois issues', () => {
  for (const finalist of [1, 2, 3]) {
    for (let seed = 1; seed <= 6; seed++) {
      const d = dealFinal(new Rng(seed * 101 + finalist), finalist);
      assert.equal(d.open, true);
      assert.equal(d.leader, 0);
      for (const target of [0, finalist, R.MORT]) {
        assert.ok(canForce(d, 0, target), `finaliste ${finalist}, graine ${seed}, cible ${target}`);
        // On vérifie en jouant : le Veilleur suit une ligne forçante, l'autre joue au mieux contre lui.
        const w = R.cloneDonne(d);
        const against = { utility: (t) => (t === target ? -1 : 1) };
        while (!R.isDone(w)) {
          const s = R.currentSeat(w);
          let c;
          if (s === R.MORT) c = R.mortCard(w);
          else if (s === 0) c = forcingMove(w, 0, target);
          else c = openMove(w, s, against.utility);
          assert.notEqual(c, null);
          R.playCard(w, s, c);
        }
        assert.equal(R.derTaker(w), target);
      }
    }
  }
});

test('sans finaliste, le Veilleur peut garder la charrette ou la laisser au Mort', () => {
  for (let seed = 1; seed <= 5; seed++) {
    const d = dealFinal(new Rng(seed), null);
    assert.deepEqual(d.living, [0]);
    assert.ok(canForce(d, 0, 0));
    assert.ok(canForce(d, 0, R.MORT));
  }
});

test('le souvenir : quoi que joue le joueur, il lève la der', () => {
  for (let seed = 1; seed <= 8; seed++) {
    const d0 = dealMemory(new Rng(seed * 7), 2);
    // Toutes les lignes du joueur (siège 0), le Veilleur d'alors (siège 2) jouant son forçage.
    const explore = (d) => {
      if (R.isDone(d)) {
        assert.equal(R.derTaker(d), 0);
        return;
      }
      const s = R.currentSeat(d);
      if (s === R.MORT) {
        const w = R.cloneDonne(d);
        R.playCard(w, s, R.mortCard(w));
        return explore(w);
      }
      if (s === 2) {
        const w = R.cloneDonne(d);
        const c = forcingMove(w, 2, 0);
        assert.notEqual(c, null);
        R.playCard(w, s, c);
        return explore(w);
      }
      for (const c of R.legalMoves(d.hands[0], d.trick)) {
        const w = R.cloneDonne(d);
        R.playCard(w, 0, c);
        explore(w);
      }
    };
    explore(d0);
    assert.ok(reachable(d0).has(0));
  }
});
