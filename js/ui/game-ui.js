// L'interface de jeu : elle réalise, à l'écran, l'interface abstraite que demande le metteur en scène
// (core/director.js). Texte et commandes vivent dans le DOM (lisibles, agrandissables, accessibles) ;
// l'image est confiée à la scène (ui/stage.js) et le son au moteur audio.
//
// Tout ce qui attend (un délai, un toucher) passe par `wait` : quitter la partie interrompt proprement
// le récit en cours, sans rien laisser derrière soi.

import { t, html, typo, esc } from '../i18n.js';
import { cardEl, cardName, cardNameThe, sortForDisplay, suitChip } from './cards.js';
import { SUITS, suitOf } from '../core/cards.js';
import { MORT } from '../core/rules.js';
import { buzz } from '../platform/device.js';

const $ = (id) => document.getElementById(id);

class Interrupt extends Error {
  constructor() {
    super('interrompu');
    this.interrupt = true;
  }
}

const SEAT_WHO = { 1: 'f', 2: 'm', 3: 'n' };
const WHO_SEAT = { f: 1, m: 2, n: 3 };
const LABEL_DEFAULT = { m: 'old', n: 'young', f: 'voice' };

/** Ce que la caméra montre quand on désigne une chose de la salle. */
const HOT_CAM = {
  clock: 'clock', clock2: 'clock', hearth: 'hearth', mort: 'mort', mort2: 'mort', mort3: 'mort',
  window: 'window', window2: 'window', dog: 'dog', dog3: 'dog', bowl: 'mort', litclos: 'litclos',
  mirror: 'mirror', mirror2: 'mirror', cradle: 'cradle', cradle3: 'cradle', box: 'table', door: 'door',
  candle: 'table', talkM: 'm', talkN: 'n', talkF: 'f', swap: 'table', stay: 'wide',
};

/** D'où vient la carte de chacun quand elle tombe sur la table (décalage de départ de l'animation). */
const ENTER = {
  0: ['0px', '46px', '0deg'],
  1: ['-48px', '4px', '-9deg'],
  2: ['0px', '-38px', '3deg'],
  3: ['48px', '4px', '9deg'],
  4: ['36px', '-30px', '12deg'],
};
/** Vers où part la levée quand on la ramasse. */
const SWEEP = { 0: [0, 150], 1: [-190, 10], 2: [0, -150], 3: [190, 10], 4: [170, -120] };

const MEMORY_CANDLES = { 0: 3, 1: 9, 2: 10, 3: 8, 4: 12 };

export class GameUi {
  constructor({ stage, audio, settings, text }) {
    this.stage = stage;
    this.audio = audio;
    this.set = settings;
    this.text = text;
    this.el = {
      app: $('app'), topbar: $('topbar'), chips: $('chips'), captions: $('captions'), table: $('table'),
      mortLabel: $('mort-label'), mortHand: $('mort-hand'), openZone: $('open-zone'), openLabel: $('open-label'),
      openHand: $('open-hand'), trick: $('trick'), bark: $('bark'), hint: $('hint'), choices: $('choices'),
      dialogue: $('dialogue'), speaker: $('speaker'), line: $('line'), next: $('next'), hand: $('hand'),
      carton: $('carton'), cartonText: $('carton-text'), cartonNext: $('carton-next'), log: $('log'),
    };
    this.slots = {};
    for (const s of this.el.trick.querySelectorAll('.slot')) this.slots[s.dataset.seat] = s;
    this.labels = {};
    this.tu = false;
    this.mode = 'story';
    this.tb = null;
    this.cam = 'black';
    this.playCam = 'table';
    this.cview = { 0: 12, 1: 12, 2: 12, 3: 12, 4: 12 };
    this.finalHidden = null;
    this.dead = false;
    this.paused = false;
    this.pauseWaiters = [];
    this.waiters = new Set();
    this.tap = null;
    this.backlog = [];
    this.barks = [];
    this.barking = false;
    this.capTimer = 0;
    // Essais automatisés uniquement : permet d'écouler le temps plus vite (sans effet pour le joueur).
    this.timeScale = Number(globalThis.__ldlTimeScale) > 0 ? Number(globalThis.__ldlTimeScale) : 1;

    this.onDocClick = (e) => {
      if (!this.tap || this.paused) return;
      if (e.target.closest('button, a, input, textarea, #overlay, #topbar, #choices, #hand')) return;
      this.advance();
    };
    this.onKey = (e) => {
      if (!this.tap || this.paused) return;
      if (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'ArrowRight') return;
      const a = document.activeElement;
      if (a && a !== document.body && a !== this.el.next && a !== this.el.cartonNext) return;
      e.preventDefault();
      this.advance();
    };
    this.onNext = (e) => {
      e.stopPropagation();
      if (!this.paused) this.advance();
    };
    document.addEventListener('click', this.onDocClick);
    document.addEventListener('keydown', this.onKey);
    this.el.next.addEventListener('click', this.onNext);
    this.el.cartonNext.addEventListener('click', this.onNext);
  }

