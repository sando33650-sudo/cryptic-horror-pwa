// Point d'entrée : réglages, sauvegarde, écran-titre, lancement et reprise de la veillée.

import { setLocale, t, applyStatic } from './i18n.js';
import { storage } from './platform/storage.js';
import { pwa } from './platform/pwa.js';
import { Stage } from './ui/stage.js';
import { GameUi } from './ui/game-ui.js';
import { Screens } from './ui/screens.js';
import { Director } from './core/director.js';
import { freshSeed } from './core/rng.js';
import { epilogueKeys } from './core/night.js';
import { AudioEngine } from './audio/engine.js';

export const VERSION = '1.0.0';

const $ = (id) => document.getElementById(id);
const text = setLocale('fr');
applyStatic();

const settings = storage.loadSettings();
const stage = new Stage($('stage'));
const audio = new AudioEngine(settings);

const app = {
  version: VERSION,
  pwa,
  save: null,
  director: null,
  ui: null,
  getSave: () => app.save,
  applySettings() {
    storage.saveSettings(settings);
    const b = document.body.classList;
    b.toggle('t1', settings.textSize === 1);
    b.toggle('t2', settings.textSize === 2);
    b.toggle('contrast', !!settings.contrast);
    b.toggle('reduce', !!settings.reduceFx);
    stage.reduce = !!settings.reduceFx;
    audio.apply();
  },
  importSave(save) {
    app.save = save;
    storage.writeSave(save);
  },
  resetAll() {
    app.save = null;
    storage.clearSave();
  },
};

const screens = new Screens({ settings, audio, text, app });

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** La coda n'existe que le 31 décembre ou le 1ᵉʳ janvier, et jamais le jour même où la veillée s'est achevée. */
function codaOpen(save) {
  if (!save || !save.done) return false;
  const d = new Date();
  const day = (d.getMonth() === 11 && d.getDate() === 31) || (d.getMonth() === 0 && d.getDate() === 1);
  return day && save.notes && save.notes.doneAt !== today();
}

function showTitleScene(save) {
  stage.dawn = !!(save && save.done);
  stage.setPlay(false);
  stage.hidden = {};
  stage.setCam('far', true);
  audio.reset();
  audio.place('title');
  audio.music(null);
}

// ───────────── la partie ─────────────

function refreshTopbar(save) {
  $('btn-box').style.visibility = save.beat.startsWith('pro.') || save.beat === 'epilogue' || save.beat === 'after' ? 'hidden' : 'visible';
}

async function play(save) {
  const ui = new GameUi({ stage, audio, settings, text });
  const director = new Director({
    ui,
    text,
    save: save || undefined,
    seed: save ? undefined : freshSeed(),
    store: {
      write(s) {
        app.save = s;
        storage.writeSave(s);
        refreshTopbar(s);
      },
    },
  });
  app.ui = ui;
  app.director = director;
  screens.hide();
  stage.dawn = false;
  $('topbar').hidden = false;
  if (save) refreshTopbar(save);
  else {
    $('btn-box').style.visibility = 'hidden';
    stage.setCam('black', true);
  }
  let finished = false;
  try {
    await director.run();
    finished = true;
    director.notes.doneAt = today();
    director.persist();
  } catch (e) {
    if (!e || !e.interrupt) {
      console.error(e);
      screens.toast(String((e && e.message) || e));
    }
  } finally {
    ui.abort();
    app.ui = null;
    app.director = null;
    $('topbar').hidden = true;
  }
  return finished;
}

/** Rejoue des passages hors partie (épilogue, coda) avec l'interface du récit. */
async function replay(passages) {
  const ui = new GameUi({ stage, audio, settings, text });
  app.ui = ui;
  screens.hide();
  stage.setCam('black', true);
  audio.place('void');
  $('topbar').hidden = false;
  $('btn-box').style.visibility = 'hidden';
  try {
    for (const lines of passages) await ui.passage(lines, { tu: true, key: 'replay' });
  } catch (e) {
    if (!e || !e.interrupt) console.error(e);
  } finally {
    ui.abort();
    app.ui = null;
    $('topbar').hidden = true;
  }
}

async function openPause() {
  const ui = app.ui;
  if (!ui || ui.paused) return;
  ui.setPaused(true);
  audio.duck(true);
  const d = app.director;
  const boxOk = d && $('btn-box').style.visibility !== 'hidden';
  const a = await screens.pause({ backlog: () => ui.backlog, box: boxOk ? openBoxScreen : null });
  audio.duck(false);
  if (a === 'quit') ui.abort();
  else ui.setPaused(false);
}

function openBoxScreen() {
  const d = app.director;
  const ui = app.ui;
  d.note('lid');
  audio.sfx('box');
  return screens.box({ view: d.view(), names: (seat) => ui.seatName(seat) });
}

async function openBox() {
  const ui = app.ui;
  if (!ui || ui.paused || !app.director) return;
  ui.setPaused(true);
  await openBoxScreen();
  screens.hide();
  ui.setPaused(false);
}

$('btn-menu').addEventListener('click', openPause);
$('btn-box').addEventListener('click', openBox);

// ───────────── vie de la page ─────────────

window.addEventListener('resize', () => stage.resize());
if (window.visualViewport) window.visualViewport.addEventListener('resize', () => stage.resize());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stage.stop();
    audio.background(true);
  } else {
    stage.resize();
    stage.start();
    audio.background(false);
  }
});
// Le son ne peut démarrer que sur un geste : chaque toucher s'assure qu'il est lancé.
// (Pas avant que le joueur ait choisi de jouer avec ou sans le son.)
document.addEventListener('click', () => settings.warned && audio.unlock(), true);
const resumeBtn = $('audio-resume');
audio.onBlocked = (blocked) => {
  resumeBtn.hidden = !blocked;
};
resumeBtn.addEventListener('click', () => audio.unlock());
// Pas de zoom ni de menu contextuel parasites pendant le jeu.
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('contextmenu', (e) => {
  if (!e.target.closest('textarea, input')) e.preventDefault();
});

// ───────────── démarrage ─────────────

async function boot() {
  app.applySettings();
  stage.start();
  pwa.init();
  app.save = await storage.loadSave();
  try {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
  } catch {
    /* polices de secours */
  }
  for (;;) {
    showTitleScene(app.save);
    const a = await screens.title({ save: app.save, coda: codaOpen(app.save) });
    if (a === 'reload') continue;
    if (a === 'start') {
      if (!settings.warned) await screens.warning();
      await play(null);
    } else if (a === 'resume') {
      await play(app.save);
    } else if (a === 'epilogue') {
      const s = JSON.parse(app.save.s);
      await replay(epilogueKeys(s).map((k) => text.passages[k]).filter(Boolean));
    } else if (a === 'coda') {
      await replay([[['@', '', 'music:epilogue']], text.codas[app.save.outcome] || []]);
    }
  }
}

boot();

// Pour les essais automatisés (aucun effet en jeu).
window.__ldl = { app, stage, audio, settings, t };
