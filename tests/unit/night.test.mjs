// La veillée entière, jouée par un joueur automatique : toutes les branches doivent tenir debout.
import test from 'node:test';
import assert from 'node:assert/strict';
import fr from '../../app/js/locales/fr/index.js';
import { Director } from '../../app/js/core/director.js';
import { tutorialDonne, tutorialAi, QUESTIONS, hotspotPool, newState, epilogueKeys, shortest } from '../../app/js/core/night.js';
import { MORT, currentSeat, isDone, legalMoves, mortCard, playCard, derTaker } from '../../app/js/core/rules.js';
import { headlessUi, strategy, Stop } from '../helpers/headless.mjs';

async function night(seed, uiOpts = {}) {
  const ui = headlessUi({ seed: seed * 7 + 1, ...uiOpts });
  let last = null;
  const store = { write: (sv) => (last = JSON.parse(JSON.stringify(sv))) };
  const g = new Director({ ui, text: fr, store, seed });
  const s = await g.run();
  return { s, ui, save: last, g };
}

test('donne pour rire : quoi que joue le joueur, la der lui revient', () => {
  const explore = (d) => {
    if (isDone(d)) {
      assert.equal(derTaker(d), 0);
      return 1;
    }
    const seat = currentSeat(d);
    if (seat === 0) {
      let n = 0;
      for (const c of legalMoves(d.hands[0], d.trick)) {
        const w = structuredClone(d);
        playCard(w, 0, c);
        n += explore(w);
      }
      return n;
    }
    playCard(d, seat, seat === MORT ? mortCard(d) : tutorialAi(seat, d));
    return explore(d);
  };
  const lines = explore(tutorialDonne());
  assert.ok(lines >= 2, 'le joueur a au moins un vrai choix');
});

test('toutes les questions, tous les lieux et toutes les répliques ont leur texte', () => {
  for (const seat of [1, 2, 3]) {
    for (const q of QUESTIONS[seat]) {
      assert.ok(fr.questions[q.id], 'question ' + q.id);
      if (q.id === 'f.want') {
        assert.ok(fr.passages['dit.f.want.afraid'] && fr.passages['dit.f.want.atoned']);
      } else assert.ok(fr.passages['dit.' + q.id], 'réponse ' + q.id);
    }
    for (const k of 'abc') assert.ok(fr.passages[`dit.g.${seat}.${k}`]);
  }
  const s = newState(1);
  const all = new Set();
  for (let k = 1; k <= 5; k++) hotspotPool({ ...s, flags: { relitSeen: true }, seen: ['clock', 'mort', 'window', 'mirror'] }, k).forEach((h) => all.add(h));
  for (let k = 1; k <= 5; k++) hotspotPool(s, k).forEach((h) => all.add(h));
  for (let k = 6; k <= 8; k++) hotspotPool({ ...s, flags: { named: true } }, k).forEach((h) => all.add(h));
  for (const h of all) assert.ok(fr.hotspots[h], 'lieu ' + h);
  assert.ok(all.size >= 22);
  // Chaque passage est bien formé, et aucune indication n'est inconnue.
  const cues = /^(cam|look|sfx|light|label|wait|music):|^br$/;
  for (const [k, lines] of Object.entries(fr.passages)) {
    for (const l of lines) {
      assert.ok('-mnfvlxc@'.includes(l[0]) && l[0].length === 1, `locuteur inconnu dans ${k}`);
      for (const c of l.slice(2)) assert.match(c, cues, `indication inconnue « ${c} » dans ${k}`);
    }
  }
});

test('quarante veillées au hasard vont jusqu’au bout sans erreur', async () => {
  const outcomes = {};
  for (let seed = 1; seed <= 40; seed++) {
    const { s, ui } = await night(seed);
    assert.ok(s.flags.finished, 'graine ' + seed);
    assert.ok(['mort', 'veilleur', '1', '2', '3'].includes(s.outcome));
    assert.equal(s.ders.length, 8);
    for (const x of [1, 2, 3]) assert.ok(s.candles[x] >= 1 && s.candles[x] <= 12);
    assert.ok(ui.log.passages.includes('name.bell') && ui.log.passages.includes('mem.der') && ui.log.passages.includes('epi.end'));
    outcomes[s.outcome] = (outcomes[s.outcome] || 0) + 1;
  }
  assert.ok(Object.keys(outcomes).length >= 3, 'issues variées : ' + JSON.stringify(outcomes));
});

test('à minuit le joueur obtient l’issue qu’il vise, quelle qu’elle soit', async () => {
  for (const target of [0, MORT, 'finalist']) {
    for (let seed = 1; seed <= 12; seed++) {
      const { s } = await night(seed, { policy: strategy({ mode: 'avoid', target }) });
      const want = target === 0 ? 'veilleur' : target === MORT ? 'mort' : s.finalist == null ? 'mort' : String(s.finalist);
      assert.equal(s.outcome, want, `graine ${seed}, cible ${target}`);
    }
  }
});

test('les cinq fins sont atteignables et ont chacune leur épilogue', async () => {
  const seen = new Set();
  for (let seed = 1; seed <= 60 && seen.size < 5; seed++) {
    for (const target of [0, MORT, 'finalist']) {
      const { s, ui } = await night(seed, { policy: strategy({ mode: seed % 2 ? 'avoid' : 'seek', target }) });
      seen.add(s.outcome);
      for (const k of epilogueKeys(s)) assert.ok(ui.log.passages.includes(k), k);
    }
  }
  assert.deepEqual([...seen].sort(), ['1', '2', '3', 'mort', 'veilleur']);
});

