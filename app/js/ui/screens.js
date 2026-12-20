// Les écrans hors récit : titre, avertissement, réglages, pause, boîte du jeu, relecture, à propos.
// Chaque écran est une fonction asynchrone : elle s'affiche, attend un geste, rend sa réponse.

import { t, html, typo, esc } from '../i18n.js';
import { storage, exportCode, importCode } from '../platform/storage.js';
import { QUESTIONS, NOTCHES } from '../core/night.js';
import { device } from '../platform/device.js';

// Ce qui se trouve sous un écran plein (rendu inerte tant que l'écran est ouvert).
const UNDER = ['topbar', 'table', 'bottom', 'carton'];

const el = (tag, cls, inner) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (inner != null) e.innerHTML = inner;
  return e;
};

export class Screens {
  /**
   * @param {object} o
   * @param {object} o.settings  réglages (modifiés sur place)
   * @param {object} o.audio     moteur audio
   * @param {object} o.text      textes de la langue
   * @param {object} o.app       { applySettings(), version, pwa, getSave(), importSave(save), resetAll() }
   */
  constructor({ settings, audio, text, app }) {
    this.set = settings;
    this.audio = audio;
    this.text = text;
    this.app = app;
    this.ov = document.getElementById('overlay');
    this.toastEl = null;
  }

  // ───────────── outils ─────────────

  show(builder, clear = false) {
    return new Promise((resolve) => {
      const ov = this.ov;
      if (ov.hidden) {
        // Ce qui est sous l'écran ne doit plus recevoir ni le toucher ni le lecteur d'écran.
        const a = document.activeElement;
        this.backTo = a && a !== document.body ? a : null;
        for (const id of UNDER) document.getElementById(id)?.toggleAttribute('inert', true);
      }
      ov.innerHTML = '';
      ov.classList.toggle('clear', clear);
      const root = el('div', 'screen' + (clear ? ' title-screen' : ''));
      builder(root, resolve);
      ov.appendChild(root);
      ov.hidden = false;
      ov.scrollTop = 0;
      const head = root.querySelector('h1, h2');
      if (head) {
        head.tabIndex = -1;
        head.focus({ preventScroll: true });
      }
    });
  }

  hide() {
    this.ov.hidden = true;
    this.ov.innerHTML = '';
    for (const id of UNDER) document.getElementById(id)?.removeAttribute('inert');
    const back = this.backTo;
    this.backTo = null;
    if (back && back.isConnected && !back.closest('[hidden]')) {
      try {
        back.focus({ preventScroll: true });
      } catch {
        /* rien */
      }
    }
  }

  btn(root, key, cls, onClick, raw = false) {
    const b = el('button', 'btn' + (cls ? ' ' + cls : ''));
    b.type = 'button';
    b.innerHTML = raw ? key : html(t(key));
    // le geste « Retour » d'Android et la touche Échap activent ce bouton-là
    if (key === 'back' || key === 'cancel' || key === 'close' || key === 'pause.resume') b.dataset.back = '1';
    b.addEventListener('click', onClick);
    root.appendChild(b);
    return b;
  }

  para(root, text, cls) {
    const p = el('p', cls, html(text));
    root.appendChild(p);
    return p;
  }