  // ───────────── attentes, pause, arrêt ─────────────

  guard() {
    if (this.dead) throw new Interrupt();
  }

  /** Attend ce que `setup` décidera de résoudre ; `setup` peut rendre une fonction de nettoyage. */
  wait(setup) {
    this.guard();
    return new Promise((resolve, reject) => {
      let cleanup = null;
      let done = false;
      const w = {
        reject: () => {
          if (done) return;
          done = true;
          if (cleanup) cleanup();
          reject(new Interrupt());
        },
      };
      this.waiters.add(w);
      cleanup = setup((v) => {
        if (done) return;
        done = true;
        this.waiters.delete(w);
        if (cleanup) cleanup();
        resolve(v);
      });
      if (done && cleanup) cleanup();
    });
  }

  async sleep(ms) {
    if (ms > 0) {
      await this.wait((res) => {
        const id = setTimeout(res, ms / this.timeScale);
        return () => clearTimeout(id);
      });
    }
    while (this.paused || this.held) await this.wait((res) => void this.pauseWaiters.push(res));
    this.guard();
  }

  /** Attend un toucher « continuer » (n'importe où hors des commandes). */
  untilTap() {
    return this.wait((res) => {
      this.tap = () => {
        this.tap = null;
        res();
      };
      return () => {
        this.tap = null;
      };
    });
  }

  advance() {
    const f = this.tap;
    if (f) f();
  }

  setPaused(on) {
    this.paused = on;
    if (!on) this.wake();
  }

  /** Page cachée (autre application, écran verrouillé) : rien ne se joue tant qu'on ne regarde pas. */
  setHeld(on) {
    this.held = on;
    if (!on) this.wake();
  }

  wake() {
    if (this.paused || this.held) return;
    const l = this.pauseWaiters;
    this.pauseWaiters = [];
    l.forEach((f) => f());
  }

  /** Vrai pendant un court instant après l'apparition d'une commande : un toucher déjà en route ne compte pas. */
  tooSoon(t0, ms = 350) {
    return this.paused || performance.now() - t0 < ms / this.timeScale;
  }

  /** Quitte la partie : tout ce qui attendait est interrompu, l'écran de jeu est vidé. */
  abort() {
    if (this.dead) return;
    this.dead = true;
    for (const w of [...this.waiters]) w.reject();
    this.waiters.clear();
    this.tap = null;
    this.clearScreen();
    document.removeEventListener('click', this.onDocClick);
    document.removeEventListener('keydown', this.onKey);
    this.el.next.removeEventListener('click', this.onNext);
    this.el.cartonNext.removeEventListener('click', this.onNext);
  }

  clearScreen() {
    const e = this.el;
    e.table.hidden = true;
    e.hand.hidden = true;
    e.hand.innerHTML = '';
    e.dialogue.hidden = true;
    e.choices.hidden = true;
    e.choices.innerHTML = '';
    e.carton.hidden = true;
    e.chips.innerHTML = '';
    e.hint.textContent = '';
    e.bark.classList.remove('show');
    e.captions.classList.remove('show');
    document.body.classList.remove('choosing');
    this.stage.setPlay(false);
    this.stage.setFans({ 1: 0, 2: 0, 3: 0 });
    this.stage.hidden = {};
    this.stage.uncovered = false;
    this.stage.uncoveredFace = false;
  }

  pace(ms) {
    return this.set.pace === 1 ? ms * 0.45 : ms;
  }

  // ───────────── noms ─────────────

  speakerName(sp) {
    if (sp === 'm' || sp === 'n' || sp === 'f') return t(`who.${sp}.${this.labels[sp] || LABEL_DEFAULT[sp]}`);
    if (sp === 'v') return t(this.tu ? 'who.v.tu' : 'who.v');
    if (sp === 'l') return t('who.l');
    return '';
  }

  seatName(seat) {
    if (seat === 0) return t(this.tu ? 'table.you.tu' : 'table.you');
    if (seat === MORT) return t('table.mort');
    if (this.tb && this.tb.kind === 'memory') return t('who.l');
    return this.speakerName(SEAT_WHO[seat]);
  }

  refreshNames() {
    for (const seat in this.slots) this.slots[seat].querySelector('.slot-name').textContent = this.seatName(Number(seat));
    if (this.tb && !this.el.openZone.hidden) {
      const other = this.tb.d.living.find((x) => x !== 0);
      if (other != null) this.el.openLabel.textContent = this.seatName(other);
    }
  }

  // ───────────── image et son ─────────────

