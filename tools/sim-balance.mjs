// Simulation d'équilibrage : des veillées entières jouées par le vrai moteur, avec des joueurs
// automatiques de styles différents. Reproductible : `node tools/sim-balance.mjs [nombre] [graine]`.
// (Résultats commentés dans docs/SPOILERS/05-rapport-experimentation-detaille.md — ce script révèle des mécaniques.)
import fr from '../app/js/locales/fr/index.js';
import { Director } from '../app/js/core/director.js';
import { headlessUi, strategy } from '../tests/helpers/headless.mjs';

const N = Number(process.argv[2] || 150);
const SEED0 = Number(process.argv[3] || 1000);
const NAMES = { 0: 'Joueur', 1: 'Fañch', 2: 'Marjan', 3: 'Naïg', 4: 'Mort' };

const styles = {
  'au hasard': () => ({}),
  'évite la der': () => strategy({ mode: 'avoid' }),
  'cherche la der': () => strategy({ mode: 'seek' }),
  'cherche la der, rallume Naïg': () => strategy({ mode: 'seek', relight: 3 }),
  'cherche la der, rallume Marjan': () => strategy({ mode: 'seek', relight: 2 }),
  'évite puis cherche (acte III), rallume Naïg': () => {
    const a = strategy({ mode: 'avoid' });
    const b = strategy({ mode: 'seek', relight: 3 });
    return { ...b, card: (p, rng) => (p.act >= 3 ? b.card(p, rng) : a.card(p, rng)), swap: (p, rng) => (p.act >= 3 ? b.swap(p, rng) : a.swap(p, rng)) };
  },
};

const pct = (x, n) => ((100 * x) / n).toFixed(0).padStart(3) + ' %';

for (const [name, make] of Object.entries(styles)) {
  const ders = [0, 1, 2, 3].map(() => [0, 0, 0, 0, 0]);
  const fin = { 1: 0, 2: 0, 3: 0, none: 0 };
  let inputs = 0, dits = 0, passages = 0, minCandle = 99, selfNamed = 0;
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    const ui = headlessUi({ seed: SEED0 + i * 13, policy: make() });
    const g = new Director({ ui, text: fr, seed: SEED0 * 31 + i });
    const s = await g.run();
    s.ders.forEach((t, k) => ders[k < 3 ? 1 : k < 6 ? 2 : 3][t]++);
    fin[s.finalist ?? 'none']++;
    inputs += ui.log.inputs;
    passages += ui.log.passages.length;
    dits += s.log.filter((k) => k.startsWith('dit.')).length;
    minCandle = Math.min(minCandle, s.candles[1], s.candles[2], s.candles[3]);
    if (s.flags.selfNamed) selfNamed++;
  }
  console.log(`\n── Joueur « ${name} » — ${N} veillées (${((Date.now() - t0) / N).toFixed(0)} ms par veillée)`);
  for (const act of [1, 2, 3]) {
    const tot = ders[act].reduce((a, b) => a + b, 0);
    console.log(`  acte ${act} — qui lève la der : ` + [0, 1, 2, 3, 4].map((x) => `${NAMES[x]} ${pct(ders[act][x], tot)}`).join(' · '));
  }
  console.log(`  à minuit, la plus courte : Fañch ${pct(fin[1], N)} · Marjan ${pct(fin[2], N)} · Naïg ${pct(fin[3], N)} · personne ${pct(fin.none, N)}`);
  console.log(`  par veillée : ${(inputs / N).toFixed(0)} décisions, ${(passages / N).toFixed(0)} passages, ${(dits / N).toFixed(1)} dits entendus ; chandelle la plus basse observée : ${minCandle} ; se nomme seul : ${pct(selfNamed, N)}`);
}
