// La scène : une salle de ferme, la nuit, peinte à la lumière des chandelles.
// Tout est dessiné par le programme (aucune image). Chaque image est composée en quatre passes :
//   1. la matière — murs, bois, visages, peints comme en plein jour (`art/room.js`, `art/figures.js`, `art/outside.js`) ;
//   2. la lumière — une carte d'éclairage basse définition (ambiance froide, flammes chaudes), multipliée sur la matière ;
//   3. l'émission — flammes, braises, halos, poussières : ce qui éclaire n'est pas assombri ;
//   4. le tirage — grain du papier, vignette, voile.
//
// Repère monde : x 0→1600 (gauche→droite), y 0→1000 puis la table qui se prolonge vers le bas.
// Le joueur est assis au bout de la table, dos à la porte : on ne le voit jamais.

import { css, clamp, mix } from './art/kit.js';
import { makeTextures } from './art/textures.js';
import * as room from './art/room.js';
import * as outside from './art/outside.js';
import { CAMS, CANDLE_POS, SEAT_POS } from './art/layout.js';

export class Stage {
  constructor(canvas) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.lcv = document.createElement('canvas'); // carte d'éclairage
    this.lctx = this.lcv.getContext('2d', { alpha: false });
    this.tex = makeTextures(this.ctx);
    this.cam = { ...CAMS.black };
    this.camTo = { ...CAMS.black };
    this.camName = 'black';
    this.fade = 1; // voile noir
    this.fadeTo = 1;
    this.play = false; // mode « jeu » : la table occupe le bas de l'écran
    this.t = 0;
    this.reduce = false;
    this.candles = { 0: 12, 1: 12, 2: 12, 3: 12, 4: 12 };
    this.candleShown = { ...this.candles };
    this.looks = { m: 'table', n: 'table', f: 'table' };
    this.fans = { 1: 0, 2: 0, 3: 0 };
    this.memory = 0;
    this.gutter = 0;
    this.flare = {};
    this.lips = 0;
    this.hidden = {};
    this.uncovered = false;
    this.running = false;
    this.last = 0;
    this.dirty = true;
    // Qualité : 2 = tout ; 1 = sans fumée ni poussières, hachures plus rares ; 0 = définition réduite.
    // Elle ne fait que baisser, si l'appareil peine à tenir la cadence.
    this.q = 2;
    this.cost = 0;
    this.slow = 0;
    this.motes = [];
    for (let i = 0; i < 46; i++) {
      const r = (k) => {
        const x = Math.sin((i + 1) * 91.7 + k * 37.3) * 43758.5453;
        return x - Math.floor(x);
      };
      this.motes.push({ x: 300 + r(1) * 1000, y: 250 + r(2) * 520, ph: r(3) * 6.28, sp: 0.4 + r(4), sz: 0.7 + r(5) * 1.3 });
    }
    this.resize();
  }

  resize() {
    const cv = this.cv;
    const cw = cv.clientWidth || window.innerWidth;
    const ch = cv.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (this.q === 0) dpr = Math.min(dpr, 1.25);
    // Budget de pixels : au-delà, on réduit la définition plutôt que de saturer la mémoire graphique.
    const budget = this.q === 0 ? 1400000 : 2800000;
    if (cw * ch * dpr * dpr > budget) dpr = Math.sqrt(budget / (cw * ch));
    const w = Math.round(cw * dpr);
    const h = Math.round(ch * dpr);
    // Rien n'a changé (barre d'adresse, clavier refermé…) : on ne réalloue pas la surface de dessin.
    if (w === cv.width && h === cv.height && cw === this.W && ch === this.H) return;
    this.dpr = dpr;
    this.W = cw;
    this.H = ch;
    cv.width = w;
    cv.height = h;
    this.dirty = true;
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = (now) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      // Sous un écran plein (pause, réglages), la scène n'est presque plus visible : on la redessine au ralenti.
      if (this.veil === undefined) this.veil = document.getElementById('overlay');
      const veiled = !!this.veil && !this.veil.hidden && !this.veil.classList.contains('clear');
      const every = veiled ? 250 : this.reduce ? 200 : this.q === 0 ? 50 : 33;
      const gap = now - this.last;
      if (gap < every) return;
      const dt = Math.min(0.1, gap / 1000);
      this.last = now;
      this.update(dt);
      const t0 = performance.now();
      this.draw();
      this.measure(performance.now() - t0, veiled, gap);
    };
    this.raf = requestAnimationFrame(loop);
  }

  /**
   * Suit le coût du dessin ; si l'appareil ne tient pas la cadence, on baisse d'un cran (une fois pour toutes).
   * Deux signes : le temps passé à dessiner (processeur), et l'écart réel entre deux images — sur tablette, c'est
   * souvent le processeur graphique qui peine, et seul cet écart le montre.
   */
  measure(ms, veiled, gap = 0) {
    if (veiled || this.fade > 0.9 || this.noAdapt) return;
    this.cost += (ms - this.cost) * 0.08;
    const late = !this.reduce && gap > 75 && gap < 500; // au-delà : la page revenait de l'arrière-plan
    this.slow = this.cost > 24 || late ? this.slow + 1 : Math.max(0, this.slow - 2);
    if (this.slow > 45 && this.q > 0) {
      this.q--;
      this.slow = 0;
      this.cost = 12;
      this.W = 0; // force le recalcul de la définition
      this.resize();
    }
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  // ───────────── commandes ─────────────

  setCam(name, instant = false) {
    const c = CAMS[name] || CAMS.wide;
    this.camName = name;
    if (c.black) {
      this.fadeTo = 1;
    } else {
      this.fadeTo = 0;
      this.camTo = { ...c };
      this.memoryTo = c.memory ? 1 : 0;
      if (this.fade > 0.98 || instant) this.cam = { ...c }; // on ne « voyage » pas dans le noir
    }
    if (instant) {
      this.fade = this.fadeTo;
      this.memory = this.memoryTo || 0;
    }
  }

  setPlay(on) {
    this.play = on;
  }

  setLook(who, target) {
    this.looks[who] = target;
  }

  setCandles(view, instant = false) {
    this.candles = { ...view };
    if (instant) this.candleShown = { ...view };
  }

  setFans(f) {
    this.fans = { ...f };
  }

  light(kind) {
    if (kind === 'gutter') this.gutter = 1;
  }

  flareAt(seat) {
    this.flare[seat] = 1;
  }

  /** Coordonnées écran (CSS px) d'un point du monde, pour poser des éléments d'interface. */
  toScreen(wx, wy) {
    const v = this.viewOf(this.cam);
    return [(wx - v.x0) * v.s, (wy - v.y0) * v.s];
  }

  /** Vrai sur un écran large et assez haut (tablette en paysage) : la salle en haut, le jeu de cartes en bas. */
  get split() {
    return this.play && this.W > this.H && this.H >= 560;
  }

  viewOf(c) {
    let s = Math.min(this.W / c.w, this.H / c.h);
    // Tablette en paysage, pendant la donne : on recule pour que les visages restent au-dessus des cartes.
    if (this.split && c.x < 2000) s = Math.min(s, (this.H * 0.6) / c.h);
    const ay = this.play ? Math.min(c.ay, 0.27) : c.ay;
    let y0 = c.y - (this.H * ay) / s;
    // Pendant la donne, les visages restent visibles sous la barre du haut, quel que soit le format d'écran.
    if (this.play && c.x < 2000) y0 = Math.min(y0, 330 - 58 / s);
    return { s, x0: c.x - this.W / 2 / s, y0 };
  }

  update(dt) {
    this.t += dt;
    const k = this.reduce ? 1 : 1 - Math.exp(-dt * 2.6);
    for (const p of ['x', 'y', 'w', 'h', 'ay']) {
      const d = this.camTo[p] - this.cam[p];
      // tout près du but, on s'y pose : le cadrage devient fixe, les couches du décor peuvent être gardées
      this.cam[p] = Math.abs(d) < (p === 'ay' ? 0.0004 : 0.3) ? this.camTo[p] : this.cam[p] + d * k;
    }
    const kf = this.reduce ? 1 : 1 - Math.exp(-dt * 3.2);
    this.fade += (this.fadeTo - this.fade) * kf;
    this.memory += ((this.memoryTo || 0) - this.memory) * kf;
    for (const i in this.candles) this.candleShown[i] += (this.candles[i] - this.candleShown[i]) * (this.reduce ? 1 : 1 - Math.exp(-dt * 2));
    this.gutter = Math.max(0, this.gutter - dt * 0.9);
    for (const i in this.flare) this.flare[i] = Math.max(0, this.flare[i] - dt * 0.7);
    this.lips = Math.max(0, this.lips - dt * 0.5);
    if (!this.reduce && this.q > 0) {
      for (const m of this.motes) {
        m.x += Math.sin(this.t * 0.31 * m.sp + m.ph) * dt * 7;
        m.y -= dt * (2.2 + m.sp * 2.4);
        if (m.y < 200) m.y = 760;
      }
    }
  }

  /** Vacillement d'une flamme (i = numéro de la chandelle, ou un autre entier pour une source quelconque). */
  flick(i) {
    if (this.reduce) return 0.94 * (1 - this.gutter * 0.5);
    const t = this.t;
    const f = 0.9 + 0.06 * Math.sin(t * 7.3 + i * 2.1) + 0.04 * Math.sin(t * 13.7 + i * 5.3) + 0.03 * Math.sin(t * 2.1 + i);
    return clamp(f * (1 - this.gutter * 0.75) + (this.flare[i] || 0) * 0.25, 0.15, 1.25);
  }

  /** Feu de l'âtre : plus lent, plus ample que les chandelles. */
  get fire() {
    return this.reduce ? 0.8 : 0.72 + 0.1 * Math.sin(this.t * 3.1) + 0.08 * Math.sin(this.t * 7.7);
  }

  /** Géométrie d'une chandelle : pied, hauteur de cire, position de la flamme, échelle. */
  candle(i) {
    const [x, by] = CANDLE_POS[i];
    const big = i === 4;
    const sc = i === 0 ? 1.5 : 1;
    const unit = big ? 7.2 : 6.2;
    const n = this.candleShown[i];
    const h = Math.max(3, n * unit);
    return { x, by, big, sc, unit, n, h, w: big ? 22 : 15, fx: x, fy: by - (h + 12) * sc, lit: n > 0.05 && !(i === 0 && this.hidden.candle0) };
  }

  // ───────────── dessin ─────────────

  draw() {
    const ctx = this.ctx;
    const { W, H, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = css([6, 5, 4]);
    ctx.fillRect(0, 0, W, H);
    if (this.fade < 0.995) {
      const v = this.viewOf(this.cam);
      this.v = v;
      const world = () => ctx.setTransform(dpr * v.s, 0, 0, dpr * v.s, -v.x0 * dpr * v.s, -v.y0 * dpr * v.s);
      const cx = this.cam.x;
      const scene = cx > 4000 ? outside.far : cx > 2300 ? outside.door : room.scene;
      // 1. la matière
      this.matter(scene, v, world);
      // 2. la lumière
      const lit = scene.lights ? scene.lights(this) : null;
      if (lit) this.shine(v, lit);
      // 3. l'émission
      if (scene.glow) {
        world();
        scene.glow(this, ctx);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
      // 4. le tirage : grain du papier, vignette
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.26;
      ctx.fillStyle = this.tex.grain;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      const g = ctx.createRadialGradient(W / 2, H * 0.42, Math.min(W, H) * 0.3, W / 2, H * 0.46, Math.max(W, H) * 0.82);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.6, 'rgba(0,0,0,0.26)');
      g.addColorStop(1, 'rgba(0,0,0,0.8)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      if (this.play) {
        // le bas de l'écran : le bois de la table s'assombrit là où reposent les cartes du joueur
        const top = this.split ? 0.5 : 0.4;
        const g2 = ctx.createLinearGradient(0, H * top, 0, H);
        g2.addColorStop(0, 'rgba(8,6,5,0)');
        g2.addColorStop(0.4, this.split ? 'rgba(8,6,5,0.42)' : 'rgba(8,6,5,0.66)');
        g2.addColorStop(1, 'rgba(8,6,5,0.88)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, H * top, W, H * (1 - top));
      }
    }
    if (this.fade > 0.005) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = `rgba(6,5,4,${clamp(this.fade, 0, 1)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  /**
   * Passe de matière. Les couches fixes d'une scène (murs, meubles, table) sont gardées en réserve tant que le
   * cadrage ne bouge pas : seules les couches vivantes (personnages, chandelles) sont repeintes à chaque image.
   */
  matter(scene, v, world) {
    const ctx = this.ctx;
    const cv = this.cv;
    if (!scene.back) {
      world();
      scene.paint(this, ctx);
      return;
    }
    const key = [scene.key(this), v.s, v.x0, v.y0, cv.width, cv.height, this.q].join('|');
    if (key !== this.layerKey) {
      this.layerKey = key;
      this.layerAge = 0;
    } else this.layerAge++;
    if (this.layerAge < 2 || this.noCache) {
      // le cadrage bouge encore : on peint tout directement
      world();
      scene.back(this, ctx);
      if (scene.mid) scene.mid(this, ctx);
      if (scene.front) scene.front(this, ctx);
      if (scene.top) scene.top(this, ctx);
      this.layersFor = null;
      return;
    }
    if (this.layersFor !== key) {
      const { dpr } = this;
      const make = (name, alpha, fn) => {
        const c = this[name] || (this[name] = document.createElement('canvas'));
        if (c.width !== cv.width || c.height !== cv.height) {
          c.width = cv.width;
          c.height = cv.height;
        }
        const x = c.getContext('2d', { alpha });
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.globalCompositeOperation = 'source-over';
        x.globalAlpha = 1;
        if (alpha) x.clearRect(0, 0, c.width, c.height);
        else {
          x.fillStyle = css([6, 5, 4]);
          x.fillRect(0, 0, c.width, c.height);
        }
        x.setTransform(dpr * v.s, 0, 0, dpr * v.s, -v.x0 * dpr * v.s, -v.y0 * dpr * v.s);
        fn(this, x);
      };
      make('layerBack', false, scene.back);
      if (scene.front) make('layerFront', true, scene.front);
      this.layersFor = key;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(this.layerBack, 0, 0);
    if (scene.mid) {
      world();
      scene.mid(this, ctx);
    }
    if (scene.front) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(this.layerFront, 0, 0);
    }
    if (scene.top) {
      world();
      scene.top(this, ctx);
    }
  }

  /**
   * Passe de lumière : on peint, en basse définition, l'ambiance puis chaque source (addition),
   * et on multiplie le tout sur la matière. L'agrandissement adoucit les bords : c'est le flou voulu.
   */
  shine(v, { ambient, lights, shades }) {
    const cv = this.cv;
    const lcv = this.lcv;
    const L = this.lctx;
    const div = this.q >= 2 ? 3 : 4;
    const lw = Math.max(48, Math.ceil(cv.width / div));
    const lh = Math.max(48, Math.ceil(cv.height / div));
    if (lcv.width !== lw || lcv.height !== lh) {
      lcv.width = lw;
      lcv.height = lh;
    }
    L.setTransform(1, 0, 0, 1, 0, 0);
    L.globalCompositeOperation = 'source-over';
    L.fillStyle = css(ambient);
    L.fillRect(0, 0, lw, lh);
    const k = (lw / this.W) * v.s;
    L.setTransform(k, 0, 0, k, -v.x0 * k, -v.y0 * k);
    L.globalCompositeOperation = 'lighter';
    for (const l of lights) {
      if (l.a <= 0.004) continue;
      const g = L.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
      const c = l.c;
      const a = Math.min(1, l.a);
      g.addColorStop(0, css(c, a));
      g.addColorStop(0.09, css(c, a * 0.7));
      g.addColorStop(0.26, css(c, a * 0.36));
      g.addColorStop(0.52, css(c, a * 0.14));
      g.addColorStop(0.8, css(c, a * 0.035));
      g.addColorStop(1, css(c, 0));
      L.fillStyle = g;
      if (l.sy) {
        // source étirée (nappe de lumière sur une table, lueur d'une fenêtre haute)
        L.save();
        L.translate(l.x, l.y);
        L.scale(1, l.sy);
        L.translate(-l.x, -l.y);
        L.fillRect(l.x - l.r, l.y - l.r, 2 * l.r, 2 * l.r);
        L.restore();
      } else L.fillRect(l.x - l.r, l.y - l.r, 2 * l.r, 2 * l.r);
    }
    if (shades) {
      // ombres propres à la carte d'éclairage (ce que la lumière n'atteint pas)
      L.globalCompositeOperation = 'source-over';
      for (const sh of shades) sh(L);
    }
    const ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'multiply';
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(lcv, 0, 0, cv.width, cv.height);
    ctx.globalCompositeOperation = 'source-over';
  }

  /** Couleur de la lumière des flammes (le souvenir la refroidit). */
  get flameColor() {
    return this.memory > 0.01 ? mix([255, 196, 128], [176, 198, 232], this.memory * 0.9) : [255, 196, 128];
  }
}

export { CAMS, CANDLE_POS, SEAT_POS };