  setCam(name, instant = false) {
    const st = this.stage;
    const was = this.cam;
    this.cam = name;
    if (name === 'memory') {
      st.hidden = { 1: true, 2: true, 3: true };
      st.setCandles(MEMORY_CANDLES, true);
    } else {
      st.hidden = this.finalHidden || {};
      if (was === 'memory') st.setCandles(this.cview, true);
    }
    st.setCam(name, instant || this.set.reduceFx);
    this.audio.place(name === 'far' ? 'out' : name === 'door' ? 'door' : name === 'memory' ? 'memory' : name === 'black' ? 'void' : 'in');
  }

  sfx(name) {
    this.audio.sfx(name);
    this.caption('cap.' + name);
  }

  music(name) {
    this.audio.music(name || null);
    if (name === 'hum') this.caption('cap.hum');
  }

  /** Sous-titre d'un son : affiché si l'option est active, ou si le son est coupé. */
  caption(key) {
    if (!(this.set.captions || !this.set.sound || this.audio.blocked)) return; // son coupé ou bloqué : on l'écrit
    const s = this.text.ui[key];
    if (!s) return;
    const c = this.el.captions;
    c.textContent = s;
    c.classList.add('show');
    clearTimeout(this.capTimer);
    this.capTimer = setTimeout(() => c.classList.remove('show'), 3200);
    this.pushLog('', s, true);
  }

  async cues(list) {
    for (const c of list) {
      if (c === 'br') continue;
      const i = c.indexOf(':');
      const k = c.slice(0, i);
      const v = c.slice(i + 1);
      if (k === 'cam') this.setCam(v);
      else if (k === 'look') {
        const [w, target] = v.split(':');
        this.stage.setLook(w, target);
      } else if (k === 'sfx') this.sfx(v);
      else if (k === 'light') {
        if (v === 'gutter') {
          this.stage.light('gutter');
          buzz(this.set, [14, 70, 10]);
        } else for (let n = 0; n < 5; n++) this.stage.flareAt(n);
      } else if (k === 'label') {
        const [w, st] = v.split(':');
        this.labels[w] = st;
        this.refreshNames();
      } else if (k === 'music') this.music(v);
      else if (k === 'wait') await this.sleep(this.set.textSpeed === 2 ? Math.min(Number(v), 500) : Number(v));
    }
  }

  // ───────────── le récit ─────────────

  async passage(lines, ctx) {
    this.guard();
    this.tu = !!ctx.tu;
    // Deux gestes du récit se voient à l'écran le temps du passage : un drap soulevé, puis rabattu.
    const lift = ctx.key === 'h.mirror2.lift' ? 'uncovered' : ctx.key === 'h.mort2.lift' ? 'uncoveredFace' : null;
    try {
      for (const line of lines) {
        const sp = line[0];
        const cues = line.slice(2);
        if (lift && cues.includes('sfx:cloth')) this.stage[lift] = !this.stage[lift];
        await this.cues(cues);
        if (sp === '@') continue;
        if (sp === 'c') await this.carton(line[1]);
        else await this.sayLine(sp, line[1], cues.includes('br'));
      }
    } finally {
      if (lift) this.stage[lift] = false;
    }
  }

  showDialogue() {
    const e = this.el;
    this.hideCarton();
    e.choices.hidden = true;
    if (this.mode === 'play') e.hand.hidden = true;
    e.dialogue.hidden = false;
    e.hint.textContent = '';
  }

  hideCarton() {
    const e = this.el;
    if (e.carton.hidden) return;
    e.carton.hidden = true;
    e.cartonText.classList.remove('show');
  }

  async sayLine(sp, text, br) {
    const e = this.el;
    this.showDialogue();
    const name = this.speakerName(sp);
    e.speaker.textContent = name;
    e.line.className = sp === '-' ? 'narr' : sp === 'x' ? 'rule' : sp === 'v' ? 'me' : 'say';
    if (WHO_SEAT[sp]) this.stage.flareAt(WHO_SEAT[sp]);
    const s = typo(text);
    this.pushLog(sp === 'x' ? t('who.x') : name, s, false, sp === '-');
    await this.type(s, br);
  }

  /** Fait apparaître une ligne lettre à lettre ; un toucher la complète, un second passe à la suite. */
  async type(s, br) {
    const e = this.el;
    const speed = [22, 9, 0][this.set.textSpeed] ?? 22;
    const open = br ? '<span class="br">' : '';
    const close = br ? '</span>' : '';
    const render = (i) => {
      e.line.innerHTML = open + esc(s.slice(0, i)) + (i < s.length ? `<span class="ghost">${esc(s.slice(i))}</span>` : '') + close;
    };
    e.next.classList.remove('ready');
    if (speed > 0) {
      let skip = false;
      this.tap = () => {
        skip = true;
      };
      const step = speed < 12 ? 3 : 2;
      let i = 0;
      try {
        while (i < s.length && !skip) {
          i = Math.min(s.length, i + step);
          render(i);
          let d = speed * step;
          if (this.set.textSpeed === 0 && i < s.length) {
            const ch = s[i - 1];
            if ('.!?…'.includes(ch)) d += 190;
            else if (',;:—'.includes(ch)) d += 70;
          }
          await this.sleep(d);
        }
      } finally {
        this.tap = null;
      }
    }
    render(s.length);
    await this.sleep(speed ? 140 : 90); // garde-fou contre le double toucher
    e.next.classList.add('ready');
    await this.untilTap();
    e.next.classList.remove('ready');
  }