test('se nommer soi-même exige d’avoir trouvé les indices', async () => {
  const withClues = await night(5, { policy: strategy({ mode: 'avoid', hotspots: ['litclos', 'bowl', 'cradle'] }) });
  assert.ok(withClues.s.flags.clueRiou && withClues.s.flags.clueYannig);
  assert.ok(withClues.s.flags.selfNamed);
  assert.ok(withClues.ui.log.passages.includes('name.self'));
  const without = await night(5, { policy: strategy({ mode: 'avoid', hotspots: ['clock', 'hearth', 'door', 'window', 'mort'] }) });
  if (!without.s.flags.clueYannig) {
    assert.ok(!without.s.flags.selfNamed);
    assert.ok(without.ui.log.passages.includes('name.told'));
  }
});

test('le Veilleur ne peut pas mentir : l’option fausse se raye, la vraie passe', async () => {
  const { ui, s } = await night(3, {
    policy: { choice: (c) => (c.kind === 'dit' ? c.options.find((o) => !o.struck).id : null) },
  });
  assert.ok(ui.log.passages.includes('dit.v.struck'));
  assert.ok(s.flags.lies >= 1);
  assert.ok(!s.log.includes('tut.v1.town'));
});

test('changer deux chandelles de place change qui s’assoit à minuit', async () => {
  const a = await night(11, { policy: strategy({ mode: 'avoid' }) });
  const b = await night(11, { policy: strategy({ mode: 'avoid', hotspots: ['x', 'x'], swap: '1-2' }) });
  // même graine, mêmes cartes : seule la dernière « chose » diffère
  const run = async (swapId) => {
    const pol = strategy({ mode: 'avoid' });
    const base = pol.explore;
    pol.explore = (e, rng) => (e.pool.some((h) => h.id === 'swap') ? 'swap' : 'stay');
    pol.choice = (c) => (c.options.some((o) => o.id === swapId) ? swapId : null);
    return night(11, { policy: pol });
  };
  const none = await run('none');
  assert.ok(!none.s.flags.swapped);
  const f0 = none.s.finalist;
  if (f0 != null) {
    // On échange la plus courte avec une chandelle plus haute : la règle (plus courte, puis der la plus récente)
    // doit alors désigner quelqu'un d'autre, exactement celui que donne le calcul sur les chandelles échangées.
    const other = [1, 2, 3].find((x) => x !== f0 && none.s.candles[x] > none.s.candles[f0]);
    if (other != null) {
      const id = [f0, other].sort().join('-');
      const sw = await run(id);
      assert.deepEqual(sw.s.flags.swapped, [f0, other].sort());
      const candles = { ...none.s.candles, [f0]: none.s.candles[other], [other]: none.s.candles[f0] };
      assert.deepEqual(sw.s.candles, candles);
      assert.equal(sw.s.finalist, shortest({ candles, lastDer: none.s.lastDer }));
      assert.notEqual(sw.s.finalist, f0);
      assert.ok(sw.ui.log.passages.includes('mid.swapped'));
    }
  }
  assert.ok(a.s.flags.finished && b.s.flags.finished);
});

test('reprise : interrompue n’importe où, la veillée reprend et finit exactement pareil', async () => {
  for (const seed of [2, 9, 17]) {
    const ref = await night(seed);
    const total = ref.ui.log.inputs;
    assert.ok(total > 60, 'une veillée demande beaucoup de décisions : ' + total);
    for (const cut of [1, 3, 7, 12, 23, 31, 44, 58, Math.floor(total / 2), total - 9, total - 2]) {
      // 1) on joue jusqu'à la coupure, puis l'application est « fermée »
      let save = null;
      const store = { write: (sv) => (save = JSON.parse(JSON.stringify(sv))) };
      const g1 = new Director({ ui: headlessUi({ seed: seed * 7 + 1, stopAfter: cut }), text: fr, store, seed });
      await assert.rejects(() => g1.run(), Stop);
      assert.equal(save.app, 'la-derniere-levee');
      // 2) on la rouvre depuis la seule sauvegarde
      const ui2 = headlessUi({ seed: seed * 7 + 1, startAt: cut });
      const g2 = new Director({ ui: ui2, text: fr, store, save });
      const s2 = await g2.run();
      assert.deepEqual(stripScene(s2), stripScene(ref.s), `graine ${seed}, coupure ${cut}`);
      assert.equal(ui2.log.inputs, total);
      assert.ok(ui2.log.syncs >= 1, 'l’interface est resynchronisée à la reprise');
      assert.equal(save.done, true);
    }
  }
});

test('reprise en deux temps : deux interruptions de suite ne changent rien', async () => {
  const seed = 6;
  const ref = await night(seed);
  let save = null;
  const store = { write: (sv) => (save = JSON.parse(JSON.stringify(sv))) };
  const g1 = new Director({ ui: headlessUi({ seed: seed * 7 + 1, stopAfter: 20 }), text: fr, store, seed });
  await assert.rejects(() => g1.run(), Stop);
  const g2 = new Director({ ui: headlessUi({ seed: seed * 7 + 1, startAt: 20, stopAfter: 50 }), text: fr, store, save });
  await assert.rejects(() => g2.run(), Stop);
  const g3 = new Director({ ui: headlessUi({ seed: seed * 7 + 1, startAt: 50 }), text: fr, store, save });
  assert.deepEqual(stripScene(await g3.run()), stripScene(ref.s));
});

function stripScene(s) {
  const { scene, heard, ...rest } = s;
  return rest;
}

test('la plus courte chandelle : à égalité, la der la plus récente désigne', () => {
  const s = newState(1);
  assert.equal(shortest(s), null);
  s.candles = { 1: 9, 2: 9, 3: 11 };
  s.lastDer = { 1: 3, 2: 5, 3: 6 };
  assert.equal(shortest(s), 2);
  s.candles[3] = 4;
  assert.equal(shortest(s), 3);
});
