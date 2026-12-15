// Essais de bout en bout dans Chromium (émulation tactile, tailles d'iPhone et d'iPad).
// ⚠️ Ce ne sont PAS des essais sur de vrais appareils ni sur le moteur de Safari (WebKit).
// Usage : node tests/e2e/run.mjs [filtre]     — lance son propre serveur local.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, runBot, readScreen, FAST_SETTINGS } from './bot.mjs';

const PORT = 8137;
const URL_ = `http://localhost:${PORT}/`;
const root = fileURLToPath(new URL('../../', import.meta.url));
const filter = process.argv[2] || '';
const { chromium } = loadPlaywright();

const DEVICES = {
  'iPhone portrait (390×844)': { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true },
  'iPhone paysage (844×390)': { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true },
  'iPhone SE (375×667)': { viewport: { width: 375, height: 667 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  'iPad portrait (820×1180)': { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  'iPad Pro paysage (1366×1024)': { viewport: { width: 1366, height: 1024 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
};

const server = spawn(process.execPath, ['tools/serve.mjs', String(PORT), 'app'], { cwd: root, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
const browser = await chromium.launch();
const results = [];
let failed = 0;

async function open(device, { settings = FAST_SETTINGS, sw = false } = {}) {
  const ctx = await browser.newContext({ ...DEVICES[device], serviceWorkers: sw ? 'allow' : 'block', locale: 'fr-FR' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('erreur : ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console : ' + m.text());
  });
  await page.addInitScript(() => { window.__ldlTimeScale = 8; });
  if (settings) await page.addInitScript((s) => { if (!localStorage.getItem('ldl.settings.v1')) localStorage.setItem('ldl.settings.v1', JSON.stringify(s)); }, settings);
  await page.goto(URL_);
  await page.waitForSelector('#overlay .btn');
  return { ctx, page, errors };
}

async function test(name, fn) {
  if (filter && !name.includes(filter)) return;
  const t0 = Date.now();
  try {
    const note = await fn();
    results.push(`ok    ${name}${note ? ' — ' + note : ''} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  } catch (e) {
    failed++;
    results.push(`ÉCHEC ${name} — ${e.message}`);
  }
  console.log(results[results.length - 1]);
}
const assert = (c, m) => { if (!c) throw new Error(m); };
const saveOf = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('ldl.save.v1') || 'null'));

/** Éléments qui dépassent de l'écran ou cibles tactiles trop petites. */
async function layoutProblems(page) {
  return page.evaluate(() => {
    const out = [];
    const W = innerWidth;
    const H = innerHeight;
    for (const e of document.querySelectorAll('#app button, #overlay button, #hand .card, #dialogue, #choices, #chips')) {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height || e.closest('[hidden]')) continue;
      const st = getComputedStyle(e);
      if (st.visibility === 'hidden' || st.opacity === '0') continue;
      const id = e.id || e.className || e.tagName;
      const scroller = e.closest('#overlay, #choices');
      if (r.left < -1 || r.right > W + 1) out.push(`${id} dépasse en largeur`);
      if (!scroller && (r.top < -1 || r.bottom > H + 1)) out.push(`${id} dépasse en hauteur`);
      if (e.tagName === 'BUTTON' && !e.classList.contains('card') && !e.classList.contains('next-btn') && (r.width < 40 || r.height < 40)) out.push(`${id} trop petit (${Math.round(r.width)}×${Math.round(r.height)})`);
      if (e.classList.contains('card') && e.tagName === 'BUTTON' && (r.width < 40 || r.height < 56)) out.push(`carte trop petite (${Math.round(r.width)}×${Math.round(r.height)})`);
    }
    return [...new Set(out)];
  });
}

// ── 1. Une veillée entière, du premier coup à la porte à l'écran d'après, sur chaque format ──
await Promise.all(Object.keys(DEVICES).map((device) =>
  test(`veillée complète — ${device}`, async () => {
    const { ctx, page, errors } = await open(device);
    const problems = new Set();
    let checks = 0;
    const stats = await runBot(page, {
      seed: device.length * 7 + 3,
      maxSteps: 60000,
      onScreen: async (sc, st) => {
        if (st.steps % 23 === 0 && (sc.handActive || sc.choices.length || sc.ready)) {
          checks++;
          for (const p of await layoutProblems(page)) problems.add(p);
        }
      },
      until: async (sc) => sc.overlay && /1914/.test(sc.heading),
    });
    const save = await saveOf(page);
    await ctx.close();
    assert(!stats.exhausted, 'la partie ne s’est pas terminée');
    assert(save && save.done && save.outcome, 'pas de fin enregistrée');
    assert(!errors.length, errors.slice(0, 3).join(' | '));
    assert(!problems.size, 'mise en page : ' + [...problems].slice(0, 4).join(' ; '));
    return `fin « ${save.outcome} » atteinte, ${stats.lines} répliques, ${stats.cards} cartes, ${stats.choices} choix, ${stats.explores} regards, ${checks} contrôles de mise en page`;
  }),
));

// ── 2. Fermer et rouvrir : la partie reprend où elle en était, à l'identique ──
await test('interruption et reprise (rechargements répétés)', async () => {
  const { ctx, page, errors } = await open('iPhone portrait (390×844)');
  let reloads = 0;
  // On s'arrête toutes les dix à quinze décisions (une veillée en compte près de quatre-vingt-dix).
  for (const more of [9, 15, 14, 16, 12, 10]) {
    await runBot(page, { seed: 11 + more + reloads, maxSteps: 30000, until: (sc, st) => st.cards + st.choices + st.explores + st.knocks >= more && st.steps > 5 && (sc.handActive || sc.choices.length > 0) });
    const before = await saveOf(page);
    const screenBefore = await readScreen(page);
    await page.reload();
    await page.waitForSelector('#overlay .btn');
    reloads++;
    const sc = await readScreen(page);
    assert(sc.overlayButtons.includes('Reprendre la veillée'), 'pas de bouton « Reprendre » après rechargement');
    assert(!sc.overlayButtons.includes('Frapper à la porte'), 'une nouvelle partie est proposée alors qu’une veillée est en cours');
    await page.locator('#overlay .btn', { hasText: 'Reprendre la veillée' }).click();
    await page.waitForFunction(() => document.getElementById('overlay').hidden);
    await page.waitForTimeout(400);
    const after = await saveOf(page);
    assert(after.beat === before.beat && after.s === before.s && after.inputs.length === before.inputs.length, `la sauvegarde a changé à la reprise (${before.beat} → ${after.beat})`);
    const screenAfter = await readScreen(page);
    assert(screenAfter.table === screenBefore.table, 'la table n’est pas revenue dans le même état');
    if (screenBefore.handActive) assert(JSON.stringify(screenAfter.hand.slice().sort()) === JSON.stringify(screenBefore.hand.slice().sort()), 'la main a changé à la reprise');
  }
  await ctx.close();
  assert(!errors.length, errors.slice(0, 3).join(' | '));
  return `${reloads} rechargements, état identique à chaque reprise`;
});

// ── 3. Hors connexion : après un premier chargement, le jeu démarre et se joue sans réseau ──
await test('hors connexion après le premier chargement', async () => {
  const { ctx, page, errors } = await open('iPad portrait (820×1180)', { sw: true });
  await page.waitForFunction(() => navigator.serviceWorker.ready.then(() => true));
  await page.waitForFunction(async () => (await caches.keys()).some((k) => k.startsWith('ldl-')));
  const cached = await page.evaluate(async () => {
    const k = (await caches.keys()).find((x) => x.startsWith('ldl-'));
    return (await (await caches.open(k)).keys()).length;
  });
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForSelector('#overlay .btn');
  const stats = await runBot(page, { seed: 5, maxSteps: 4000, until: (sc, st) => st.cards >= 6 });
  await ctx.setOffline(false);
  await ctx.close();
  assert(stats.cards >= 6, 'le jeu ne se joue pas hors connexion');
  assert(!errors.length, errors.slice(0, 3).join(' | '));
  return `${cached} fichiers en cache, partie lancée et jouée sans réseau`;
});

// ── 4. Aucune requête ne sort du site ──
await test('aucune requête vers l’extérieur', async () => {
  const { ctx, page } = await open('iPhone portrait (390×844)');
  const outside = [];
  page.on('request', (r) => { if (!r.url().startsWith(URL_) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) outside.push(r.url()); });
  await page.reload();
  await page.waitForSelector('#overlay .btn');
  await runBot(page, { seed: 3, maxSteps: 3000, until: (sc, st) => st.cards >= 9 });
  await ctx.close();
  assert(!outside.length, 'requêtes externes : ' + outside.slice(0, 3).join(', '));
  return 'toutes les requêtes restent sur l’origine du jeu';
});

// ── 5. Export, effacement, import ──
await test('export / import de la veillée, effacement volontaire', async () => {
  const { ctx, page, errors } = await open('iPhone portrait (390×844)');
  await runBot(page, { seed: 21, maxSteps: 6000, until: (sc, st) => st.cards >= 12 && sc.handActive });
  const before = await saveOf(page);
  const code = await page.evaluate(async () => {
    const m = await import('./js/platform/storage.js');
    return m.exportCode(JSON.parse(localStorage.getItem('ldl.save.v1')));
  });
  assert(/^LDL1\.[0-9a-f]{8}\./.test(code), 'code d’export mal formé');
  await page.reload();
  await page.waitForSelector('#overlay .btn');
  const click = async (text) => { await page.locator('#overlay .btn', { hasText: text }).first().click(); await page.waitForTimeout(120); };
  await click('Réglages');
  await click('Rallumer les chandelles');
  await click('Continuer');
  await click('Rallumer les chandelles');
  await page.waitForTimeout(300);
  assert((await saveOf(page)) === null, 'la partie n’a pas été effacée');
  let sc = await readScreen(page);
  assert(sc.overlayButtons.includes('Frapper à la porte'), 'le titre ne propose pas de recommencer après effacement');
  await click('Réglages');
  await click('Importer une veillée');
  await page.locator('#overlay textarea').fill('LDL1.00000000.abcdef');
  await click('Importer');
  assert((await saveOf(page)) === null, 'un code invalide a été accepté');
  await page.locator('#overlay textarea').fill(code);
  await click('Importer');
  await page.waitForTimeout(300);
  const after = await saveOf(page);
  assert(after && after.beat === before.beat && after.s === before.s, 'la partie importée diffère de la partie exportée');
  sc = await readScreen(page);
  assert(sc.overlayButtons.includes('Reprendre la veillée'), 'pas de reprise proposée après import');
  await ctx.close();
  assert(!errors.length, errors.slice(0, 3).join(' | '));
  return 'code exporté, partie effacée (double confirmation), code invalide refusé, partie restaurée à l’identique';
});

// ── 6. Réglages d'accessibilité ──
await test('réglages : taille du texte, contraste, effets réduits, sous-titres, confirmation des cartes', async () => {
  const { ctx, page, errors } = await open('iPhone SE (375×667)', { settings: { ...FAST_SETTINGS, textSize: 2, contrast: true, reduceFx: true, captions: true, confirmCard: true } });
  const cls = await page.evaluate(() => document.body.className);
  assert(/t2/.test(cls) && /contrast/.test(cls) && /reduce/.test(cls), 'classes d’accessibilité absentes : ' + cls);
  const problems = new Set();
  let armedSeen = false;
  const stats = await runBot(page, {
    seed: 9,
    maxSteps: 9000,
    onScreen: async (sc, st) => {
      if (st.steps % 17 === 0 && (sc.handActive || sc.choices.length || sc.ready)) for (const p of await layoutProblems(page)) problems.add(p);
      if (sc.handActive && (await page.locator('#hand .card.armed').count())) armedSeen = true;
    },
    until: (sc, st) => st.cards >= 30,
  });
  await ctx.close();
  assert(stats.cards >= 30, 'partie bloquée avec les réglages d’accessibilité');
  assert(armedSeen, 'la confirmation des cartes n’a pas été demandée');
  assert(!problems.size, 'mise en page (très grand texte, petit écran) : ' + [...problems].slice(0, 4).join(' ; '));
  assert(!errors.length, errors.slice(0, 3).join(' | '));
  return 'très grand texte sur petit écran : rien ne déborde ; chaque carte demande confirmation';
});

await browser.close();
server.kill();
console.log('\n' + results.join('\n'));
console.log(failed ? `\n${failed} essai(s) en échec` : `\nTous les essais passent (${results.length}).`);
process.exit(failed ? 1 : 0);