  /** Une ligne seule, centrée sur le noir. */
  async carton(text) {
    const e = this.el;
    e.dialogue.hidden = true;
    e.choices.hidden = true;
    const was = !e.carton.hidden;
    e.carton.hidden = false;
    e.cartonNext.classList.remove('ready');
    e.cartonText.classList.remove('show');
    await this.sleep(was ? 420 : 80);
    e.cartonText.innerHTML = html(text);
    void e.cartonText.offsetWidth;
    e.cartonText.classList.add('show');
    this.pushLog('', typo(text));
    await this.sleep(this.set.textSpeed === 2 ? 200 : 800);
    e.cartonNext.classList.add('ready');
    await this.untilTap();
    e.cartonNext.classList.remove('ready');
  }

  pushLog(name, text, sound = false, narr = false) {
    this.backlog.push({ name, text, sound, narr });
    if (this.backlog.length > 140) this.backlog.shift();
    const p = document.createElement('p');
    p.textContent = (name ? name + ' : ' : '') + text;
    const log = this.el.log;
    log.appendChild(p);
    while (log.childElementCount > 30) log.firstElementChild.remove();
  }

  setHint(s) {
    this.el.hint.textContent = s ? typo(s) : '';
  }

  shake(el) {
    if (this.set.reduceFx) return;
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 320);
  }

  // ───────────── les décisions ─────────────

  async choice(c) {
    this.guard();
    this.hideCarton();
    this.tu = !!c.tu;
    const e = this.el;
    const box = e.choices;
    box.innerHTML = '';
    box.className = c.kind === 'who' || c.kind === 'relight' ? 'grid' : '';
    const prompt = c.prompt || (c.kind === 'dit' ? t('dit.answer') : c.kind === 'relight' ? t('dit.relight') : '');
    if (prompt) {
      const p = document.createElement('div');
      p.className = 'prompt';
      p.textContent = typo(prompt);
      box.appendChild(p);
    }
    if (this.mode === 'play') e.hand.hidden = true;
    e.next.classList.remove('ready');
    document.body.classList.add('choosing');
    let picked = null;
    try {
      picked = await this.wait((res) => {
        const t0 = performance.now();
        for (const o of c.options) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'choice' + (o.struck ? ' struck' : '');
          b.innerHTML = html(o.text) + (o.struck ? `<span class="sr-only"> — ${esc(t('dit.struck'))}</span>` : '');
          if (o.struck) b.setAttribute('aria-disabled', 'true');
          b.addEventListener('click', () => {
            if (performance.now() - t0 < 320 / this.timeScale || this.paused) return;
            if (o.struck) {
              this.shake(b);
              return;
            }
            res(o);
          });
          box.appendChild(b);
        }
        box.hidden = false;
      });
    } finally {
      box.hidden = true;
      box.innerHTML = '';
      document.body.classList.remove('choosing');
    }
    this.pushLog(t(this.tu ? 'who.v.tu' : 'who.v'), typo(picked.text));
    return picked.id;
  }

  async knock() {
    this.guard();
    this.hideCarton();
    const e = this.el;
    const box = e.choices;
    box.innerHTML = '';
    box.className = '';
    e.next.classList.remove('ready');
    try {
      await this.wait((res) => {
        const t0 = performance.now();
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'knock';
        b.textContent = t('table.knock');
        b.addEventListener('click', () => {
          if (!this.tooSoon(t0)) res();
        });
        box.appendChild(b);
        box.hidden = false;
      });
    } finally {
      box.hidden = true;
      box.innerHTML = '';
    }
    this.sfx('knock');
    buzz(this.set, 28);
    this.shake(e.dialogue);
    await this.sleep(650);
    return true;
  }

  async explore(x) {
    this.guard();
    this.hideCarton();
    this.tu = !!x.tu;
    const e = this.el;
    const box = e.choices;
    box.innerHTML = '';
    box.className = 'grid';
    const p = document.createElement('div');
    p.className = 'prompt';
    p.textContent = t('explore.title');
    box.appendChild(p);
    e.dialogue.hidden = true;
    this.setHint(t(this.tu ? 'explore.hint.tu' : 'explore.hint'));
    let armed = null;
    let id;
    try {
      id = await this.wait((res) => {
        const t0 = performance.now();
        for (const h of x.pool) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'choice';
          b.innerHTML = html(h.text);
          b.addEventListener('click', () => {
            if (performance.now() - t0 < 320 / this.timeScale || this.paused) return;
            if (armed === h.id) {
              res(h.id);
              return;
            }
            armed = h.id;
            for (const o of box.querySelectorAll('.choice')) {
              o.classList.toggle('armed', o === b);
              const sub = o.querySelector('.sub');
              if (sub) sub.remove();
            }
            const sub = document.createElement('span');
            sub.className = 'sub';
            sub.textContent = t('explore.confirm');
            b.appendChild(sub);
            this.setCam(HOT_CAM[h.id] || 'wide');
          });
          box.appendChild(b);
        }
        box.hidden = false;
      });
    } finally {
      box.hidden = true;
      box.innerHTML = '';
      this.setHint('');
    }
    this.pushLog(t(this.tu ? 'who.v.tu' : 'who.v'), '(' + typo(x.pool.find((h) => h.id === id).text) + ')');
    return id;
  }

  // ───────────── la table ─────────────

  async table(ev, tb) {
    this.guard();
    if (ev.type === 'deal') return this.onDeal(tb);
    if (ev.type === 'swap') return this.onSwap(ev, tb);
    if (ev.type === 'play') return this.onPlay(ev, tb);
    if (ev.type === 'trick') return this.onTrick(ev, tb);
    if (ev.type === 'end') return this.leavePlay();
    return undefined;
  }

  enterPlay(tb, instant = false) {
    const e = this.el;
    this.mode = 'play';
    this.tb = tb;
    this.hideCarton();
    e.dialogue.hidden = true;
    e.choices.hidden = true;
    e.table.hidden = false;
    e.hand.hidden = false;
    e.hand.classList.add('waiting');
    this.stage.setPlay(true);
    this.finalHidden = tb.kind === 'final' ? { 1: tb.finalist !== 1, 2: tb.finalist !== 2, 3: tb.finalist !== 3 } : null;
    this.playCam = tb.kind === 'memory' ? 'memory' : 'table';
    this.setCam(this.playCam, instant);
    this.cutSaid = false;
    this.idleSaid = false;
  }

  leavePlay() {
    const e = this.el;
    this.mode = 'story';
    e.table.hidden = true;
    e.hand.hidden = true;
    e.hand.innerHTML = '';
    e.chips.innerHTML = '';
    e.bark.classList.remove('show');
    this.setHint('');
    this.stage.setPlay(false);
    this.stage.setFans({ 1: 0, 2: 0, 3: 0 });
    if (this.finalHidden) {
      this.finalHidden = null;
      this.stage.hidden = {};
    }
    this.tb = null;
  }

  /** Revient aux cartes après une réplique dite pendant la donne. */
  showHand() {
    const e = this.el;
    e.dialogue.hidden = true;
    e.choices.hidden = true;
    e.hand.hidden = false;
    if (this.cam !== this.playCam) this.setCam(this.playCam);
  }

  renderChips(tb, trickNo) {
    const d = tb.d;
    const title =
      tb.kind === 'tutorial' ? t('table.forfun') : tb.kind === 'memory' ? t('table.memory') : tb.kind === 'final' ? t('table.midnight') : t('table.donne', { n: tb.n });
    const last = trickNo >= d.handSize;
    let h = `<span class="chip">${html(title)}</span>` + suitChip(d.trump);
    h += `<span class="chip${last ? ' cost' : ''}">${html(last ? t('table.der') : t('table.trick', { n: trickNo, total: d.handSize }))}</span>`;
    if (tb.cost > 1) h += `<span class="chip cost">${html(t('table.cost.' + tb.cost))}</span>`;
    this.el.chips.innerHTML = h;
  }

  renderHand(d, deal = false) {
    const box = this.el.hand;
    box.innerHTML = '';
    box.setAttribute('aria-label', t(this.tu ? 'table.hand.tu' : 'table.hand'));
    sortForDisplay(d.hands[0], d.trump).forEach((c, i) => {
      const b = cardEl(c, { trump: d.trump, tag: 'button' });
      if (deal && !this.set.reduceFx) {
        b.classList.add('deal');
        b.style.animationDelay = i * 70 + 'ms';
      }
      box.appendChild(b);
    });
  }

  renderSmall(box, cards, trump, deal) {
    box.innerHTML = '';
    sortForDisplay(cards, trump).forEach((c, i) => {
      const el = cardEl(c, { trump });
      if (deal && !this.set.reduceFx) {
        el.classList.add('deal');
        el.style.animationDelay = 200 + i * 60 + 'ms';
      }
      box.appendChild(el);
    });
  }

  renderMort(d, deal = false) {
    this.el.mortLabel.textContent = t('table.mort');
    this.el.mortHand.setAttribute('aria-label', t('table.mortHand'));
    this.renderSmall(this.el.mortHand, d.hands[MORT], d.trump, deal);
  }

  renderOpen(d, deal = false) {
    const other = d.open ? d.living.find((x) => x !== 0) : null;
    const z = this.el.openZone;
    if (other == null) {
      z.hidden = true;
      return;
    }
    z.hidden = false;
    this.el.openLabel.textContent = this.seatName(other);
    this.renderSmall(this.el.openHand, d.hands[other], d.trump, deal);
  }

  updateFans(d) {
    const f = { 1: 0, 2: 0, 3: 0 };
    for (const s of d.living) if (s !== 0) f[s] = d.hands[s].length;
    this.stage.setFans(f);
  }

  clearSlots() {
    for (const seat in this.slots) {
      const s = this.slots[seat];
      s.classList.remove('filled', 'win');
      const c = s.querySelector('.card');
      if (c) c.remove();
    }
  }

  placeCard(seat, card, trump, animate) {
    const s = this.slots[seat];
    const old = s.querySelector('.card');
    if (old) old.remove();
    const el = cardEl(card, { trump });
    if (animate && !this.set.reduceFx) {
      const [fx, fy, fr] = ENTER[seat];
      el.style.setProperty('--fx', fx);
      el.style.setProperty('--fy', fy);
      el.style.setProperty('--fr', fr);
      el.classList.add('enter');
    }
    s.appendChild(el);
    s.classList.add('filled');
  }

  removeFrom(box, card) {
    const el = box.querySelector(`[data-card="${card}"]`);
    if (el) el.remove();
  }

  async onDeal(tb) {
    const d = tb.d;
    this.enterPlay(tb);
    this.clearSlots();
    this.refreshNames();
    this.renderChips(tb, 1);
    this.renderMort(d, true);
    this.renderOpen(d, true);
    this.renderHand(d, true);
    this.updateFans(d);
    this.audio.sfx('deal');
    let hint = '';
    if (tb.kind === 'final' || tb.kind === 'memory') hint = t('table.final.hint');
    else if (tb.dealer === 0) hint = t(this.tu ? 'table.dealer.you.tu' : 'table.dealer.you');
    else if (tb.dealer != null) hint = t('table.dealer', { who: this.seatName(tb.dealer) });
    this.setHint(hint);
    await this.sleep(this.pace(1100));
  }

  async onSwap(ev, tb) {
    const d = tb.d;
    this.showHand();
    this.renderMort(d);
    this.renderOpen(d);
    this.renderHand(d);
    this.updateFans(d);
    const given = this.el.mortHand.querySelector(`[data-card="${ev.give}"]`);
    if (given) given.classList.add('given');
    const got = ev.dealer === 0 ? this.el.hand.querySelector(`[data-card="${ev.take}"]`) : null;
    if (got) got.classList.add('pick');
    const a = cardNameThe(ev.give);
    const b = cardNameThe(ev.take);
    const s = ev.dealer === 0 ? t(this.tu ? 'table.swap.you.tu' : 'table.swap.you', { a, b }) : t('table.swap.ai', { who: this.seatName(ev.dealer), a, b });
    this.setHint(s);
    this.pushLog('', typo(s), false, true);
    this.audio.sfx('card');
    try {
      await this.sleep(this.pace(2600));
    } finally {
      if (given) given.classList.remove('given');
      if (got) got.classList.remove('pick');
    }
  }

  async onPlay(ev, tb) {
    const d = tb.d;
    const seat = ev.seat;
    this.showHand();
    if (seat !== 0) await this.sleep(this.pace(seat === MORT ? 640 : 560 + Math.random() * 420));
    this.placeCard(seat, ev.card, d.trump, true);
    if (seat === 0) this.removeFrom(this.el.hand, ev.card);
    else if (seat === MORT) this.removeFrom(this.el.mortHand, ev.card);
    else if (d.open) this.removeFrom(this.el.openHand, ev.card);
    this.updateFans(d);
    this.audio.sfx('card');
    this.setHint('');
    this.pushLog('', typo(t('table.plays', { who: this.seatName(seat), card: cardNameThe(ev.card) + (suitOf(ev.card) === d.trump ? t('card.trump') : '') })), false, true);
    if (ev.cut && seat !== 0 && !this.cutSaid && tb.kind === 'donne' && tb.n <= 2) {
      this.cutSaid = true;
      const v = this.text.barks.cut;
      if (v) this.bark(v[seat === MORT ? 0 : v.length - 1]);
    }
    await this.sleep(this.pace(seat === 0 ? 240 : 320));
  }

  async onTrick(ev, tb) {
    const d = tb.d;
    await this.sleep(this.pace(380));
    const w = ev.winner;
    this.slots[w].classList.add('win');
    let s;
    if (w === 0) s = t((ev.last ? 'table.wins.der.you' : 'table.wins.you') + (this.tu ? '.tu' : ''));
    else s = t(ev.last ? 'table.wins.der' : 'table.wins', { who: this.seatName(w) });
    this.setHint(s);
    this.pushLog('', typo(s), false, true);
    await this.sleep(this.pace(ev.last ? 2000 : 1050));
    if (!this.set.reduceFx) {
      const [dx, dy] = SWEEP[w];
      for (const seat in this.slots) {
        const c = this.slots[seat].querySelector('.card');
        if (!c) continue;
        c.classList.remove('enter');
        c.classList.add('sweep');
        c.style.transform = `translate(${dx}px, ${dy}px) scale(0.7)`;
      }
      await this.sleep(520);
    }
    this.clearSlots();
    this.setHint('');
    if (!ev.last) this.renderChips(tb, d.history.length + 1);
  }

  async pickCard(p) {
    this.guard();
    this.tu = !!p.tu;
    const d = p.d;
    const e = this.el;
    this.showHand();
    const legal = new Set(p.legal);
    const led = d.trick.length ? suitOf(d.trick[0].card) : null;
    const tu = this.tu ? '.tu' : '';
    let hint;
    if (led == null) hint = t('table.lead' + tu);
    else if (p.legal.every((c) => suitOf(c) === led)) hint = t('table.mustFollow' + tu, { suit: t('suit.' + SUITS[led]) });
    else hint = t('table.free' + tu);
    // À minuit, le Veilleur voit où mène chaque carte : c'est écrit au-dessus d'elle.
    if (p.paths) hint = t('table.final.paths');
    this.setHint(hint);
    e.hand.classList.remove('waiting');
    e.hand.classList.toggle('with-paths', !!p.paths);
    const confirm = this.set.confirmCard || !!p.confirm;
    let armed = null;
    let card;
    try {
      card = await this.wait((res) => {
        const t0 = performance.now();
        for (const b of e.hand.children) {
          const c = Number(b.dataset.card);
          const ok = legal.has(c);
          b.classList.toggle('legal', ok);
          b.classList.toggle('illegal', !ok);
          b.setAttribute('aria-disabled', ok ? 'false' : 'true');
          if (p.paths && ok) {
            const to = p.paths[c] || [];
            const names = to.map((x) => t('final.path.' + x));
            const tag = document.createElement('span');
            tag.className = 'paths';
            tag.setAttribute('aria-hidden', 'true');
            tag.innerHTML = names.length ? names.map((n) => `<i>${esc(n)}</i>`).join('') : `<i class="none">${esc(t('final.path.none'))}</i>`;
            b.appendChild(tag);
            b.setAttribute(
              'aria-label',
              cardName(c, d.trump) + (names.length ? t('final.path.aria', { who: names.join(', ') }) : t('final.path.aria.none')),
            );
          }
          b.onclick = () => {
            if (this.tooSoon(t0)) return;
            if (!ok) {
              this.shake(b);
              this.setHint(t('table.illegal') + ' ' + hint);
              return;
            }
            if (confirm && armed !== c) {
              armed = c;
              for (const o of e.hand.children) o.classList.toggle('armed', o === b);
              this.setHint(t('table.confirm' + tu));
              return;
            }
            res(c);
          };
        }
        // Si le joueur tarde, quelqu'un le dit — une fois par donne, jamais menu ouvert ni page cachée,
        // et jamais avec des mots que le Veilleur n'a pas encore le droit d'entendre.
        const idle = setInterval(() => {
          if (this.paused || this.held || document.hidden) return;
          if (++this.idleTicks < 10 || this.idleSaid || !this.tb || this.tb.kind !== 'donne') return;
          this.idleSaid = true;
          const v = this.text.barks[this.tu ? 'idle.tu' : 'idle'];
          if (v && v.length) this.bark(v[Math.floor(Math.random() * v.length)]);
        }, 5000);
        this.idleTicks = 0;
        return () => clearInterval(idle);
      });
    } finally {
      for (const b of e.hand.children) {
        b.onclick = null;
        b.classList.remove('legal', 'illegal', 'armed');
        const tag = b.querySelector('.paths');
        if (tag) {
          tag.remove();
          b.setAttribute('aria-label', cardName(Number(b.dataset.card), d.trump));
        }
      }
      e.hand.classList.remove('with-paths');
      e.hand.classList.add('waiting');
    }
    this.setHint('');
    return card;
  }

  async pickSwap(p) {
    this.guard();
    this.tu = !!p.tu;
    const d = p.d;
    const e = this.el;
    this.showHand();
    const tu = this.tu ? '.tu' : '';
    const give = p.step === 'give';
    if (give) this.renderHand(d);
    else {
      // Les cartes du Mort, en grand, à la place de la main : plus faciles à toucher.
      e.hand.innerHTML = '';
      e.hand.setAttribute('aria-label', t('table.mortHand'));
      for (const c of sortForDisplay(d.hands[MORT], d.trump)) e.hand.appendChild(cardEl(c, { trump: d.trump, tag: 'button' }));
    }
    this.setHint(t((give ? 'table.swap.give' : 'table.swap.take') + tu));
    e.hand.classList.remove('waiting');
    let armed = null;
    let card;
    try {
      card = await this.wait((res) => {
        const t0 = performance.now();
        for (const b of e.hand.children) {
          const c = Number(b.dataset.card);
          b.classList.add(give ? 'legal' : 'pick');
          b.onclick = () => {
            if (this.tooSoon(t0)) return;
            if (this.set.confirmCard && armed !== c) {
              armed = c;
              for (const o of e.hand.children) o.classList.toggle('armed', o === b);
              return;
            }
            res(c);
          };
        }
      });
    } finally {
      for (const b of e.hand.children) b.onclick = null;
      e.hand.classList.add('waiting');
    }
    if (!give) this.renderHand(d);
    return card;
  }

  // ───────────── chandelles, répliques d'ambiance, effets ─────────────

  async candles(view, change) {
    this.guard();
    this.cview = { ...view };
    if (this.cam !== 'memory') this.stage.setCandles(view);
    if (change.kind === 'relight' || change.kind === 'regrow') this.stage.flareAt(change.who);
    if (change.kind === 'swap') {
      this.stage.flareAt(change.a);
      this.stage.flareAt(change.b);
    }
    // Équivalent écrit de ce que montre l'image (pour qui ne la voit pas).
    const tell = (seat) => this.pushLog('', t('candle.line', { who: this.seatName(seat), n: view[seat] }), true);
    if (change.kind === 'swap') {
      tell(change.a);
      tell(change.b);
    } else if (change.who != null) tell(change.who);
    await this.sleep(change.kind === 'swap' ? 1100 : 800);
  }

  /** Réplique d'ambiance : elle passe sur la table sans arrêter le jeu. */
  bark(line) {
    if (this.dead) return;
    const sp = line[0];
    for (const c of line.slice(2)) {
      if (c.startsWith('label:')) {
        const [, w, st] = c.split(':');
        this.labels[w] = st;
        this.refreshNames();
      }
    }
    const name = this.speakerName(sp);
    const text = typo(line[1]);
    this.pushLog(name, text, false, sp === '-');
    if (this.mode !== 'play') return;
    this.barks.push({ name, text, br: line.includes('br', 2) });
    if (!this.barking) this.runBarks();
  }

  async runBarks() {
    this.barking = true;
    const b = this.el.bark;
    try {
      while (this.barks.length) {
        const x = this.barks.shift();
        b.innerHTML = (x.name ? `<span class="who">${esc(x.name)}</span>` : '') + (x.br ? `<i>${esc(x.text)}</i>` : esc(x.text));
        b.classList.add('show');
        await this.sleep(2400 + x.text.length * 42);
        b.classList.remove('show');
        await this.sleep(420);
      }
    } catch {
      /* partie quittée */
    } finally {
      this.barking = false;
      this.barks.length = 0;
    }
  }

  fx(cue) {
    if (this.dead) return;
    const i = cue.indexOf(':');
    const k = cue.slice(0, i);
    const v = cue.slice(i + 1);
    if (k === 'sfx') this.sfx(v);
    else if (k === 'tell') {
      if (v === 'lips') this.stage.lips = 1;
      else if (v === 'hum') {
        this.audio.tell('hum');
        this.caption('cap.hum');
      } else if (v === 'drum') this.sfx('drum');
    } else if (k === 'music') this.music(v);
    else if (k === 'cam') this.setCam(v);
    else if (k === 'label') {
      const [w, st] = v.split(':');
      this.labels[w] = st;
      this.refreshNames();
    }
  }

  // ───────────── reprise ─────────────

  /** Remet l'écran dans l'état de la partie (au retour dans le jeu, après une interruption). */
  async sync(view) {
    this.guard();
    this.labels = { ...view.scene.labels };
    this.tu = !!view.tu;
    this.cview = { ...view.candles };
    this.stage.uncovered = false;
    this.stage.uncoveredFace = false;
    this.clearSlots();
    this.el.dialogue.hidden = true;
    this.el.choices.hidden = true;
    this.hideCarton();
    this.audio.music(view.scene.music || null);
    const loops = view.scene.loops || {};
    for (const n of ['murmur', 'baby', 'tick']) this.audio.sfx(loops[n] ? n : n + 'Stop');
    const tb = view.table;
    if (tb) {
      const d = tb.d;
      this.enterPlay(tb, true);
      this.stage.setCandles(this.cam === 'memory' ? MEMORY_CANDLES : view.candles, true);
      this.refreshNames();
      this.renderChips(tb, Math.min(d.handSize, d.history.length + 1));
      this.renderMort(d);
      this.renderOpen(d);
      this.renderHand(d);
      this.updateFans(d);
      for (const p of d.trick) this.placeCard(p.seat, p.card, d.trump, false);
    } else {
      if (this.mode === 'play') this.leavePlay();
      this.finalHidden = null;
      this.setCam(view.scene.cam || 'wide', true);
      this.stage.setCandles(this.cam === 'memory' ? MEMORY_CANDLES : view.candles, true);
    }
  }
}
