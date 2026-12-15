// Mesure des niveaux sonores : chaque son du jeu est rendu hors ligne (OfflineAudioContext, dans Chromium),
// volumes au maximum, puis on mesure la crête et le niveau moyen. Aucun son ne doit être muet, ni fort.
// Usage : node tests/e2e/audio-levels.mjs [url]   (le serveur local doit tourner : node tools/serve.mjs 8123 app)
import { loadPlaywright } from './bot.mjs';

const url = process.argv[2] || 'http://localhost:8123/';
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url + 'dev/blank.html');
const rows = await page.evaluate(async () => {
  const { AudioEngine } = await import('../js/audio/engine.js');
  const sr = 44100;
  const render = async (dur, setup) => {
    const ctx = new OfflineAudioContext(2, Math.floor(sr * dur), sr);
    const eng = new AudioEngine({ sound: true, vol: { master: 1, music: 1, ambience: 1, sfx: 1 }, silentSwitch: false });
    eng.placeName = 'void';
    eng.attach(ctx);
    eng.amb.wind.gain.value = 0;
    eng.amb.wind.gain.cancelScheduledValues(0);
    eng.amb.wind.gain.setValueAtTime(0, 0);
    setup(eng);
    eng.tick(dur);
    const buf = await ctx.startRendering();
    const d = buf.getChannelData(0);
    let peak = 0;
    let sum = 0;
    let loud = 0; // niveau moyen de la seconde la plus forte
    const win = sr;
    let acc = 0;
    for (let i = 0; i < d.length; i++) {
      const v = d[i];
      const a = Math.abs(v);
      if (a > peak) peak = a;
      sum += v * v;
      acc += v * v;
      if (i >= win) acc -= d[i - win] * d[i - win];
      if (i >= win - 1 && acc / win > loud) loud = acc / win;
    }
    const db = (x) => (x > 0 ? 20 * Math.log10(x) : -Infinity);
    return { peak: db(peak), rms: db(Math.sqrt(sum / d.length)), loud: db(Math.sqrt(loud || sum / d.length)) };
  };
  const out = [];
  const sfx = ['knock', 'bar', 'axle', 'axleAway', 'stones', 'box', 'knife', 'cloth', 'dog', 'cradle', 'bell10', 'bell11', 'bellMidnightStart', 'bellStroke', 'bell12last', 'cry', 'candleMove', 'card', 'deal', 'drum'];
  for (const n of sfx) {
    const dur = n === 'bell10' || n === 'bell11' ? 24 : n === 'axleAway' || n === 'bell12last' ? 8 : 5;
    out.push({ name: 'effet ' + n, ...(await render(dur, (e) => e['fx_' + n](0.05))) });
  }
  for (const n of ['murmur', 'baby', 'tick']) out.push({ name: 'boucle ' + n, ...(await render(12, (e) => (e.loopOn[n] = true))) });
  for (const n of ['title', 'out', 'door', 'in', 'memory']) {
    out.push({
      name: 'ambiance ' + n,
      ...(await render(14, (e) => {
        e.placeName = n;
        e.applyPlace(0.01);
      })),
    });
  }
  for (const n of ['road', 'room', 'hum', 'memory', 'midnight', 'release', 'epilogue']) out.push({ name: 'musique ' + n, ...(await render(30, (e) => e.music(n))) });
  out.push({ name: 'fredon (tic)', ...(await render(6, (e) => e.hum(0.05, [[0, 0.9], [3, 0.6], [5, 0.6], [7, 1.5]], { gain: 0.075, out: e.bus.sfx }))) });
  // le pire cas plausible : minuit, tout ensemble
  out.push({
    name: 'TOUT ENSEMBLE (minuit)',
    ...(await render(20, (e) => {
      e.placeName = 'in';
      e.applyPlace(0.01);
      e.music('midnight');
      for (let i = 0; i < 9; i++) e.fx_bellStroke(4 + i * 1.6);
      for (let i = 0; i < 12; i++) e.fx_card(4.2 + i * 1.3);
      e.fx_knock(9);
      e.loopOn.baby = true;
    })),
  });
  return out;
});
await browser.close();
let bad = 0;
console.log('son                           crête dBFS   moyen dBFS   seconde la plus forte');
for (const r of rows) {
  const silent = !(r.loud > -75);
  // Un son seul doit rester sous -3 dBFS ; tout ensemble, le garde-fou plafonne à 0,8 (-1,9 dBFS).
  const hot = (r.name.startsWith('TOUT') ? r.peak > -1.8 : r.peak > -3) || r.loud > -14;
  if (silent || hot) bad++;
  console.log(`${r.name.padEnd(30)}${r.peak.toFixed(1).padStart(8)}${r.rms.toFixed(1).padStart(13)}${r.loud.toFixed(1).padStart(13)}   ${silent ? 'MUET ?' : hot ? 'TROP FORT' : 'ok'}`);
}
console.log(bad ? `\n${bad} son(s) hors limites` : '\nTous les sons sont audibles et sous les limites (volumes au maximum : crête < -3 dBFS pour un son seul, plafond -1,9 dBFS tout ensemble, seconde la plus forte < -14 dBFS).');
process.exit(bad ? 1 : 0);