  toast(text) {
    if (!this.toastEl) {
      this.toastEl = el('div', 'toast');
      this.toastEl.setAttribute('role', 'status');
      document.body.appendChild(this.toastEl);
    }
    const e = this.toastEl;
    e.textContent = typo(text);
    e.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => e.classList.remove('show'), 2600);
  }

  confirm(message, yesKey = 'yes', danger = false) {
    return this.show((root, done) => {
      this.para(root, message, 'center');
      this.btn(root, 'cancel', 'primary', () => done(false));
      this.btn(root, yesKey, danger ? 'danger' : '', () => done(true));
    });
  }

  // ───────────── titre ─────────────

  /** @returns {'start'|'resume'|'epilogue'|'coda'} */
  async title({ save, coda }) {
    const done = !!(save && save.done);
    for (;;) {
      const now = new Date();
      const tonight = now.getMonth() === 11 && now.getDate() === 31;
      const a = await this.show((root, res) => {
        const head = el('div', 'title-head');
        const menu = el('div', 'title-menu');
        const links = el('div', 'title-links');
        root.append(head, el('div', 'spacer'), menu);
        if (done) {
          head.appendChild(el('h1', '', html(t('after.title'))));
          head.appendChild(el('div', 'title-rule'));
          const ep = this.text.epitaphs[save.outcome];
          if (ep) this.para(head, ep, 'epitaph');
          if (coda) this.btn(menu, 'after.coda', 'primary', () => res('coda'));
          this.btn(menu, 'after.reread', coda ? '' : 'primary', () => res('reread'));
          this.btn(menu, 'after.epilogue', '', () => res('epilogue'));
          this.btn(links, 'after.breton', 'quiet', () => res('breton'));
        } else {
          head.appendChild(el('h1', '', html(t('app.title'))));
          head.appendChild(el('div', 'title-rule'));
          this.para(head, t('app.subtitle'), 'sub');
          if (tonight) this.para(head, t('title.tonight'), 'sub');
          if (save) this.btn(menu, 'title.resume', 'primary', () => res('resume'));
          else this.btn(menu, 'title.start', 'primary', () => res('start'));
        }
        this.btn(links, 'title.settings', 'quiet', () => res('settings'));
        if (!this.app.pwa.standalone) this.btn(links, 'title.install', 'quiet', () => res('install'));
        this.btn(links, 'title.about', 'quiet', () => res('about'));
        menu.appendChild(links);
        this.para(menu, done ? t('after.thanks') : t('title.headphones'), 'small center');
      }, true);
      if (a === 'settings') {
        const r = await this.settings({ inGame: false });
        if (r === 'changed') return 'reload';
      } else if (a === 'install') await this.install();
      else if (a === 'about') await this.about();
      else if (a === 'reread') await this.reread(save);
      else if (a === 'breton') await this.breton();
      else {
        this.hide();
        return a;
      }
    }
  }

  // ───────────── avertissement et choix du son ─────────────

  async warning() {
    await this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('warn.title'))));
      for (const p of t('warn.body')) this.para(root, p);
      this.btn(root, 'warn.ok', 'primary', () => done());
    });
    const sound = await this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('warn.sound.title'))));
      this.para(root, t('warn.sound.body'));
      this.btn(root, 'warn.sound.test', '', () => {
        this.set.sound = true;
        this.app.applySettings();
        this.audio.unlock().then(() => this.audio.testFire());
      });
      this.slider(root, 'set.vol.master', 'master');
      this.btn(root, 'warn.sound.on', 'primary', () => {
        this.set.sound = true;
        this.audio.unlock(); // dans le geste même : c'est ce qu'exige Safari pour autoriser le son
        done(true);
      });
      this.btn(root, 'warn.sound.off', '', () => done(false));
    });
    this.audio.stopTest();
    this.set.sound = sound;
    this.set.warned = true;
    this.app.applySettings();
    if (sound) this.audio.unlock();
    this.hide();
  }

  // ───────────── réglages ─────────────

  row(root, label) {
    const r = el('div', 'row');
    const l = el('label', '', html(label));
    r.appendChild(l);
    root.appendChild(r);
    return { r, l };
  }

  slider(root, key, vol) {
    const { r, l } = this.row(root, t(key));
    const i = el('input');
    i.type = 'range';
    i.min = '0';
    i.max = '1';
    i.step = '0.05';
    i.value = String(this.set.vol[vol]);
    i.id = 'vol-' + vol;
    l.htmlFor = i.id;
    i.addEventListener('input', () => {
      this.set.vol[vol] = Number(i.value);
      this.app.applySettings();
    });
    r.appendChild(i);
  }

  toggle(root, key, prop, after) {
    const { r, l } = this.row(root, t(key));
    const b = el('button', 'switch');
    b.type = 'button';
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-checked', String(!!this.set[prop]));
    l.id = 'lab-' + prop;
    b.setAttribute('aria-labelledby', l.id);
    b.addEventListener('click', () => {
      this.set[prop] = !this.set[prop];
      b.setAttribute('aria-checked', String(this.set[prop]));
      this.app.applySettings();
      if (after) after(this.set[prop]);
    });
    r.appendChild(b);
  }

  seg(root, key, prop, n) {
    const { r } = this.row(root, t(key));
    const g = el('div', 'seg');
    g.setAttribute('role', 'group');
    g.setAttribute('aria-label', t(key));
    for (let v = 0; v < n; v++) {
      const b = el('button', '', html(t(`${key}.${v}`)));
      b.type = 'button';
      b.setAttribute('aria-pressed', String(this.set[prop] === v));
      b.addEventListener('click', () => {
        this.set[prop] = v;
        for (const o of g.children) o.setAttribute('aria-pressed', String(o === b));
        this.app.applySettings();
      });
      g.appendChild(b);
    }
    r.appendChild(g);
  }

  /** @returns {'back'|'changed'} « changed » : la partie de l'appareil a été remplacée ou effacée. */
  async settings({ inGame }) {
    let persisted = null;
    storage.persist().then((p) => {
      persisted = p;
      const n = this.ov.querySelector('[data-storage]');
      if (n) n.textContent = typo(t(!storage.available() ? 'set.storage.none' : p ? 'set.storage.persisted' : 'set.storage.volatile'));
    });
    for (;;) {
      const a = await this.show((root, res) => {
        root.appendChild(el('h2', '', html(t('set.title'))));
        root.appendChild(el('h3', '', html(t('set.sound'))));
        this.toggle(root, 'set.sound', 'sound', (on) => {
          if (on) this.audio.unlock();
        });
        this.slider(root, 'set.vol.master', 'master');
        this.slider(root, 'set.vol.music', 'music');
        this.slider(root, 'set.vol.ambience', 'ambience');
        this.slider(root, 'set.vol.sfx', 'sfx');
        this.toggle(root, 'set.captions', 'captions');
        this.toggle(root, 'set.silentSwitch', 'silentSwitch');
        root.appendChild(el('h3', '', html(t('set.reading'))));
        this.seg(root, 'set.textSize', 'textSize', 3);
        this.seg(root, 'set.textSpeed', 'textSpeed', 3);
        this.seg(root, 'set.pace', 'pace', 2);
        this.toggle(root, 'set.confirmCard', 'confirmCard');
        root.appendChild(el('h3', '', html(t('set.visual'))));
        this.toggle(root, 'set.reduceFx', 'reduceFx');
        if (device.canVibrate) this.toggle(root, 'set.haptics', 'haptics');
        this.toggle(root, 'set.contrast', 'contrast');
        root.appendChild(el('h3', '', html(t('set.save'))));
        const st = this.para(root, t(!storage.available() ? 'set.storage.none' : persisted ? 'set.storage.persisted' : 'set.storage.volatile'), 'small');
        st.dataset.storage = '1';
        if (this.app.getSave()) this.btn(root, 'set.export', '', () => res('export'));
        if (!inGame) {
          this.btn(root, 'set.import', '', () => res('import'));
          if (this.app.getSave()) {
            this.para(root, t('set.reset.help'), 'small');
            this.btn(root, 'set.reset', 'danger', () => res('reset'));
          }
          if (this.app.pwa.updateReady) {
            this.para(root, t('set.update'), 'small');
            this.btn(root, 'set.update.do', '', () => res('update'));
          }
        }
        this.para(root, t('set.version', { v: this.app.version }), 'small center');
        this.btn(root, 'back', 'primary', () => res('back'));
      });
      if (a === 'back') return 'back';
      if (a === 'export') await this.exportScreen();
      else if (a === 'import') {
        if (await this.importScreen()) return 'changed';
      } else if (a === 'reset') {
        if ((await this.confirm(t('set.reset.confirm1'), 'continue', true)) && (await this.confirm(t('set.reset.confirm2'), 'set.reset', true))) {
          this.app.resetAll();
          this.toast(t('set.reset.done'));
          return 'changed';
        }
      } else if (a === 'update') {
        this.app.pwa.applyUpdate();
        return 'back';
      }
    }
  }

  exportScreen() {
    const code = exportCode(this.app.getSave());
    return this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('set.export'))));
      this.para(root, t('set.export.help'), 'small');
      const ta = el('textarea', 'code');
      ta.readOnly = true;
      ta.value = code;
      ta.setAttribute('aria-label', t('set.export'));
      root.appendChild(ta);
      this.btn(root, 'set.export.copy', 'primary', async () => {
        let ok = false;
        try {
          await navigator.clipboard.writeText(code);
          ok = true;
        } catch {
          // Repli (anciens Safari) : sélection explicite, puis copie.
          ta.focus();
          ta.select();
          try {
            ta.setSelectionRange(0, code.length);
            ok = document.execCommand('copy');
          } catch {
            ok = false;
          }
        }
        this.toast(t(ok ? 'set.export.copied' : 'set.export.manual'));
      });
      this.btn(root, 'set.export.share', '', async () => {
        const file = new File([code], 'la-derniere-levee.txt', { type: 'text/plain' });
        try {
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file] });
            return;
          }
        } catch (e) {
          if (e && e.name === 'AbortError') return; // partage annulé par le joueur
          // toute autre erreur : on retombe sur le téléchargement
        }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(file);
        a.download = file.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      });
      this.btn(root, 'back', '', () => done());
    });
  }

  async importScreen() {
    for (;;) {
      const code = await this.show((root, done) => {
        root.appendChild(el('h2', '', html(t('set.import'))));
        this.para(root, t('set.import.help'), 'small');
        const ta = el('textarea', 'code');
        ta.setAttribute('aria-label', t('set.import'));
        ta.autocapitalize = 'off';
        ta.spellcheck = false;
        // iOS : au départ du clavier, la page peut rester décalée.
        ta.addEventListener('blur', () => window.scrollTo(0, 0));
        root.appendChild(ta);
        this.btn(root, 'set.import.do', 'primary', () => done(ta.value));
        this.btn(root, 'back', '', () => done(null));
      });
      if (code == null) return false;
      const save = importCode(code);
      if (!save) {
        this.toast(t('set.import.bad'));
        continue;
      }
      if (this.app.getSave() && !(await this.confirm(t('set.import.confirm'), 'set.import.do', true))) return false;
      const ok = this.app.importSave(save);
      this.toast(t(ok === false ? 'save.failed' : 'set.import.ok'));
      return true;
    }
  }

  // ───────────── pause ─────────────

  /** @returns {'resume'|'quit'} */
  async pause({ backlog, box }) {
    for (;;) {
      const a = await this.show((root, res) => {
        root.appendChild(el('h2', '', html(t('pause.title'))));
        this.para(root, t('pause.saved'), 'small center');
        this.btn(root, 'pause.resume', 'primary', () => res('resume'));
        this.btn(root, 'pause.backlog', '', () => res('backlog'));
        if (box) this.btn(root, 'pause.rules', '', () => res('box'));
        this.btn(root, 'pause.settings', '', () => res('settings'));
        this.btn(root, 'pause.quit', 'quiet', () => res('quit'));
      });
      if (a === 'backlog') await this.backlog(backlog());
      else if (a === 'box') await box();
      else if (a === 'settings') await this.settings({ inGame: true });
      else {
        this.hide();
        return a;
      }
    }
  }

  backlog(lines) {
    return this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('backlog.title'))));
      const box = el('div', 'backlog');
      if (!lines.length) box.appendChild(el('p', 'small', html(t('backlog.empty'))));
      for (const l of lines) {
        const p = el('p', l.sound ? 'small' : '');
        p.innerHTML = (l.name ? `<span class="who">${esc(l.name)}</span>` : '') + (l.narr || l.sound ? `<i>${esc(l.text)}</i>` : esc(l.text));
        box.appendChild(p);
      }
      root.appendChild(box);
      this.btn(root, 'back', 'primary', () => done());
      setTimeout(() => (this.ov.scrollTop = this.ov.scrollHeight), 0);
    });
  }

  // ───────────── ⚠️ la boîte du jeu (le couvercle change au fil de la nuit) ─────────────

  box({ view, names }) {
    const fl = view.flags;
    const act = view.act;
    const open = {
      10: (fl.lies || 0) > 0 || act >= 3,
      11: act >= 2,
      12: !!fl.relitSeen || act >= 3,
      13: act >= 3,
      14: act >= 3,
      15: act >= 3,
    };
    return this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('lid.title'))));
      const lid = el('div', 'lid');
      lid.appendChild(el('div', 'house', html(t('lid.house'))));
      lid.appendChild(el('div', 'note', html(t('lid.intro'))));
      const ol = el('ol');
      for (let n = 1; n <= 15; n++) {
        const ok = n <= 9 || open[n];
        ol.appendChild(el('li', ok ? '' : 'scratched', html(ok ? t('lid.' + n) : t('lid.scratched'))));
      }
      lid.appendChild(ol);
      lid.appendChild(el('div', 'last', html(t('lid.last'))));
      lid.appendChild(el('div', 'note', html(t('lid.last.note'))));
      lid.appendChild(el('div', 'note', html(t('lid.years'))));
      root.appendChild(lid);
      root.appendChild(el('h3', '', html(t('pause.candles'))));
      for (const seat of [1, 2, 3, 4, 0]) this.para(root, t('candle.line', { who: names(seat), n: view.candles[seat] }), 'small');
      this.btn(root, 'close', 'primary', () => done());
    });
  }

  // ───────────── à propos, installation ─────────────

  about() {
    return this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('about.title'))));
      for (const p of t('about.body')) this.para(root, p);
      // Les sources ne sont nommées qu'une fois la veillée achevée : elles en disent trop avant.
      if (this.app.getSave?.()?.done) this.para(root, t('about.sources'));
      root.appendChild(el('h3', '', html(t('about.licences'))));
      for (const p of t('about.licences.body')) this.para(root, p, 'small');
      this.para(root, t('set.version', { v: this.app.version }), 'small center');
      this.btn(root, 'back', 'primary', () => done());
    });
  }

  install() {
    const p = this.app.pwa;
    return this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('install.title'))));
      if (p.standalone) this.para(root, t('install.done'));
      else if (p.ios) {
        const ol = el('ol');
        for (const s of t('install.ios')) ol.appendChild(el('li', '', html(s)));
        root.appendChild(ol);
      } else {
        if (p.canPrompt) this.btn(root, 'title.install', 'primary', () => p.prompt());
        if (device.android) {
          const ol = el('ol');
          for (const s of t(device.samsung ? 'install.samsung' : 'install.android')) ol.appendChild(el('li', '', html(s)));
          root.appendChild(ol);
        } else if (!p.canPrompt) this.para(root, t('install.other'));
      }
      this.para(root, t(p.ios ? 'install.note' : device.android ? 'install.note.android' : 'install.note.other'), 'small');
      if (p.offlineReady) this.para(root, t('offline.ready'), 'small');
      this.btn(root, 'back', 'primary', () => done());
    });
  }

  // ───────────── ⚠️ après la fin ─────────────

  linesHtml(key, names) {
    const lines = this.text.passages[key];
    if (!lines) return '';
    let h = '';
    for (const l of lines) {
      if (l[0] === '@' || !l[1]) continue;
      const who = names[l[0]];
      h += `<p>${who ? `<span class="who">${esc(who)}</span>` : ''}${l[0] === '-' ? `<i>${html(l[1])}</i>` : html(l[1])}</p>`;
    }
    return h;
  }

  reread(save) {
    const s = JSON.parse(save.s);
    const names = { m: t('who.m.name'), n: t('who.n.name'), f: t('who.f.name'), v: t('who.v.tu'), l: t('who.l'), x: t('who.x') };
    const log = s.log || [];
    return this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('after.reread'))));
      this.para(root, t('after.reread.intro'), 'small center');
      const box = el('div', 'backlog reread');
      let heard = 0;
      let total = 0;
      for (const seat of [2, 3, 1]) {
        const who = { 1: 'f', 2: 'm', 3: 'n' }[seat];
        box.appendChild(el('h3', '', esc(names[who])));
        let missing = 0;
        for (const q of QUESTIONS[seat]) {
          total++;
          const key = log.find((k) => k === 'dit.' + q.id || k.startsWith('dit.' + q.id + '.'));
          if (!key) {
            missing++;
            continue;
          }
          heard++;
          box.appendChild(el('p', 'q', html(this.text.questions[q.id])));
          box.insertAdjacentHTML('beforeend', this.linesHtml(key, names));
        }
        if (missing) box.appendChild(el('p', 'blank', html(t(missing > 1 ? 'after.reread.blanks' : 'after.reread.blank', { n: missing }))));
      }
      box.appendChild(el('h3', '', html(t('after.reread.g'))));
      const g = log.filter((k) => k.startsWith('dit.g.'));
      total += 9;
      heard += g.length;
      for (const k of g) box.insertAdjacentHTML('beforeend', this.linesHtml(k, names));
      if (g.length < 9) box.appendChild(el('p', 'blank', html(t(9 - g.length > 1 ? 'after.reread.blanks' : 'after.reread.blank', { n: 9 - g.length }))));
      const v = log.filter((k) => k.startsWith('tut.v1.') || /^dit\.v\d\./.test(k));
      if (v.length) {
        box.appendChild(el('h3', '', html(t('after.reread.v'))));
        for (const k of v) box.insertAdjacentHTML('beforeend', this.linesHtml(k, names));
      }
      root.appendChild(box);
      this.para(root, t('after.reread.count', { n: heard, total }), 'small center');
      this.btn(root, 'back', 'primary', () => done());
    });
  }

  breton() {
    return this.show((root, done) => {
      root.appendChild(el('h2', '', html(t('after.breton'))));
      const box = el('div', 'backlog');
      for (const [k, v] of Object.entries(this.text.breton)) box.appendChild(el('p', '', `<i>${html(k)}</i> — ${html(v)}`));
      root.appendChild(box);
      this.btn(root, 'back', 'primary', () => done());
    });
  }
}

export { NOTCHES };
