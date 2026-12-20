// Le son : tout est synthétisé par le programme (aucun enregistrement). Un seul contexte audio, créé au
// premier geste du joueur ; trois voies réglables (musique, ambiance, effets) puis un limiteur.
// Rien n'est jamais brusque : pas de sursaut, des niveaux modestes, des entrées et sorties en fondu.

const rnd = (a = 1, b = 0) => b + Math.random() * (a - b);
const SEMI = (n) => Math.pow(2, n / 12);
const D2 = 73.42;
const D3 = D2 * 2;
const D4 = D2 * 4;

/** Ce qu'on entend selon l'endroit : le vent dehors, le feu dedans. */
const PLACE = {
  title: { wind: 0.3, fire: 0 },
  out: { wind: 0.5, fire: 0 },
  door: { wind: 0.3, fire: 0.06 },
  in: { wind: 0.05, fire: 0.5 },
  memory: { wind: 0.16, fire: 0.1 },
  void: { wind: 0.05, fire: 0 },
};

/** La complainte de Naïg (demi-tons au-dessus de ré). Les notes marquées sont chantées trop bas. */
const GWERZ = [
  [[0, 0.9], [3, 0.6], [5, 0.6], [7, 1.5], [5, 0.7], [3, 0.7], [2, 0.9, 1], [0, 1.9]],
  [[7, 0.8], [9, 0.6], [7, 0.7], [5, 1.2], [3, 0.7], [5, 0.7, 1], [2, 0.9, 1], [0, 2.1]],
];

export class AudioEngine {
  constructor(settings) {
    this.set = settings;
    this.ctx = null;
    this.onBlocked = null;
    this.placeName = 'title';
    this.musicName = null;
    this.track = null;
    this.loopOn = {};
    this.loops = {};
    this.started = false;
    this.hidden = false;
    this.ducked = false;
    this.testing = false;
    this.fireNext = 0;
    this.timer = 0;
  }

  // ───────────── cycle de vie ─────────────

  setSession() {
    // iOS : « playback » laisse jouer malgré le bouton silencieux ; « ambient » le respecte.
    try {
      if (navigator.audioSession) navigator.audioSession.type = !this.set.sound || this.set.silentSwitch ? 'ambient' : 'playback';
    } catch {
      /* non géré */
    }
  }

