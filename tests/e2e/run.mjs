// Essais de bout en bout dans Chromium (émulation tactile, tailles d'iPhone, d'iPad et de Galaxy Tab A9+).
// ⚠️ Ce ne sont PAS des essais sur de vrais appareils ni sur le moteur de Safari (WebKit).
// La Galaxy Tab A9+ (SM-X210) est émulée : même moteur que Chrome pour Android, mais ni son processeur
// graphique, ni Samsung Internet, ni le système Android.
// Usage : node tests/e2e/run.mjs [filtre]     — lance son propre serveur local.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, runBot, readScreen, FAST_SETTINGS } from './bot.mjs';

const PORT = 8137;
const URL_ = `http://localhost:${PORT}/`;
const root = fileURLToPath(new URL('../../', import.meta.url));
const filter = process.argv[2] || '';
const { chromium } = loadPlaywright();

const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 14; SM-X210) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const DEVICES = {
  'iPhone portrait (390×844)': { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true },
  'iPhone paysage (844×390)': { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true },
  'iPhone SE (375×667)': { viewport: { width: 375, height: 667 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  'iPad portrait (820×1180)': { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  'iPad Pro paysage (1366×1024)': { viewport: { width: 1366, height: 1024 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  // Galaxy Tab A9+ : 1920×1200 pixels, soit 1280×800 points CSS (hypothèse : rapport de pixels de 1,5).
  'Galaxy Tab A9+ paysage (1280×800)': { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5, hasTouch: true, isMobile: true, userAgent: ANDROID_UA },
  'Galaxy Tab A9+ portrait (800×1280)': { viewport: { width: 800, height: 1280 }, deviceScaleFactor: 1.5, hasTouch: true, isMobile: true, userAgent: ANDROID_UA },
  // la même tablette dans le navigateur, barres visibles (hauteur utile réduite)
  'Galaxy Tab A9+ navigateur (1280×690)': { viewport: { width: 1280, height: 690 }, deviceScaleFactor: 1.5, hasTouch: true, isMobile: true, userAgent: ANDROID_UA },
};

const server = spawn(process.execPath, ['tools/serve.mjs', String(PORT), 'app'], { cwd: root, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
const browser = await chromium.launch();
const results = [];
let failed = 0;
let finishedSave = null; // une veillée achevée, réutilisée pour les essais d'après-partie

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

/** Une sauvegarde prise en cours de veillée (au début d'une étape donnée), jouée sans écran. */
async function headlessSaveAt(beat, nth = 2) {
  const [{ default: fr }, { Director }, { headlessUi, strategy }] = await Promise.all([
    import('../../app/js/locales/fr/index.js'),
    import('../../app/js/core/director.js'),
    import('../helpers/headless.mjs'),
  ]);
  let found = null;
  let n = 0;
  const g = new Director({
    ui: headlessUi({ seed: 22, policy: strategy({ mode: 'random' }) }),
    text: fr,
    store: { write(sv) { if (!found && sv.beat === beat && ++n >= nth) found = JSON.parse(JSON.stringify(sv)); } },
    seed: 3,
  });
  await g.run();
  return found;
}

/** Une veillée jouée sans écran par le moteur du jeu, pour disposer d'une sauvegarde achevée. */
async function headlessNight() {
  const [{ default: fr }, { Director }, { headlessUi }] = await Promise.all([
    import('../../app/js/locales/fr/index.js'),
    import('../../app/js/core/director.js'),
    import('../helpers/headless.mjs'),
  ]);
  let last = null;
  const g = new Director({ ui: headlessUi({ seed: 5 }), text: fr, store: { write: (sv) => (last = JSON.parse(JSON.stringify(sv))) }, seed: 77 });
  await g.run();
  return last;
}
const saveOf = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('ldl.save.v1') || 'null'));

/** Éléments qui dépassent de l'écran ou cibles tactiles trop petites. */
async function layoutProblems(page) {
  return page.evaluate(() => {
    const out = [];
    const W = innerWidth;
    const H = innerHeight;
    for (const e of document.querySelectorAll('#app button, #overlay button, #hand .card, #dialogue, #choices, #chips, #hand, #hint, #topbar')) {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height || e.closest('[hidden]')) continue;
      const st = getComputedStyle(e);
      if (st.visibility === 'hidden' || st.opacity === '0') continue;
      const id = e.id || e.className || e.tagName;
      // Le contenu d'une zone défilante peut dépasser ; la zone elle-même (#choices compris) doit tenir à l'écran.
      const scroller = e.closest('#overlay') || (e.id !== 'choices' && e.closest('#choices'));
      if (r.left < -1 || r.right > W + 1) out.push(`${id} dépasse en largeur`);
      if (!scroller && (r.top < -1 || r.bottom > H + 1)) out.push(`${id} dépasse en hauteur`);
      if (e.tagName === 'BUTTON' && !e.classList.contains('card') && !e.classList.contains('next-btn') && (r.width < 40 || r.height < 40)) out.push(`${id} trop petit (${Math.round(r.width)}×${Math.round(r.height)})`);
      if (e.classList.contains('card') && e.tagName === 'BUTTON' && (r.width < 40 || r.height < 56)) out.push(`carte trop petite (${Math.round(r.width)}×${Math.round(r.height)})`);
    }
    return [...new Set(out)];
  });
}

/** Les marques de la dernière donne doivent être réellement lisibles : dans l'écran, non rognées, non recouvertes entre elles. */
async function hiddenMarks(page) {
  return page.evaluate(() => {
    const out = [];
    const marks = [...document.querySelectorAll('#hand .card .paths i')];
    if (!marks.length) out.push('aucune marque sur les cartes');
    const rects = [];
    for (const m of marks) {
      const r = m.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) out.push('marque sans taille');
      if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight) out.push('marque hors de l’écran');
      if (parseFloat(getComputedStyle(m).fontSize) < 11) out.push('marque trop petite');
      for (let a = m.parentElement; a && a !== document.body; a = a.parentElement) {
        const st = getComputedStyle(a);
        if (st.overflowX === 'visible' && st.overflowY === 'visible') continue;
        const ar = a.getBoundingClientRect();
        if (r.left < ar.left - 1 || r.right > ar.right + 1 || r.top < ar.top - 1 || r.bottom > ar.bottom + 1) out.push('marque rognée par ' + (a.id || a.className));
      }
      const card = m.closest('.card');
      for (const o of rects) {
        if (o.card !== card && r.left < o.r.right - 1 && r.right > o.r.left + 1 && r.top < o.r.bottom - 1 && r.bottom > o.r.top + 1) out.push('marques de deux cartes qui se recouvrent');
      }
      rects.push({ r, card });
    }
    const top = document.getElementById('topbar').getBoundingClientRect();
    if (rects.some((o) => o.r.top < top.bottom)) out.push('marque sous la barre du haut');
    return [...new Set(out)];
  });
}

// ── 1. Une veillée entière, du premier coup à la porte à l'écran d'après, sur chaque format ──
await Promise.all(Object.keys(DEVICES).map((device) =>
  test(`veillée complète — ${device}`, async () => {
    const { ctx, page, errors } = await open(device);
    const problems = new Set();
    let checks = 0;
    let finalMarks = false;
    const stats = await runBot(page, {
      seed: device.length * 7 + 3,
      maxSteps: 60000,
      onScreen: async (sc, st) => {
        // À minuit, chaque carte jouable porte ses marques : on vérifie alors la mise en page à chaque coup.
        if (sc.handActive && sc.paths) {
          if (!finalMarks) {
            for (const p of await layoutProblems(page)) problems.add(p);
            for (const p of await hiddenMarks(page)) problems.add(p);
          }
          finalMarks = true;
        }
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
    assert(finalMarks, 'les marques de la dernière donne n’ont pas été affichées');
    finishedSave = finishedSave || save;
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
    // La reprise redonne les répliques dites depuis la dernière décision : on les laisse passer (sans rien décider)
    // jusqu'à retrouver la décision qui attendait avant la fermeture.
    await runBot(page, { seed: 1, maxSteps: 600, title: 'stop', until: (sc) => sc.handActive || sc.choices.length > 0 || sc.knock });
    const after = await saveOf(page);
    assert(after.beat === before.beat && after.s === before.s && after.inputs.length === before.inputs.length, `la sauvegarde a changé à la reprise (${before.beat} → ${after.beat})`);
    const screenAfter = await readScreen(page);
    assert(screenAfter.table === screenBefore.table, `la table n’est pas revenue dans le même état (${before.beat})`);
    assert(screenAfter.handActive === screenBefore.handActive, `la décision en attente n’est pas la même (${before.beat})`);
    if (screenBefore.handActive) {
      assert(JSON.stringify(screenAfter.hand.slice().sort()) === JSON.stringify(screenBefore.hand.slice().sort()), `la main a changé à la reprise (${before.beat} : ${screenBefore.hand} → ${screenAfter.hand})`);
      assert(JSON.stringify(screenAfter.legal.slice().sort()) === JSON.stringify(screenBefore.legal.slice().sort()), `les cartes jouables ont changé à la reprise (${before.beat})`);
    } else assert(JSON.stringify(screenAfter.choices.map((c) => c.text)) === JSON.stringify(screenBefore.choices.map((c) => c.text)), `les choix proposés ont changé à la reprise (${before.beat})`);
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
  // La taille doit réellement changer à l'écran (et pas seulement la classe) : on mesure les trois réglages.
  const sizes = await page.evaluate(() => {
    const b = document.body;
    const out = [];
    for (const c of ['', 't1', 't2']) {
      b.classList.remove('t1', 't2');
      if (c) b.classList.add(c);
      out.push(parseFloat(getComputedStyle(b).fontSize));
    }
    b.classList.remove('t1');
    b.classList.add('t2');
    return out;
  });
  assert(sizes[1] > sizes[0] * 1.08 && sizes[2] > sizes[1] * 1.08, 'la taille du texte ne change pas : ' + sizes.join(' / '));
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
  return `texte mesuré ${sizes.map((x) => x.toFixed(1)).join(' → ')} px ; très grand texte sur petit écran : rien ne déborde ; chaque carte demande confirmation`;
});

// ── 7. Après la veillée : l'écran d'après, la date (simulée) qui ouvre ou non la suite ──
await test('après la veillée : écran d’après, date simulée', async () => {
  if (!finishedSave) finishedSave = await headlessNight(); // essai lancé seul : veillée achevée fabriquée sans écran
  const openAt = async (iso, doneAt) => {
    const ctx = await browser.newContext({ ...DEVICES['iPhone portrait (390×844)'], serviceWorkers: 'block', locale: 'fr-FR' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.clock.setFixedTime(new Date(iso));
    const save = { ...finishedSave, notes: { ...(finishedSave.notes || {}), doneAt } };
    await page.addInitScript(([sv, st]) => {
      localStorage.setItem('ldl.settings.v1', JSON.stringify(st));
      localStorage.setItem('ldl.save.v1', JSON.stringify(sv));
    }, [save, FAST_SETTINGS]);
    await page.goto(URL_);
    await page.waitForSelector('#overlay .btn');
    const sc = await readScreen(page);
    return { ctx, page, sc, errors };
  };
  const coda = (sc) => sc.overlayButtons.includes('Un an après');
  // un jour ordinaire : pas de suite, pas de nouvelle partie proposée
  let r = await openAt('2027-06-15T21:00:00', '2027-03-02');
  assert(/1914/.test(r.sc.heading), 'l’écran d’après n’est pas affiché');
  assert(!coda(r.sc), 'la suite est proposée un jour ordinaire');
  assert(!r.sc.overlayButtons.includes('Frapper à la porte') && !r.sc.overlayButtons.includes('Reprendre la veillée'), 'une partie est proposée après la fin');
  assert(r.sc.overlayButtons.includes('Relire les dits') && r.sc.overlayButtons.includes('Revoir l’épilogue'), 'boutons d’après-partie absents');
  // « À propos » nomme ses sources seulement une fois la veillée achevée
  await r.page.locator('#overlay .btn', { hasText: 'À propos' }).click();
  await r.page.waitForTimeout(150);
  assert(await r.page.locator('#overlay', { hasText: 'Le Braz' }).count(), 'les sources ne sont pas nommées après la fin');
  await r.ctx.close();
  // un 31 décembre, veillée achevée des mois plus tôt : la suite s'ouvre et se déroule sans erreur
  r = await openAt('2027-12-31T21:00:00', '2027-03-02');
  assert(coda(r.sc), 'la suite n’est pas proposée le 31 décembre');
  await r.page.locator('#overlay .btn', { hasText: 'Un an après' }).click();
  const stats = await runBot(r.page, { seed: 4, maxSteps: 4000, title: 'stop', until: (sc, st) => sc.overlay && st.steps > 3 });
  assert(stats.lines + stats.cartons >= 3, 'la suite ne s’est pas déroulée');
  assert(!r.errors.length, r.errors.slice(0, 2).join(' | '));
  await r.ctx.close();
  // veillée achevée le 31 décembre : rien le lendemain 1ᵉʳ janvier (même nuit), mais un an plus tard oui
  r = await openAt('2028-01-01T10:00:00', '2027-12-31');
  assert(!coda(r.sc), 'la suite s’ouvre dès le lendemain de la veillée');
  await r.ctx.close();
  r = await openAt('2028-12-31T22:00:00', '2027-12-31');
  assert(coda(r.sc), 'la suite ne s’ouvre pas un an plus tard');
  await r.ctx.close();
  return 'écran d’après correct ; suite fermée un jour ordinaire et la nuit même, ouverte à la date voulue ; déroulée sans erreur';
});

// ── 8. Avant la veillée : « À propos » ne dit rien de trop ; une sauvegarde abîmée ne bloque pas le démarrage ──
await test('démarrage : à propos discret, sauvegarde abîmée ignorée, IndexedDB muette', async () => {
  const { ctx, page, errors } = await open('iPhone portrait (390×844)');
  await page.locator('#overlay .btn', { hasText: 'À propos' }).click();
  await page.waitForTimeout(150);
  assert(!(await page.locator('#overlay', { hasText: 'Le Braz' }).count()), 'les sources sont nommées avant la veillée');
  await ctx.close();
  // sauvegarde tronquée ou incohérente : le titre s'affiche et propose une nouvelle veillée
  for (const bad of ['{"app":"la-derniere-levee","v":1,"beat":"donne.open","s":"{}","rng":1,"inputs":[]}', '{"app":"la-derniere-levee","v":1,"beat":"x","s":"pas du json","rng":1,"inputs":[]}', 'n’importe quoi']) {
    const c2 = await browser.newContext({ ...DEVICES['iPhone portrait (390×844)'], serviceWorkers: 'block', locale: 'fr-FR' });
    const p2 = await c2.newPage();
    await p2.addInitScript(([b, st]) => {
      localStorage.setItem('ldl.settings.v1', JSON.stringify(st));
      localStorage.setItem('ldl.save.v1', b);
    }, [bad, FAST_SETTINGS]);
    await p2.goto(URL_);
    await p2.waitForSelector('#overlay .btn');
    const sc = await readScreen(p2);
    assert(sc.overlayButtons.includes('Frapper à la porte'), 'une sauvegarde abîmée n’a pas été écartée');
    await c2.close();
  }
  // IndexedDB qui ne répond jamais : le titre doit quand même apparaître (délai de garde)
  const c3 = await browser.newContext({ ...DEVICES['iPhone portrait (390×844)'], serviceWorkers: 'block', locale: 'fr-FR' });
  const p3 = await c3.newPage();
  await p3.addInitScript((st) => {
    localStorage.setItem('ldl.settings.v1', JSON.stringify(st));
    Object.defineProperty(window, 'indexedDB', { value: { open: () => ({}) } }); // une demande qui n'aboutit jamais
  }, FAST_SETTINGS);
  const t0 = Date.now();
  await p3.goto(URL_);
  await p3.waitForSelector('#overlay .btn', { timeout: 8000 });
  const waited = Date.now() - t0;
  const stats = await runBot(p3, { seed: 2, maxSteps: 3000, until: (sc, st) => st.cards >= 3 });
  await c3.close();
  assert(stats.cards >= 3, 'le jeu ne se joue pas sans IndexedDB');
  assert(!errors.length, errors.slice(0, 3).join(' | '));
  return `sources tues avant la fin ; 3 sauvegardes abîmées écartées ; titre affiché en ${(waited / 1000).toFixed(1)} s sans réponse d’IndexedDB`;
});

// ── 9. Effacer puis fermer aussitôt : la veillée effacée ne revient pas par la copie de secours ──
await test('effacement : la copie de secours ne ressuscite pas la veillée', async () => {
  const { ctx, page, errors } = await open('iPhone portrait (390×844)');
  await runBot(page, { seed: 31, maxSteps: 6000, until: (sc, st) => st.cards >= 8 && sc.handActive });
  await page.waitForTimeout(700); // la copie IndexedDB est écrite un peu après
  const copy = () => page.evaluate(() => new Promise((res) => {
    const r = indexedDB.open('la-derniere-levee', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => {
      const g = r.result.transaction('kv').objectStore('kv').get('ldl.save.v1');
      g.onsuccess = () => { r.result.close(); res(g.result ? JSON.parse(g.result).beat : null); };
      g.onerror = () => res('erreur');
    };
    r.onerror = () => res('erreur');
  }));
  assert(await copy(), 'la copie de secours n’a pas été écrite');
  // localStorage purgé (comme le fait parfois le système) : la partie revient par la copie
  await page.evaluate(() => localStorage.removeItem('ldl.save.v1'));
  await page.reload();
  await page.waitForSelector('#overlay .btn');
  let sc = await readScreen(page);
  assert(sc.overlayButtons.includes('Reprendre la veillée'), 'la copie de secours n’a pas restauré la partie');
  // effacement volontaire, puis rechargement immédiat
  const click = async (text) => { await page.locator('#overlay .btn', { hasText: text }).first().click(); await page.waitForTimeout(120); };
  await click('Réglages');
  await click('Rallumer les chandelles');
  await click('Continuer');
  await click('Rallumer les chandelles');
  await page.reload();
  await page.waitForSelector('#overlay .btn');
  sc = await readScreen(page);
  assert(sc.overlayButtons.includes('Frapper à la porte'), 'la veillée effacée est revenue');
  assert((await copy()) === null, 'la copie de secours n’a pas été effacée');
  await ctx.close();
  assert(!errors.length, errors.slice(0, 3).join(' | '));
  return 'copie écrite, restauration après purge, effacement définitif des deux copies';
});

// ── Android : geste Retour, écran d'installation, manifeste ──
await test('Android (émulé) : geste Retour, consignes d’installation, manifeste', async () => {
  const save = await headlessSaveAt('donne.play');
  assert(save, 'pas de sauvegarde en cours de donne');
  const ctx = await browser.newContext({ ...DEVICES['Galaxy Tab A9+ paysage (1280×800)'], serviceWorkers: 'block', locale: 'fr-FR' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('erreur : ' + e.message));
  await page.addInitScript(() => { window.__ldlTimeScale = 8; });
  await page.addInitScript(([sv, st]) => {
    try {
      if (!localStorage.getItem('ldl.settings.v1')) localStorage.setItem('ldl.settings.v1', JSON.stringify(st));
      if (!localStorage.getItem('ldl.save.v1')) localStorage.setItem('ldl.save.v1', JSON.stringify(sv));
    } catch {
      /* page vide (hors du jeu) : pas de stockage */
    }
  }, [save, FAST_SETTINGS]);
  await page.goto(URL_);
  await page.waitForSelector('#overlay .btn');
  // l'écran d'installation donne les consignes de Chrome pour Android
  await page.locator('#overlay .btn', { hasText: 'Installer sur l’appareil' }).click();
  await page.waitForTimeout(150);
  const install = await page.locator('#overlay').innerText();
  assert(/Dans Chrome/.test(install) && /écran d’accueil/.test(install), 'consignes d’installation Android absentes');
  assert(!/Safari/.test(install), 'l’écran d’installation parle de Safari sur Android');
  // Retour referme l'écran d'installation (le toucher précédent a armé le geste)
  await page.goBack();
  await page.waitForTimeout(200);
  let sc = await readScreen(page);
  assert(sc.overlayButtons.includes('Reprendre la veillée'), 'Retour n’a pas ramené à l’écran-titre');
  // en jeu : Retour ouvre la pause au lieu de quitter
  await page.locator('#overlay .btn', { hasText: 'Reprendre la veillée' }).click();
  await runBot(page, { seed: 4, maxSteps: 3000, title: 'stop', until: (s) => s.handActive });
  await page.touchscreen.tap(640, 300);
  await page.goBack();
  await page.waitForTimeout(250);
  sc = await readScreen(page);
  assert(sc.overlayButtons.includes('Revenir à la table'), 'Retour n’a pas ouvert la pause');
  assert(page.url().startsWith(URL_), 'Retour a quitté le jeu');
  // un toucher, puis Retour : la pause se referme, la donne reprend
  await page.touchscreen.tap(640, 40);
  await page.goBack();
  await page.waitForTimeout(250);
  sc = await readScreen(page);
  assert(!sc.overlayButtons.length && sc.handActive, 'Retour n’a pas refermé la pause');
  // la touche Échap fait de même (tablette avec clavier)
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  sc = await readScreen(page);
  assert(sc.overlayButtons.includes('Revenir à la table'), 'Échap n’a pas ouvert la pause');
  await page.locator('#overlay .btn', { hasText: 'Revenir à la table' }).click();
  // deux Retours de suite, sans toucher l'écran : le second quitte (le joueur n'est jamais retenu)
  await page.touchscreen.tap(640, 300);
  await page.goBack();
  await page.waitForTimeout(200);
  await page.goBack().catch(() => null);
  await page.waitForTimeout(200);
  assert(!page.url().startsWith(URL_), 'un second Retour immédiat ne quitte pas le jeu');
  // la partie est intacte au retour
  await page.goto(URL_);
  await page.waitForSelector('#overlay .btn');
  sc = await readScreen(page);
  assert(sc.overlayButtons.includes('Reprendre la veillée'), 'la partie n’a pas survécu à la sortie par Retour');
  // manifeste : plein écran sur Android, icône masquable, captures pour la fenêtre d'installation
  const man = await page.evaluate(async () => (await fetch('manifest.webmanifest')).json());
  assert(man.display === 'standalone' && man.display_override.includes('fullscreen'), 'modes d’affichage du manifeste');
  assert(man.icons.some((i) => i.purpose === 'maskable' && i.sizes === '512x512'), 'icône masquable absente');
  for (const f of [...man.icons, ...(man.screenshots || [])]) {
    const ok = await page.evaluate(async (src) => (await fetch(src)).ok, f.src);
    assert(ok, 'fichier du manifeste introuvable : ' + f.src);
  }
  await ctx.close();
  assert(!errors.length, errors.slice(0, 3).join(' | '));
  return `Retour : écran refermé, pause ouverte puis refermée, second Retour = sortie, partie intacte ; manifeste (${man.icons.length} icônes, ${(man.screenshots || []).length} captures)`;
});

await browser.close();
server.kill();
console.log('\n' + results.join('\n'));
console.log(failed ? `\n${failed} essai(s) en échec` : `\nTous les essais passent (${results.length}).`);
process.exit(failed ? 1 : 0);
