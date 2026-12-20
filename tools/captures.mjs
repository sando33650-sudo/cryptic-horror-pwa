// Captures d'écran de contrôle visuel : quelques moments du jeu, sur plusieurs formats d'écran émulés.
// ⚠️ Les images produites montrent le jeu (révélations possibles) : ne les regardez pas avant d'avoir joué.
// Usage : node tools/captures.mjs <dossier de sortie> [filtre de format] [filtre de moment]
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, runBot, FAST_SETTINGS } from '../tests/e2e/bot.mjs';
import fr from '../app/js/locales/fr/index.js';
import { Director } from '../app/js/core/director.js';
import { headlessUi, strategy } from '../tests/helpers/headless.mjs';

const out = process.argv[2];
if (!out) throw new Error('usage : node tools/captures.mjs <dossier> [format] [moment]');
const fFormat = process.argv[3] || '';
const fMoment = process.argv[4] || '';
mkdirSync(out, { recursive: true });
const root = fileURLToPath(new URL('../', import.meta.url));
const PORT = 8141;
const URL_ = `http://localhost:${PORT}/`;

export const FORMATS = {
  'taba9-paysage': { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5 },
  'taba9-portrait': { viewport: { width: 800, height: 1280 }, deviceScaleFactor: 1.5 },
  'taba9-navigateur': { viewport: { width: 1280, height: 690 }, deviceScaleFactor: 1.5 },
  'iphone-portrait': { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 },
  'iphone-paysage': { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 },
  'ipad-portrait': { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 1.5 },
};

/** Sauvegardes prises au début de certaines étapes d'une veillée jouée sans écran. */
async function savesAt(beats, seed = 3) {
  const found = {};
  const count = {};
  const g = new Director({
    ui: headlessUi({ seed: seed * 7 + 1, policy: strategy({ mode: 'random' }) }),
    text: fr,
    store: {
      write(sv) {
        count[sv.beat] = (count[sv.beat] || 0) + 1;
        for (const [id, want] of Object.entries(beats)) {
          if (!found[id] && sv.beat === want.beat && (want.nth || 1) <= count[sv.beat] && (want.inputs == null || sv.inputs.length >= want.inputs)) found[id] = JSON.parse(JSON.stringify(sv));
        }
        if (sv.done) found.fin = JSON.parse(JSON.stringify(sv));
      },
    },
    seed,
  });
  await g.run();
  return found;
}

// Chaque moment : une sauvegarde de départ (ou aucune), puis une condition d'arrêt lue à l'écran.
const MOMENTS = {
  titre: { save: null, until: null },
  chemin: { save: null, start: true, until: (sc, st) => st.lines >= 2 && sc.dialogue },
  porte: { save: null, start: true, until: (sc) => sc.knock },
  salle: { save: 'salle', until: (sc, st) => st.lines >= 3 && sc.dialogue },
  table: { save: 'table', until: (sc) => sc.handActive },
  levee: { save: 'table2', until: (sc) => sc.handActive },
  dit: { save: 'dit', until: (sc) => sc.choices.length > 0 },
  regard: { save: 'regard', until: (sc) => sc.choices.length > 0 },
  souvenir: { save: 'souvenir', until: (sc) => sc.handActive },
  minuit: { save: 'minuit', until: (sc) => sc.handActive && sc.paths > 0 },
  apres: { save: 'fin', until: null },
  pause: { save: 'table', until: (sc) => sc.handActive, then: async (page) => { await page.locator('#btn-menu').click(); await page.waitForTimeout(400); } },
  boite: { save: 'table2', until: (sc) => sc.handActive, then: async (page) => { await page.locator('#btn-box').click(); await page.waitForTimeout(500); } },
};

const saves = await savesAt({
  salle: { beat: 'pro.enter' },
  table: { beat: 'donne.play', nth: 2 },
  table2: { beat: 'donne.play', nth: 9, inputs: 3 },
  dit: { beat: 'donne.der', nth: 2 },
  regard: { beat: 'interlude', nth: 2 },
  souvenir: { beat: 'memory' },
  minuit: { beat: 'mid.final' },
});

const server = spawn(process.execPath, ['tools/serve.mjs', String(PORT), 'app'], { cwd: root, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
try {
  for (const [fname, fmt] of Object.entries(FORMATS)) {
    if (fFormat && !fname.includes(fFormat)) continue;
    for (const [mname, m] of Object.entries(MOMENTS)) {
      if (fMoment && !fMoment.split(',').some((x) => mname === x)) continue;
      const save = m.save ? saves[m.save] : null;
      if (m.save && !save) {
        console.log(`(pas de sauvegarde pour « ${mname} »)`);
        continue;
      }
      const ctx = await browser.newContext({ ...fmt, hasTouch: true, isMobile: true, serviceWorkers: 'block', locale: 'fr-FR' });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => console.log(`ERREUR ${fname}/${mname} : ${e.message}`));
      await page.addInitScript(() => { window.__ldlTimeScale = 6; });
      await page.addInitScript(([sv, st]) => {
        localStorage.setItem('ldl.settings.v1', JSON.stringify(st));
        if (sv) localStorage.setItem('ldl.save.v1', JSON.stringify(sv));
      }, [save, { ...FAST_SETTINGS, reduceFx: false, captions: false }]);
      await page.goto(URL_);
      await page.waitForSelector('#overlay .btn');
      if (m.until) {
        if (save) await page.locator('#overlay .btn', { hasText: 'Reprendre la veillée' }).click();
        else if (m.start) await page.locator('#overlay .btn', { hasText: 'Frapper à la porte' }).click();
        await runBot(page, { seed: 1, maxSteps: 3000, title: save || m.start ? 'auto' : 'stop', until: m.until });
      }
      if (m.then) await m.then(page);
      await page.waitForTimeout(1500); // laisser la caméra et la lumière se poser
      await page.screenshot({ path: `${out}/${fname}-${mname}.png` });
      await ctx.close();
      console.log(`${fname}-${mname}.png`);
    }
  }
} finally {
  await browser.close();
  server.kill();
}