  /** À appeler dans un geste du joueur : crée ou relance le contexte audio. */
  unlock() {
    if (!this.set.sound) return Promise.resolve(false);
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return Promise.resolve(false);
        this.setSession();
        const ctx = new AC({ latencyHint: 'interactive' });
        this.attach(ctx);
        ctx.onstatechange = () => this.checkState();
        this.timer = setInterval(() => this.tick(), 110);
      }
      this.started = true;
      if (this.ctx.state !== 'running' && !this.hidden) {
        // Sur iOS, resume() peut ne jamais aboutir : l'état est revérifié à part, pour proposer de relancer le son.
        setTimeout(() => this.checkState(), 700);
        return this.ctx
          .resume()
          .then(() => {
            this.checkState();
            return true;
          })
          .catch(() => false);
      }
    } catch {
      return Promise.resolve(false);
    }
    return Promise.resolve(true);
  }

  checkState() {
    const blocked = !!this.ctx && this.set.sound && this.started && !this.hidden && this.ctx.state !== 'running';
    this.blocked = blocked;
    if (this.onBlocked) this.onBlocked(blocked);
  }

  /** L'application passe à l'arrière-plan (ou en revient) : on coupe tout, on économise la batterie. */
  background(hidden) {
    this.hidden = hidden;
    if (!this.ctx) return;
    if (hidden) {
      this.ctx.suspend().catch(() => {});
      if (this.onBlocked) this.onBlocked(false);
    } else if (this.set.sound) {
      this.ctx.resume().catch(() => {});
      setTimeout(() => this.checkState(), 500);
    }
  }

  /** Les réglages ont changé. */
  apply() {
    if (!this.ctx) return; // la session audio n'est touchée qu'une fois le son lancé par le joueur
    this.setSession();
    this.applyGains(0.08);
    if (!this.set.sound) {
      this.ctx.suspend().catch(() => {});
      if (this.onBlocked) this.onBlocked(false);
    } else if (!this.hidden && this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
  }

  applyGains(tc = 0.08) {
    const v = this.set.vol;
    const t = this.ctx.currentTime;
    const to = (p, x) => (tc > 0 ? p.setTargetAtTime(x, t, tc) : p.setValueAtTime(x, t));
    to(this.master.gain, (this.set.sound ? 1 : 0) * v.master * (this.ducked ? 0.35 : 1) * 1.6);
    to(this.bus.music.gain, v.music * 1.3);
    to(this.bus.ambience.gain, v.ambience * 1.4);
    to(this.bus.sfx.gain, v.sfx);
  }

  duck(on) {
    this.ducked = on;
    if (this.ctx) this.applyGains(0.25);
  }

  /** Construit la chaîne sonore sur un contexte (réel, ou hors ligne pour les essais). */
  attach(ctx) {
    this.ctx = ctx;
    const g = (v) => {
      const n = ctx.createGain();
      n.gain.value = v;
      return n;
    };
    this.master = g(0);
    // Garde-fou : transparent jusqu'à mi-course, puis il arrondit ; rien ne peut sortir au-dessus de 0,8.
    // (Un simple écrêteur doux plutôt qu'un compresseur : son comportement est le même sur tous les navigateurs.)
    this.comp = ctx.createWaveShaper();
    const curve = new Float32Array(2049);
    for (let i = 0; i < curve.length; i++) {
      const x = (i / (curve.length - 1)) * 4 - 2;
      const a = Math.abs(x);
      curve[i] = Math.sign(x) * (a <= 0.5 ? a : 0.5 + 0.3 * Math.tanh((a - 0.5) / 0.3));
    }
    this.comp.curve = curve;
    this.pre = g(0.5); // la courbe couvre [-2, 2] : on y entre à demi-échelle, on en sort à pleine échelle
    this.post = g(1);
    this.bus = { music: g(0), ambience: g(0), sfx: g(0) };
    this.quiet = g(1); // « plus un bruit » : musique et ambiance s'effacent ensemble
    this.bus.music.connect(this.quiet);
    this.bus.ambience.connect(this.quiet);
    this.quiet.connect(this.master);
    this.bus.sfx.connect(this.master);
    this.master.connect(this.pre);
    this.pre.connect(this.comp);
    this.comp.connect(this.post);
    this.post.connect(ctx.destination);
    this.noise = this.makeNoise(2.5, false);
    this.brown = this.makeNoise(4, true);
    this.makeAmbience();
    this.applyGains(0);
    this.applyPlace(0.05);
    this.fireNext = ctx.currentTime + 0.1;
    const m = this.musicName;
    this.musicName = null;
    this.track = null;
    this.loops = {};
    this.music(m);
  }

  makeNoise(seconds, brown) {
    const ctx = this.ctx;
    const n = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    let peak = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      if (brown) {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last;
      } else d[i] = w;
      peak = Math.max(peak, Math.abs(d[i]));
    }
    for (let i = 0; i < n; i++) d[i] /= peak;
    return buf;
  }

  makeAmbience() {
    const ctx = this.ctx;
    const loop = (buf) => {
      const s = ctx.createBufferSource();
      s.buffer = buf;
      s.loop = true;
      s.start();
      return s;
    };
    const lfo = (rate, depth, param) => {
      const o = ctx.createOscillator();
      o.frequency.value = rate;
      const g = ctx.createGain();
      g.gain.value = depth;
      o.connect(g);
      g.connect(param);
      o.start();
    };
    // le vent : un souffle grave dont la couleur et la force varient lentement
    const wsrc = loop(this.brown);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 420;
    bp.Q.value = 0.7;
    const gust = ctx.createGain();
    gust.gain.value = 0.75;
    const wind = ctx.createGain();
    wind.gain.value = 0;
    wsrc.connect(bp);
    bp.connect(gust);
    gust.connect(wind);
    wind.connect(this.bus.ambience);
    lfo(0.07, 170, bp.frequency);
    lfo(0.113, 0.22, gust.gain);
    // le feu : un fond sourd ; les craquements sont semés par l'horloge du moteur
    const fsrc = loop(this.brown);
    fsrc.playbackRate.value = 0.7;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 240;
    const rumble = ctx.createGain();
    rumble.gain.value = 0.24;
    const fire = ctx.createGain();
    fire.gain.value = 0;
    fsrc.connect(lp);
    lp.connect(rumble);
    rumble.connect(fire);
    fire.connect(this.bus.ambience);
    lfo(0.31, 0.06, rumble.gain);
    this.amb = { wind, fire };
  }

  applyPlace(tc = 1.2) {
    if (!this.ctx) return;
    const p = PLACE[this.placeName] || PLACE.void;
    const t = this.ctx.currentTime;
    this.amb.wind.gain.setTargetAtTime(p.wind * 0.5, t, tc);
    this.amb.fire.gain.setTargetAtTime(this.testing ? 0.5 : p.fire, t, tc);
  }

  // ───────────── commandes du jeu ─────────────

  place(name) {
    if (!PLACE[name] || name === this.placeName) return;
    this.placeName = name;
    this.applyPlace();
  }

  /** Remet tout au repos (retour au titre). */
  reset() {
    this.loopOn = {};
    this.loops = {};
    this.testing = false;
    this.ducked = false;
    if (this.ctx) {
      this.quiet.gain.cancelScheduledValues(this.ctx.currentTime);
      this.quiet.gain.setTargetAtTime(1, this.ctx.currentTime, 0.3);
      this.applyGains(0.2);
    }
  }

  testFire() {
    this.testing = true;
    this.applyPlace(0.3);
  }

  stopTest() {
    this.testing = false;
    this.applyPlace(0.6);
  }

  get live() {
    return !!this.ctx && this.set.sound && this.ctx.state !== 'closed';
  }

  /** Horloge du moteur : sème les sons à venir (craquements du feu, boucles, notes). */
  tick(ahead = 0.5) {
    const ctx = this.ctx;
    if (!ctx || (ctx.state !== 'running' && ahead <= 0.5)) return;
    const now = ctx.currentTime;
    const t1 = now + ahead;
    const fl = this.testing ? 0.5 : (PLACE[this.placeName] || PLACE.void).fire;
    if (this.fireNext < now) this.fireNext = now + 0.02;
    while (this.fireNext < t1) {
      if (fl > 0) this.crackle(this.fireNext, fl);
      this.fireNext += rnd(0.5, 0.04);
    }
    for (const name of ['murmur', 'baby', 'tick']) {
      if (!this.loopOn[name]) {
        delete this.loops[name];
        continue;
      }
      const l = this.loops[name] || (this.loops[name] = { next: now + 0.05, n: 0 });
      if (l.next < now) l.next = now + 0.02;
      while (l.next < t1) this['loop_' + name](l);
    }
    const tr = this.track;
    if (tr && !tr.dead && tr.run) {
      if (tr.next < now) tr.next = now + 0.05;
      while (tr.next < t1) tr.run(tr);
    }
  }

  // ───────────── briques sonores ─────────────

  /** Un éclat de bruit filtré (choc, frottement, souffle). */
  burst(t, { dur = 0.02, gain = 0.2, type = 'bandpass', f = 1000, f2 = 0, q = 1, attack = 0.002, out = null, brown = false, hold = 0 } = {}) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = brown ? this.brown : this.noise;
    src.loop = true;
    const fl = ctx.createBiquadFilter();
    fl.type = type;
    fl.frequency.setValueAtTime(f, t);
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + attack + hold + dur);
    fl.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    if (hold) g.gain.setValueAtTime(gain, t + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + dur);
    src.connect(fl);
    fl.connect(g);
    g.connect(out || this.bus.sfx);
    src.start(t, rnd(2));
    src.stop(t + attack + hold + dur + 0.05);
  }

  /** Une note brève qui s'éteint (bois frappé, cloche lointaine, goutte). */
  ping(t, { f = 220, f2 = 0, dur = 0.2, gain = 0.2, type = 'sine', attack = 0.003, out = null, glide = 0 } = {}) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + (glide || dur));
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur);
    o.connect(g);
    g.connect(out || this.bus.sfx);
    o.start(t);
    o.stop(t + attack + dur + 0.05);
  }

  /** Une note tenue, qui enfle et retombe. */
  swell(t, { f = 220, type = 'sine', dur = 3, gain = 0.05, attack = 1, release = 1.5, out = null } = {}) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.setValueAtTime(gain, t + Math.max(attack, dur - release));
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g);
    g.connect(out || this.bus.music);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  /** Une voix : une onde riche passée dans des formants. Sert au fredon, au murmure, à l'enfant. */
  voice(t, { f = 220, f2 = 0, fmid = 0, dur = 0.5, gain = 0.05, formants = [[320, 5, 1], [900, 6, 0.3]], lp = 1600, vib = 5, vibDepth = 10, attack = 0.08, release = 0.15, out = null, cents = 0 } = {}) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f, t);
    if (fmid) {
      o.frequency.linearRampToValueAtTime(fmid, t + dur * 0.35);
      o.frequency.linearRampToValueAtTime(f2 || f, t + dur);
    } else if (f2) o.frequency.linearRampToValueAtTime(f2, t + dur);
    o.detune.value = cents;
    if (vib) {
      const l = ctx.createOscillator();
      l.frequency.value = vib;
      const lg = ctx.createGain();
      lg.gain.setValueAtTime(0, t);
      lg.gain.linearRampToValueAtTime(vibDepth, t + Math.min(dur, 0.5));
      l.connect(lg);
      lg.connect(o.detune);
      l.start(t);
      l.stop(t + dur + 0.1);
    }
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = lp;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.setValueAtTime(gain, t + Math.max(attack, dur - release));
    g.gain.linearRampToValueAtTime(0, t + dur);
    for (const [ff, q, a] of formants) {
      const b = ctx.createBiquadFilter();
      b.type = 'bandpass';
      b.frequency.value = ff;
      b.Q.value = q;
      const bg = ctx.createGain();
      bg.gain.value = a;
      o.connect(b);
      b.connect(bg);
      bg.connect(low);
    }
    low.connect(g);
    g.connect(out || this.bus.sfx);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  /** Une cloche d'église, entendue de loin : des partiels inharmoniques qui s'éteignent chacun à son rythme. */
  bell(t, { f = 196, gain = 0.1, dur = 4.5, lp = 1500 } = {}) {
    const ctx = this.ctx;
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = lp;
    low.connect(this.bus.sfx);
    const parts = [[0.5, 0.9, 1.2], [1, 1, 1], [1.183, 0.55, 0.8], [1.506, 0.35, 0.6], [2, 0.45, 0.5], [2.514, 0.2, 0.35], [2.662, 0.15, 0.3], [3.011, 0.1, 0.25], [4.166, 0.05, 0.15]];
    for (const [r, a, d] of parts) {
      const o = ctx.createOscillator();
      o.frequency.value = f * r * (1 + rnd(0.002, -0.002));
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain * a * 0.4, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * d);
      o.connect(g);
      g.connect(low);
      o.start(t);
      o.stop(t + dur * d + 0.05);
    }
    this.burst(t, { dur: 0.05, gain: gain * 0.25, f: 900, q: 0.8 });
  }

  crackle(t, level) {
    const big = Math.random() < 0.12;
    this.burst(t, { dur: big ? rnd(0.05, 0.02) : rnd(0.014, 0.003), gain: level * (big ? rnd(0.3, 0.15) : rnd(0.16, 0.03)), type: 'highpass', f: rnd(4200, 1400), out: this.amb.fire });
    if (big) this.ping(t, { f: rnd(200, 120), dur: 0.05, gain: level * 0.1, out: this.amb.fire });
  }

  wood(t, f = 110, gain = 0.3, dur = 0.12) {
    this.ping(t, { f, f2: f * 0.62, dur, gain });
    this.burst(t, { dur: 0.03, gain: gain * 0.5, type: 'lowpass', f: 900 });
  }

  creak(t, { f = 260, dur = 1.2, gain = 0.05, bp = 1100 } = {}) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f, t);
    const steps = Math.max(3, Math.floor(dur * 6));
    for (let i = 1; i <= steps; i++) o.frequency.linearRampToValueAtTime(f * rnd(1.12, 0.9), t + (dur * i) / steps);
    const b = ctx.createBiquadFilter();
    b.type = 'bandpass';
    b.frequency.value = bp;
    b.Q.value = 7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    for (let i = 1; i < steps; i++) g.gain.linearRampToValueAtTime(gain * 1.8 * rnd(1, 0.25), t + (dur * i) / steps);
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(b);
    b.connect(g);
    g.connect(this.bus.sfx);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  hum(t, phrase, { gain = 0.06, out = null, tempo = 1 } = {}) {
    let x = t;
    for (const [n, d, flat] of phrase) {
      this.voice(x, { f: D4 * SEMI(n), dur: d * tempo * 0.96, gain, cents: flat ? -42 : 0, out, attack: 0.12, release: 0.2, vibDepth: 9, formants: [[420, 1.1, 1], [1100, 2.5, 0.22]], lp: 1500 });
      x += d * tempo;
    }
    return x;
  }

  // ───────────── boucles ─────────────

  loop_murmur(l) {
    const d = rnd(0.3, 0.12);
    this.voice(l.next, { f: rnd(128, 104), dur: d, gain: 0.12, formants: [[rnd(650, 380), 4, 1], [rnd(1500, 1000), 5, 0.3]], lp: 620, vib: 0, attack: 0.03, release: 0.05 });
    l.next += d + (Math.random() < 0.16 ? rnd(0.7, 0.35) : 0.03);
  }

  loop_baby(l) {
    const d = rnd(1.1, 0.6);
    const f = rnd(450, 400);
    this.voice(l.next, { f, fmid: f * 1.22, f2: f * 0.86, dur: d, gain: 0.075, formants: [[950, 4, 1], [1500, 5, 0.5], [2700, 6, 0.18]], lp: 2400, vib: 7, vibDepth: 18, attack: 0.1, release: 0.3 });
    l.n++;
    l.next += d + (l.n % 4 === 0 ? rnd(1.6, 0.9) : rnd(0.6, 0.3));
  }

  loop_tick(l) {
    const n = 6 + Math.floor(rnd(4));
    for (let i = 0; i < n; i++) this.burst(l.next + i * 0.17, { dur: 0.006, gain: 0.4, f: 2600, q: 5, attack: 0.001 });
    l.next += n * 0.17 + rnd(5, 2.6);
  }

  // ───────────── effets ─────────────

  sfx(name) {
    if (name === 'murmur' || name === 'baby' || name === 'tick') {
      this.loopOn[name] = true;
      return;
    }
    if (name === 'murmurStop' || name === 'babyStop' || name === 'tickStop') {
      this.loopOn[name.slice(0, -4)] = false;
      return;
    }
    if (!this.live || this.ctx.state !== 'running') return;
    const fn = this['fx_' + name];
    if (fn) fn.call(this, this.ctx.currentTime + 0.03);
  }

  tell(name) {
    if (!this.live || this.ctx.state !== 'running') return;
    if (name === 'hum') this.hum(this.ctx.currentTime + 0.05, GWERZ[0].slice(0, 4), { gain: 0.075 });
  }

  fx_knock(t) {
    this.wood(t, 105, 0.34, 0.16);
  }
  fx_bar(t) {
    this.burst(t, { dur: 0.5, gain: 0.07, f: 380, f2: 620, q: 2, attack: 0.08 });
    this.wood(t + 0.62, 80, 0.26, 0.2);
  }
  fx_axle(t) {
    this.creak(t, { f: 300, dur: 1.5, gain: 0.11, bp: 950 });
    this.creak(t + 1.7, { f: 250, dur: 1.1, gain: 0.09, bp: 900 });
  }
  fx_axleAway(t) {
    for (let i = 0; i < 4; i++) this.creak(t + i * 1.5, { f: 290 - i * 14, dur: 1.2, gain: 0.1 * Math.pow(0.6, i), bp: 900 - i * 110 });
  }
  fx_stones(t) {
    let x = t;
    for (let i = 0; i < 6; i++) {
      this.ping(x, { f: rnd(95, 60), f2: 45, dur: 0.14, gain: rnd(0.16, 0.08) });
      this.burst(x, { dur: 0.06, gain: 0.07, type: 'lowpass', f: 420 });
      x += rnd(0.7, 0.22);
    }
  }
  fx_box(t) {
    this.wood(t, 310, 0.16, 0.05);
    this.wood(t + 0.14, 240, 0.2, 0.07);
  }
  fx_knife(t) {
    this.burst(t, { dur: 0.3, gain: 0.22, type: 'bandpass', f: 3200, f2: 2300, q: 1.5, attack: 0.06 });
    this.ping(t + 0.5, { f: 900, dur: 0.03, gain: 0.06 });
  }
  fx_cloth(t) {
    this.burst(t, { dur: 0.35, gain: 0.24, type: 'lowpass', f: 1300, attack: 0.12 });
    this.burst(t + 0.4, { dur: 0.3, gain: 0.16, type: 'lowpass', f: 1000, attack: 0.1 });
  }
  fx_dog(t) {
    this.burst(t, { dur: 0.16, gain: 0.08, type: 'lowpass', f: 700, attack: 0.04 });
    this.voice(t + 0.22, { f: 330, f2: 250, dur: 0.55, gain: 0.13, formants: [[600, 4, 1], [1300, 5, 0.3]], lp: 1500, vib: 9, vibDepth: 25, attack: 0.08, release: 0.3 });
  }
  fx_cradle(t) {
    this.creak(t, { f: 170, dur: 0.5, gain: 0.14, bp: 1300 });
    this.creak(t + 0.75, { f: 150, dur: 0.55, gain: 0.12, bp: 1150 });
  }
  strokes(t, n, o = {}) {
    for (let i = 0; i < n; i++) this.bell(t + i * 1.9, o);
  }
  fx_bell10(t) {
    this.strokes(t, 10, { gain: 0.1 });
  }
  fx_bell11(t) {
    this.strokes(t, 11, { gain: 0.1 });
  }
  fx_bellMidnightStart(t) {
    this.bell(t, { gain: 0.11 });
  }
  fx_bellStroke(t) {
    this.bell(t, { gain: 0.11 });
  }
  fx_bell12last(t) {
    this.bell(t, { gain: 0.14, dur: 7 });
  }
  fx_silence(t) {
    const q = this.quiet.gain;
    q.cancelScheduledValues(t);
    q.setTargetAtTime(0.02, t, 0.09);
    q.setTargetAtTime(1, t + 3.2, 1.4);
  }
  fx_cry(t) {
    // un cri bref, étouffé par la distance : jamais fort, jamais soudain
    this.voice(t, { f: 520, f2: 330, dur: 0.75, gain: 0.12, formants: [[800, 4, 1], [1250, 5, 0.4]], lp: 1000, vib: 0, attack: 0.07, release: 0.4 });
  }
  fx_candleMove(t) {
    this.burst(t, { dur: 0.22, gain: 0.05, f: 700, q: 1.2, attack: 0.05 });
    this.wood(t + 0.3, 260, 0.1, 0.05);
    this.burst(t + 0.55, { dur: 0.22, gain: 0.05, f: 620, q: 1.2, attack: 0.05 });
    this.wood(t + 0.85, 230, 0.1, 0.05);
  }
  fx_card(t) {
    this.burst(t, { dur: 0.014, gain: rnd(0.28, 0.2), type: 'highpass', f: rnd(1800, 1200), attack: 0.001 });
    this.ping(t + 0.004, { f: rnd(280, 220), f2: 150, dur: 0.04, gain: 0.14 });
  }
  fx_deal(t) {
    for (let i = 0; i < 6; i++) this.burst(t + i * 0.09 + rnd(0.02), { dur: 0.02, gain: 0.13, type: 'highpass', f: rnd(2600, 1500), attack: 0.002 });
  }
  fx_drum(t) {
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) this.ping(t + r * 0.62 + i * 0.085, { f: 210 + i * 14, f2: 150, dur: 0.035, gain: 0.11 });
  }

  // ───────────── musique ─────────────

  music(name) {
    name = name || null;
    if (name === this.musicName) return;
    this.musicName = name;
    if (!this.ctx) return;
    if (this.track) this.track.stop(name ? 2.5 : 4);
    this.track = name ? this.makeTrack(name) : null;
  }

  makeTrack(name) {
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, t);
    out.gain.linearRampToValueAtTime(1, t + 3.5);
    out.connect(this.bus.music);
    const nodes = [];
    /** Un bourdon : une note tenue, filtrée, qui respire. */
    const drone = (f, type, gain, lp = 0, breathe = 0.05) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = gain;
      let last = o;
      if (lp) {
        const fl = ctx.createBiquadFilter();
        fl.type = 'lowpass';
        fl.frequency.value = lp;
        o.connect(fl);
        last = fl;
      }
      last.connect(g);
      g.connect(out);
      const l = ctx.createOscillator();
      l.frequency.value = breathe * rnd(1.3, 0.8);
      const lg = ctx.createGain();
      lg.gain.value = gain * 0.35;
      l.connect(lg);
      lg.connect(g.gain);
      o.start(t);
      l.start(t);
      nodes.push(o, l);
    };
    const tr = {
      name,
      out,
      next: t + 2,
      step: 0,
      dead: false,
      run: null,
      stop: (fade) => {
        tr.dead = true;
        const now = ctx.currentTime;
        out.gain.cancelScheduledValues(now);
        out.gain.setTargetAtTime(0, now, fade / 3);
        for (const n of nodes) {
          try {
            n.stop(now + fade + 0.5);
          } catch {
            /* déjà arrêté */
          }
        }
        setTimeout(() => out.disconnect(), (fade + 1) * 1000);
      },
    };
    const pad = () => {
      drone(D3, 'sine', 0.03);
      drone(D3 * 1.5, 'sine', 0.02);
    };
    if (name === 'road') {
      drone(D2, 'sawtooth', 0.07, 230);
      drone(D2 * 1.5, 'sawtooth', 0.04, 300);
      drone(D3, 'sine', 0.035);
      const notes = [0, -2, -5, 3, 0, 7];
      tr.run = (x) => {
        this.ping(x.next, { f: D4 * SEMI(notes[x.step++ % notes.length]), dur: 3.5, gain: 0.035, attack: 0.02, out });
        x.next += rnd(15, 9);
      };
    } else if (name === 'room') {
      pad();
      const notes = [3, -2, 2, 5];
      tr.next = t + 8;
      tr.run = (x) => {
        this.swell(x.next, { f: D3 * SEMI(notes[x.step++ % notes.length]), dur: 7, gain: 0.018, attack: 2.5, release: 3.5, out });
        x.next += rnd(26, 14);
      };
    } else if (name === 'hum') {
      pad();
      tr.next = t + 1.5;
      tr.run = (x) => {
        const end = this.hum(x.next, GWERZ[x.step++ % 2], { out });
        x.next = end + rnd(6, 3);
      };
    } else if (name === 'memory') {
      drone(D2, 'sine', 0.05);
      drone(D4 * 2, 'sine', 0.011);
      drone(D4 * 2 + 2.5, 'sine', 0.011);
      drone(D4 * 3, 'sine', 0.006);
      const notes = [24, 19, 27, 22];
      tr.run = (x) => {
        this.ping(x.next, { f: D4 * SEMI(notes[x.step++ % notes.length]), dur: 4.5, gain: 0.013, attack: 0.03, out });
        x.next += rnd(10, 6);
      };
    } else if (name === 'midnight') {
      drone(D2, 'sawtooth', 0.055, 200);
      drone(D2 * SEMI(1), 'sine', 0.032);
      drone(D2 * 0.75, 'sine', 0.036);
      tr.next = t + 1;
      tr.run = (x) => {
        this.ping(x.next, { f: 58, f2: 40, dur: 0.16, gain: 0.08, attack: 0.012, out });
        this.ping(x.next + 0.3, { f: 52, f2: 38, dur: 0.14, gain: 0.05, attack: 0.012, out });
        x.next += 1.25;
      };
    } else if (name === 'release') {
      drone(D2, 'sine', 0.04);
      drone(D3, 'sine', 0.03);
      drone(D3 * 1.5, 'sine', 0.025);
      drone(D4 * SEMI(4), 'sine', 0.014, 0, 0.08);
      const figs = [[12, 16], [7, 12], [16, 19], [12, 7]];
      tr.next = t + 5;
      tr.run = (x) => {
        const [a, b] = figs[x.step++ % figs.length];
        this.ping(x.next, { f: D4 * SEMI(a), dur: 3, gain: 0.02, type: 'triangle', attack: 0.04, out });
        this.ping(x.next + 0.9, { f: D4 * SEMI(b), dur: 4, gain: 0.02, type: 'triangle', attack: 0.04, out });
        x.next += rnd(11, 7);
      };
    } else if (name === 'epilogue') {
      pad();
      tr.next = t + 3;
      tr.run = (x) => {
        const end = this.hum(x.next, GWERZ[x.step++ % 2], { out, gain: 0.055, tempo: 1.25 });
        x.next = end + rnd(12, 8);
      };
    }
    return tr;
  }
}
