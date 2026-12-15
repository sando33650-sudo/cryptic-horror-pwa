// La scène : une salle de ferme la nuit, gravée à la manière d'une linogravure éclairée à la chandelle.
// Tout est dessiné par le programme (aucune image) : des masses noires, et la lumière « taillée » dedans.
//
// Repère monde : x 0→1600 (gauche→droite), y 0→1000 puis la table qui se prolonge vers le bas.
// Le joueur est assis au bout de la table, dos à la porte : on ne le voit jamais.

const INK = [11, 9, 7];
const UMBER = [38, 25, 15];
const WOOD = [58, 37, 20];
const AMBER = [242, 165, 58];
const GLOW = [255, 213, 138];
const BONE = [233, 220, 192];
const SANG = [168, 54, 31];
const COLD = [70, 100, 135];

const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c, al = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${al})`;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/** Cadrages : centre visé, largeur et hauteur de monde à montrer au minimum, ancrage vertical à l'écran. */
const CAMS = {
  wide: { x: 800, y: 430, w: 840, h: 640, ay: 0.36 },
  room: { x: 800, y: 430, w: 840, h: 640, ay: 0.36 },
  table: { x: 800, y: 560, w: 800, h: 520, ay: 0.27 },
  m: { x: 800, y: 420, w: 430, h: 430, ay: 0.34 },
  f: { x: 500, y: 440, w: 430, h: 430, ay: 0.34 },
  n: { x: 1100, y: 440, w: 430, h: 430, ay: 0.34 },
  mort: { x: 1380, y: 470, w: 520, h: 420, ay: 0.36 },
  hearth: { x: 215, y: 430, w: 480, h: 460, ay: 0.38 },
  clock: { x: 470, y: 330, w: 330, h: 480, ay: 0.38 },
  litclos: { x: 765, y: 330, w: 460, h: 460, ay: 0.36 },
  mirror: { x: 1040, y: 270, w: 300, h: 330, ay: 0.36 },
  window: { x: 1315, y: 285, w: 330, h: 330, ay: 0.36 },
  cradle: { x: 360, y: 590, w: 340, h: 320, ay: 0.4 },
  dog: { x: 330, y: 730, w: 360, h: 300, ay: 0.4 },
  all: { x: 810, y: 440, w: 1560, h: 700, ay: 0.36 },
  door: { x: 3000, y: 430, w: 520, h: 640, ay: 0.38 },
  far: { x: 5000, y: 430, w: 760, h: 640, ay: 0.4 },
  black: { x: 800, y: 430, w: 840, h: 640, ay: 0.36, black: true },
  memory: { x: 800, y: 430, w: 760, h: 600, ay: 0.34, memory: true },
};

const SEAT_POS = {
  1: { x: 500, y: 440, who: 'f' },
  2: { x: 800, y: 415, who: 'm' },
  3: { x: 1100, y: 440, who: 'n' },
};
const CANDLE_POS = { 0: [800, 965], 1: [585, 712], 2: [800, 694], 3: [1015, 712], 4: [1225, 700] };
const LOOK = { player: [0, 0.5], table: [0, 1], mort: [1, 0.2], door: [0, 0.3], cradle: [-1, 0.6], m: [0, 0], n: [1, 0], f: [-1, 0] };

export class Stage {
  constructor(canvas) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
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
    this.noise = this.makeNoise();
    this.resize();
  }

  makeNoise() {
    const n = document.createElement('canvas');
    n.width = n.height = 128;
    const c = n.getContext('2d');
    const im = c.createImageData(128, 128);
    let s = 12345;
    for (let i = 0; i < im.data.length; i += 4) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const v = 105 + ((s >>> 24) & 127);
      im.data[i] = im.data[i + 1] = im.data[i + 2] = v;
      im.data[i + 3] = 255;
    }
    c.putImageData(im, 0, 0);
    return n;
  }

  resize() {
    const cv = this.cv;
    const cw = cv.clientWidth || window.innerWidth;
    const ch = cv.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Budget de pixels : au-delà, on réduit la définition plutôt que de saturer la mémoire graphique.
    const budget = 2800000;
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
      const every = veiled ? 250 : this.reduce ? 200 : 33;
      if (now - this.last < every) return;
      const dt = Math.min(0.1, (now - this.last) / 1000);
      this.last = now;
      this.update(dt);
      this.draw();
    };
    this.raf = requestAnimationFrame(loop);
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

  viewOf(c) {
    const s = Math.min(this.W / c.w, this.H / c.h);
    const ay = this.play ? Math.min(c.ay, 0.27) : c.ay;
    let y0 = c.y - (this.H * ay) / s;
    // Pendant la donne, les visages restent visibles sous la barre du haut, quel que soit le format d'écran.
    if (this.play && c.x < 2000) y0 = Math.min(y0, 330 - 58 / s);
    return { s, x0: c.x - this.W / 2 / s, y0 };
  }

  update(dt) {
    this.t += dt;
    const k = this.reduce ? 1 : 1 - Math.exp(-dt * 2.6);
    for (const p of ['x', 'y', 'w', 'h', 'ay']) this.cam[p] += (this.camTo[p] - this.cam[p]) * k;
    const kf = this.reduce ? 1 : 1 - Math.exp(-dt * 3.2);
    this.fade += (this.fadeTo - this.fade) * kf;
    this.memory += ((this.memoryTo || 0) - this.memory) * kf;
    for (const i in this.candles) this.candleShown[i] += (this.candles[i] - this.candleShown[i]) * (this.reduce ? 1 : 1 - Math.exp(-dt * 2));
    this.gutter = Math.max(0, this.gutter - dt * 0.9);
    for (const i in this.flare) this.flare[i] = Math.max(0, this.flare[i] - dt * 0.7);
    this.lips = Math.max(0, this.lips - dt * 0.5);
  }

  flick(i) {
    if (this.reduce) return 0.94 * (1 - this.gutter * 0.5);
    const t = this.t;
    const f = 0.9 + 0.06 * Math.sin(t * 7.3 + i * 2.1) + 0.04 * Math.sin(t * 13.7 + i * 5.3) + 0.03 * Math.sin(t * 2.1 + i);
    return clamp(f * (1 - this.gutter * 0.75) + (this.flare[i] || 0) * 0.25, 0.15, 1.25);
  }

  // ───────────── dessin ─────────────

  draw() {
    const ctx = this.ctx;
    const { W, H, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = css(INK);
    ctx.fillRect(0, 0, W, H);
    if (this.fade < 0.995) {
      const v = this.viewOf(this.cam);
      ctx.save();
      ctx.scale(v.s, v.s);
      ctx.translate(-v.x0, -v.y0);
      this.v = v;
      const cx = this.cam.x;
      if (cx > 4000) this.drawFar(ctx);
      else if (cx > 2300) this.drawDoor(ctx);
      else this.drawRoom(ctx);
      ctx.restore();
      // grain de papier
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = this.pattern || (this.pattern = ctx.createPattern(this.noise, 'repeat'));
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      // vignette
      const g = ctx.createRadialGradient(W / 2, H * 0.4, Math.min(W, H) * 0.25, W / 2, H * 0.45, Math.max(W, H) * 0.8);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,0.78)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      if (this.play) {
        // le bas de l'écran : le bois de la table, sombre, où reposent les cartes
        const g2 = ctx.createLinearGradient(0, H * 0.4, 0, H);
        g2.addColorStop(0, 'rgba(8,6,5,0)');
        g2.addColorStop(0.35, 'rgba(8,6,5,0.72)');
        g2.addColorStop(1, 'rgba(8,6,5,0.9)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, H * 0.4, W, H * 0.6);
      }
    }
    if (this.fade > 0.005) {
      ctx.fillStyle = `rgba(6,5,4,${clamp(this.fade, 0, 1)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  poly(ctx, pts, fill) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  /** Contour organique passant par les points (courbes lissées). */
  blob(ctx, pts, fill, stroke, lw) {
    const n = pts.length / 2;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const x0 = pts[((i - 1 + n) % n) * 2], y0 = pts[((i - 1 + n) % n) * 2 + 1];
      const x1 = pts[i * 2], y1 = pts[i * 2 + 1];
      const x2 = pts[((i + 1) % n) * 2], y2 = pts[((i + 1) % n) * 2 + 1];
      const x3 = pts[((i + 2) % n) * 2], y3 = pts[((i + 2) % n) * 2 + 1];
      if (i === 0) ctx.moveTo(x1, y1);
      ctx.bezierCurveTo(x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6, x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6, x2, y2);
    }
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 2;
      ctx.stroke();
    }
  }

  /** Hachures de lumière dans le chemin courant (l'effet « taille de gouge »). */
  hatch(ctx, path, x, y, w, h, angle, gap, color, lw = 1.4, jitter = 0.5) {
    ctx.save();
    path();
    ctx.clip();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(angle);
    const r = Math.hypot(w, h) / 2;
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    let k = 0;
    for (let yy = -r; yy <= r; yy += gap) {
      k++;
      const a = ((k * 7919) % 13) / 13;
      const b = ((k * 104729) % 17) / 17;
      ctx.moveTo(-r + a * r * jitter, yy);
      ctx.lineTo(r - b * r * jitter, yy);
    }
    ctx.stroke();
    ctx.restore();
  }

  warm(k, i = 0) {
    // couleur d'une surface éclairée par une flamme, k = exposition (0..1)
    const f = clamp(k * this.flick(i), 0, 1.2);
    const base = this.memory > 0.01 ? mix(AMBER, [150, 175, 200], this.memory * 0.8) : AMBER;
    return mix(UMBER, mix(base, GLOW, clamp(f - 0.7, 0, 0.5)), clamp(f, 0, 1));
  }

  drawRoom(ctx) {
    const P = this.poly.bind(this);
    const fl = this.flick(9);
    const fire = this.reduce ? 0.8 : 0.72 + 0.1 * Math.sin(this.t * 3.1) + 0.08 * Math.sin(this.t * 7.7);
    const mem = this.memory;

    // mur du fond : chaux salie, plus claire au centre où porte la lumière des chandelles
    const g = ctx.createRadialGradient(800, 560, 60, 800, 520, 900);
    g.addColorStop(0, css(mix(UMBER, AMBER, 0.2 * fl)));
    g.addColorStop(0.45, css(mix(INK, UMBER, 0.75)));
    g.addColorStop(1, css(INK));
    ctx.fillStyle = g;
    ctx.fillRect(-400, -400, 2400, 1000);
    // lueur de l'âtre sur le mur de gauche
    const gh = ctx.createRadialGradient(215, 520, 20, 215, 480, 420);
    gh.addColorStop(0, css(mix(SANG, AMBER, 0.5), 0.5 * fire));
    gh.addColorStop(1, css(SANG, 0));
    ctx.fillStyle = gh;
    ctx.fillRect(-300, 0, 900, 700);
    // poutres
    for (let i = 0; i < 6; i++) {
      const x = -200 + i * 400;
      P(ctx, [x, -400, x + 70, -400, x + 96, 92, x + 26, 92], css(INK));
    }
    P(ctx, [-400, 60, 2000, 60, 2000, 104, -400, 104], css(mix(INK, UMBER, 0.35)));
    this.hatch(ctx, () => { ctx.beginPath(); ctx.rect(-400, 60, 2400, 44); }, 300, 60, 1000, 44, 0.02, 9, css(mix(UMBER, AMBER, 0.14 * fl)), 1.2);

    this.drawHearth(ctx, fire);
    this.drawClock(ctx, fl);
    this.drawLitClos(ctx, fl);
    this.drawMirror(ctx, fl);
    this.drawWindow(ctx);
    this.drawBench(ctx, fl);

    // sol de terre battue
    P(ctx, [-400, 590, 2000, 590, 2000, 1200, -400, 1200], css(mix(INK, UMBER, 0.3)));
    this.hatch(ctx, () => { ctx.beginPath(); ctx.rect(-400, 590, 2400, 120); }, -400, 590, 2400, 120, 0, 14, css(mix(UMBER, AMBER, 0.08)), 1.2, 0.9);
    this.drawCradle(ctx, fire);
    this.drawDog(ctx, fire);

    // les trois vivants
    const order = [1, 3, 2];
    for (const seat of order) if (!this.hidden[seat]) this.drawFigure(ctx, seat);
    if (mem > 0.3) this.drawHatMan(ctx);

    this.drawTable(ctx, fl);
    for (const i of [1, 2, 3, 4, 0]) this.drawCandle(ctx, i);
    for (const seat of [1, 2, 3]) this.drawFan(ctx, seat);

    if (mem > 0.01) {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = `rgba(120,150,190,${0.55 * mem})`;
      ctx.fillRect(-400, -400, 2400, 3400);
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  drawHearth(ctx, fire) {
    const P = this.poly.bind(this);
    // manteau de la cheminée
    P(ctx, [40, 230, 390, 230, 390, 270, 40, 270], css(mix(INK, WOOD, 0.5 + 0.2 * fire)));
    P(ctx, [60, 270, 110, 270, 110, 590, 60, 590], css(mix(INK, WOOD, 0.4)));
    P(ctx, [320, 270, 370, 270, 370, 590, 320, 590], css(mix(INK, WOOD, 0.55 * fire)));
    P(ctx, [110, 270, 320, 270, 320, 590, 110, 590], css([14, 9, 7]));
    // braises et flammes
    const g = ctx.createRadialGradient(215, 560, 6, 215, 540, 130);
    g.addColorStop(0, css(GLOW, 0.95 * fire));
    g.addColorStop(0.35, css(AMBER, 0.6 * fire));
    g.addColorStop(1, css(SANG, 0));
    ctx.fillStyle = g;
    ctx.fillRect(100, 400, 230, 190);
    const t = this.reduce ? 0 : this.t;
    for (let i = 0; i < 4; i++) {
      const x = 170 + i * 28;
      const h = 60 + 26 * Math.sin(t * (4 + i) + i * 1.7) + 14 * Math.sin(t * 9.1 + i);
      this.blob(ctx, [x - 14, 585, x - 6, 585 - h * 0.5, x + 3, 585 - h, x + 9, 585 - h * 0.45, x + 15, 585], css(mix(AMBER, GLOW, 0.35 + 0.12 * i), 0.9));
    }
    P(ctx, [128, 580, 300, 580, 310, 592, 118, 592], css(INK));
    // trépied, marmite
    this.blob(ctx, [150, 470, 215, 455, 280, 470, 272, 520, 215, 536, 158, 520], css(INK));
    // les jours comptés au clou sur le manteau
    ctx.strokeStyle = css(mix(WOOD, BONE, 0.35 * fire));
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < 26; i++) {
      const x = 150 + i * 8;
      ctx.moveTo(x, 240);
      ctx.lineTo(x + (i % 5 === 4 ? -30 : 0), 260);
    }
    ctx.stroke();
    // la chaise de l'aîné, la veste pliée
    P(ctx, [392, 430, 402, 430, 404, 590, 394, 590], css(mix(INK, WOOD, 0.6 * fire)));
    P(ctx, [396, 520, 452, 524, 452, 538, 396, 534], css(mix(INK, WOOD, 0.5 * fire)));
    P(ctx, [448, 524, 456, 524, 456, 590, 448, 590], css(mix(INK, WOOD, 0.4 * fire)));
    this.blob(ctx, [388, 428, 410, 420, 416, 470, 410, 512, 390, 508], css(mix(INK, WOOD, 0.35 * fire)));
  }

  drawClock(ctx, fl) {
    const P = this.poly.bind(this);
    const c = css(mix(INK, WOOD, 0.45 + 0.2 * fl));
    P(ctx, [445, 150, 505, 150, 512, 590, 438, 590], c);
    P(ctx, [436, 132, 514, 132, 508, 152, 442, 152], css(mix(INK, WOOD, 0.6)));
    ctx.beginPath();
    ctx.arc(475, 205, 26, 0, 7);
    ctx.fillStyle = css(mix(UMBER, BONE, 0.42 * fl));
    ctx.fill();
    ctx.strokeStyle = css(INK);
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    // arrêtée sur quatre heures dix
    ctx.beginPath();
    ctx.moveTo(475, 205);
    ctx.lineTo(475 + 12 * Math.sin((4.17 / 12) * 6.283), 205 - 12 * Math.cos((4.17 / 12) * 6.283));
    ctx.moveTo(475, 205);
    ctx.lineTo(475 + 20 * Math.sin((10 / 60) * 6.283), 205 - 20 * Math.cos((10 / 60) * 6.283));
    ctx.stroke();
    P(ctx, [462, 270, 488, 270, 488, 470, 462, 470], css([10, 7, 6]));
    ctx.beginPath();
    ctx.arc(475, 440, 11, 0, 7);
    ctx.fillStyle = css(mix(UMBER, AMBER, 0.35 * fl));
    ctx.fill();
    P(ctx, [474, 290, 476, 290, 476, 432, 474, 432], css(mix(UMBER, AMBER, 0.3 * fl)));
  }

  drawLitClos(ctx, fl) {
    const P = this.poly.bind(this);
    const body = css(mix(INK, WOOD, 0.34 + 0.2 * fl));
    P(ctx, [590, 150, 940, 150, 940, 590, 590, 590], body);
    P(ctx, [580, 132, 950, 132, 950, 172, 580, 172], css(mix(INK, WOOD, 0.5 + 0.2 * fl)));
    // portes à claire-voie
    P(ctx, [612, 196, 742, 196, 742, 470, 612, 470], css([9, 7, 6]));
    P(ctx, [788, 196, 918, 196, 918, 470, 788, 470], css(mix([9, 7, 6], WOOD, 0.25)));
    const carve = css(mix(WOOD, AMBER, 0.6 * fl));
    ctx.strokeStyle = carve;
    ctx.lineWidth = 2.2;
    // roues et fuseaux
    for (const cx of [677, 853]) {
      ctx.beginPath();
      ctx.arc(cx, 250, 30, 0, 7);
      for (let k = 0; k < 8; k++) {
        ctx.moveTo(cx, 250);
        ctx.lineTo(cx + 30 * Math.cos((k * Math.PI) / 4), 250 + 30 * Math.sin((k * Math.PI) / 4));
      }
      ctx.stroke();
      for (let k = 0; k < 7; k++) {
        const x = cx - 48 + k * 16;
        ctx.beginPath();
        ctx.moveTo(x, 300);
        ctx.lineTo(x, 455);
        ctx.stroke();
      }
    }
    // cœurs au fronton, et l'inscription
    for (const cx of [640, 890]) {
      ctx.beginPath();
      ctx.moveTo(cx, 162);
      ctx.bezierCurveTo(cx - 14, 146, cx - 16, 138, cx, 146);
      ctx.bezierCurveTo(cx + 16, 138, cx + 14, 146, cx, 162);
      ctx.stroke();
    }
    ctx.fillStyle = carve;
    ctx.font = '13px "IM Fell English", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Y. RIOU — A. KERVELLA — 1912', 765, 158);
    // banc-coffre au pied du lit
    P(ctx, [600, 510, 930, 510, 936, 590, 594, 590], css(mix(INK, WOOD, 0.5 + 0.15 * fl)));
    // le chapeau rond, sur la planche
    this.blob(ctx, [826, 420, 853, 408, 880, 420, 880, 428, 826, 428], css(INK));
    P(ctx, [812, 428, 894, 428, 898, 434, 808, 434], css(mix(INK, COLD, 0.18)));
  }

  drawMirror(ctx, fl) {
    // un miroir sous un drap noir
    this.poly(ctx, [990, 200, 1090, 200, 1094, 340, 986, 340], css(mix(INK, WOOD, 0.45)));
    this.blob(ctx, [982, 196, 1040, 188, 1098, 196, 1104, 300, 1092, 352, 1060, 338, 1030, 358, 1000, 340, 980, 352], css([7, 6, 6]));
    ctx.strokeStyle = css(mix(INK, COLD, 0.35));
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      ctx.moveTo(1000 + i * 20, 206);
      ctx.quadraticCurveTo(1004 + i * 20, 270, 996 + i * 21, 334);
    }
    ctx.stroke();
    if (this.uncovered) {
      this.poly(ctx, [1000, 286, 1080, 290, 1082, 334, 1000, 334], css(mix(COLD, BONE, 0.35 * fl)));
    }
  }

  drawWindow(ctx) {
    const P = this.poly.bind(this);
    P(ctx, [1250, 200, 1380, 200, 1380, 365, 1250, 365], css(mix(INK, COLD, 0.42)));
    const g = ctx.createLinearGradient(0, 200, 0, 365);
    g.addColorStop(0, css(mix(INK, COLD, 0.55)));
    g.addColorStop(1, css(mix(INK, COLD, 0.2)));
    ctx.fillStyle = g;
    ctx.fillRect(1258, 208, 114, 149);
    P(ctx, [1312, 200, 1318, 200, 1318, 365, 1312, 365], css(INK));
    P(ctx, [1250, 278, 1380, 278, 1380, 284, 1250, 284], css(INK));
    // au loin, la barrière et quelque chose de pâle
    P(ctx, [1262, 340, 1368, 336, 1368, 357, 1262, 357], css([8, 9, 12]));
    this.blob(ctx, [1330, 322, 1348, 316, 1362, 324, 1362, 340, 1330, 340], css(mix(COLD, BONE, 0.3), 0.55));
  }

  drawBench(ctx, fl) {
    const P = this.poly.bind(this);
    // le banc
    P(ctx, [1210, 540, 1570, 540, 1570, 560, 1210, 560], css(mix(INK, WOOD, 0.5)));
    P(ctx, [1226, 560, 1244, 560, 1244, 590, 1226, 590], css(mix(INK, WOOD, 0.4)));
    P(ctx, [1536, 560, 1554, 560, 1554, 590, 1536, 590], css(mix(INK, WOOD, 0.3)));
    // la forme sous le drap : la tête vers la table
    const lit = this.flick(4) * (this.candleShown[4] > 0 ? 1 : 0);
    const cloth = css(mix(mix(UMBER, COLD, 0.25), BONE, clamp(0.52 * lit, 0, 0.8)));
    this.blob(ctx, [1218, 540, 1222, 500, 1250, 478, 1288, 482, 1310, 500, 1380, 494, 1450, 500, 1520, 490, 1552, 470, 1566, 500, 1568, 540], cloth);
    const body = () => this.blob(ctx, [1218, 540, 1222, 500, 1250, 478, 1288, 482, 1310, 500, 1380, 494, 1450, 500, 1520, 490, 1552, 470, 1566, 500, 1568, 540]);
    this.hatch(ctx, body, 1300, 480, 270, 62, -0.12, 7, css(INK, 0.55), 1.5);
    // plis qui tombent
    ctx.strokeStyle = css(INK, 0.7);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < 7; i++) {
      const x = 1250 + i * 48;
      ctx.moveTo(x, 500 + (i % 2) * 4);
      ctx.quadraticCurveTo(x + 6, 522, x - 4, 540);
    }
    ctx.stroke();
    if (this.uncoveredFace) {
      this.blob(ctx, [1236, 500, 1252, 486, 1276, 490, 1284, 508, 1262, 520, 1240, 516], css(mix(UMBER, BONE, 0.45 * lit)));
    }
    // l'assiette d'eau bénite, le brin de buis
    this.blob(ctx, [1178, 548, 1196, 544, 1214, 548, 1196, 554], css(mix(UMBER, BONE, 0.4 * fl)));
    ctx.strokeStyle = css(mix(INK, [70, 90, 50], 0.7));
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(1196, 548);
    ctx.quadraticCurveTo(1188, 530, 1200, 514);
    ctx.stroke();
  }

  drawCradle(ctx, fire) {
    const c = css(mix(INK, WOOD, 0.45 + 0.3 * fire));
    this.poly(ctx, [292, 566, 432, 566, 420, 628, 304, 628], c);
    this.blob(ctx, [288, 632, 360, 648, 436, 632, 436, 642, 360, 660, 288, 642], css(mix(INK, WOOD, 0.4 * fire)));
    this.poly(ctx, [292, 566, 300, 530, 330, 530, 334, 566], css(mix(INK, WOOD, 0.5 * fire)));
    this.blob(ctx, [336, 566, 380, 556, 428, 566], css(mix(UMBER, BONE, 0.3 * fire)));
    ctx.strokeStyle = css(mix(WOOD, AMBER, 0.3 * fire));
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      ctx.moveTo(312 + i * 20, 574);
      ctx.lineTo(314 + i * 19, 622);
    }
    ctx.stroke();
  }

  drawDog(ctx, fire) {
    // un chien noir couché, le museau blanc
    this.blob(ctx, [236, 772, 262, 742, 318, 734, 372, 742, 404, 760, 412, 782, 250, 786], css([9, 8, 7]));
    this.blob(ctx, [388, 752, 414, 744, 436, 756, 440, 772, 412, 780, 392, 772], css([9, 8, 7]));
    this.blob(ctx, [422, 762, 440, 760, 446, 770, 432, 776], css(mix(UMBER, BONE, 0.45 * fire)));
    ctx.fillStyle = css(mix(AMBER, GLOW, 0.5), 0.8 * fire);
    ctx.beginPath();
    ctx.arc(416, 757, 1.8, 0, 7);
    ctx.fill();
  }

  drawTable(ctx, fl) {
    const far = 650;
    // plateau
    ctx.beginPath();
    ctx.moveTo(430, far);
    ctx.lineTo(1170, far);
    ctx.lineTo(1470, 1150);
    ctx.lineTo(1470, 3400);
    ctx.lineTo(130, 3400);
    ctx.lineTo(130, 1150);
    ctx.closePath();
    const g = ctx.createRadialGradient(800, 760, 30, 800, 820, 620);
    g.addColorStop(0, css(mix(WOOD, AMBER, 0.5 * fl)));
    g.addColorStop(0.4, css(mix(UMBER, WOOD, 0.75)));
    g.addColorStop(1, css(mix(INK, UMBER, 0.6)));
    ctx.fillStyle = g;
    ctx.fill();
    // veines du bois
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(430, far);
      ctx.lineTo(1170, far);
      ctx.lineTo(1470, 1150);
      ctx.lineTo(1470, 3400);
      ctx.lineTo(130, 3400);
      ctx.lineTo(130, 1150);
      ctx.closePath();
    };
    this.hatch(ctx, path, 130, far, 1340, 900, 0.015, 17, css(INK, 0.4), 1.6, 0.6);
    this.hatch(ctx, path, 400, far, 800, 360, 0.015, 31, css(mix(AMBER, GLOW, 0.3), 0.12 * fl), 1.4, 0.8);
    // chant de la table
    this.poly(ctx, [430, far, 1170, far, 1174, far + 9, 426, far + 9], css(mix(WOOD, AMBER, 0.35 * fl)));
    // l'écuelle de lait et les crêpes, devant la place du bout ; la boîte du jeu
    this.blob(ctx, [612, 930, 660, 918, 708, 930, 700, 952, 660, 960, 620, 952], css(mix(UMBER, BONE, 0.55 * fl)));
    this.blob(ctx, [624, 932, 660, 924, 696, 932, 660, 942], css(mix(BONE, GLOW, 0.2), 0.9 * fl));
    this.poly(ctx, [900, 912, 1010, 908, 1018, 962, 896, 966], css(mix([12, 9, 8], WOOD, 0.22 * fl)));
    this.poly(ctx, [900, 912, 1010, 908, 1012, 918, 900, 922], css(mix(INK, WOOD, 0.5 * fl)));
  }

  drawCandle(ctx, i) {
    const [x, by] = CANDLE_POS[i];
    const big = i === 4;
    const n = this.candleShown[i];
    if (i === 0 && this.hidden.candle0) return;
    const unit = big ? 7.2 : 6.2;
    const w = big ? 22 : 15;
    const h = Math.max(3, n * unit);
    const f = this.flick(i);
    const sc = i === 0 ? 1.5 : 1;
    ctx.save();
    ctx.translate(x, by);
    ctx.scale(sc, sc);
    // halo
    ctx.globalCompositeOperation = 'lighter';
    const R = (big ? 150 : 118) * (0.85 + 0.2 * f);
    const g = ctx.createRadialGradient(0, -h - 12, 2, 0, -h - 12, R);
    const tint = this.memory > 0.01 ? mix(AMBER, [170, 190, 215], this.memory) : AMBER;
    g.addColorStop(0, css(mix(tint, GLOW, 0.5), 0.5 * f));
    g.addColorStop(0.3, css(tint, 0.17 * f));
    g.addColorStop(1, css(tint, 0));
    ctx.fillStyle = g;
    ctx.fillRect(-R, -h - 12 - R, 2 * R, 2 * R);
    ctx.globalCompositeOperation = 'source-over';
    // bougeoir
    this.blob(ctx, [-w * 1.5, 0, 0, -4, w * 1.5, 0, 0, 5], css(mix(INK, WOOD, 0.5)));
    // cire
    const wax = css(mix(BONE, GLOW, 0.45 * f));
    ctx.fillStyle = wax;
    ctx.fillRect(-w / 2, -h, w, h);
    ctx.fillStyle = css(mix(UMBER, BONE, 0.45));
    ctx.fillRect(-w / 2, -h, w * 0.26, h);
    // crans : la cire est marquée comme une règle
    ctx.strokeStyle = css(mix(INK, UMBER, 0.5), 0.9);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let k = 1; k < Math.round(n); k++) {
      ctx.moveTo(-w / 2, -k * unit);
      ctx.lineTo(w * 0.15, -k * unit);
    }
    ctx.stroke();
    // flamme
    const fh = (big ? 27 : 22) * (0.8 + 0.3 * f);
    const sway = this.reduce ? 0 : Math.sin(this.t * 5.1 + i * 1.3) * 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -h - 1);
    ctx.bezierCurveTo(-6.5, -h - fh * 0.35, -3 + sway, -h - fh * 0.8, sway, -h - fh);
    ctx.bezierCurveTo(3 + sway, -h - fh * 0.8, 6.5, -h - fh * 0.35, 0, -h - 1);
    ctx.fillStyle = css(mix(tint, GLOW, 0.75));
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(sway * 0.4, -h - fh * 0.36, 2.2, fh * 0.26, 0, 0, 7);
    ctx.fillStyle = 'rgba(255,248,225,0.95)';
    ctx.fill();
    ctx.fillStyle = css(INK);
    ctx.fillRect(-0.7, -h - 4, 1.4, 4);
    ctx.restore();
  }

  drawFan(ctx, seat) {
    const n = this.fans[seat] || 0;
    if (!n || this.hidden[seat]) return;
    const { x } = SEAT_POS[seat];
    const dx = seat === 1 ? 62 : seat === 3 ? -62 : 0;
    const cx = x + dx * 0.2;
    const cy = 636;
    const f = this.flick(seat);
    ctx.save();
    ctx.translate(cx, cy);
    for (let k = 0; k < n; k++) {
      const a = (k - (n - 1) / 2) * 0.17;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = css(mix(UMBER, SANG, 0.4 + 0.25 * f));
      ctx.strokeStyle = css(INK);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.rect(-9, -42, 18, 27);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  /** Un vivant, assis derrière la table, éclairé d'en bas par sa chandelle. */
  drawFigure(ctx, seat) {
    const p = SEAT_POS[seat];
    const who = p.who;
    const f = this.flick(seat);
    const look = LOOK[this.looks[who]] || LOOK.table;
    // direction du regard relative à la place du personnage
    let gx = look[0];
    if (this.looks[who] === 'player' || this.looks[who] === 'table' || this.looks[who] === 'door') gx = seat === 1 ? 0.45 : seat === 3 ? -0.45 : 0;
    else if (this.looks[who] === 'mort') gx = 1;
    else if (this.looks[who] === 'cradle') gx = -1;
    else if (this.looks[who] === 'm') gx = seat === 1 ? 1 : -1;
    else if (this.looks[who] === 'n') gx = 1;
    else if (this.looks[who] === 'f') gx = -1;
    const gy = look[1];
    const breathe = this.reduce ? 0 : Math.sin(this.t * 0.9 + seat * 2) * 1.6;
    const hx = p.x + gx * 7;
    const hy = p.y + breathe + (gy > 0.8 ? 6 : 0);
    const L = (k) => css(this.warm(k, seat));
    const dark = css(INK);

    ctx.save();
    // ── buste ──
    const sh = seat === 2 ? 108 : seat === 3 ? 92 : 102;
    const sy = p.y + 72 + breathe; // encolure
    this.blob(ctx, [p.x - sh, 660, p.x - sh + 8, sy + 50, p.x - 52, sy + 4, p.x, sy - 8, p.x + 52, sy + 4, p.x + sh - 8, sy + 50, p.x + sh, 660], dark);
    if (who === 'm') {
      // châle croisé
      this.blob(ctx, [p.x - 66, sy + 30, p.x, sy + 2, p.x + 66, sy + 30, p.x + 12, 640, p.x - 12, 640], css(mix(INK, UMBER, 0.6)));
      const sp = () => this.blob(ctx, [p.x - 66, sy + 30, p.x, sy + 2, p.x + 66, sy + 30, p.x + 12, 640, p.x - 12, 640]);
      this.hatch(ctx, sp, p.x - 70, sy, 140, 150, 0.9, 8, L(0.34), 1.5);
      this.hatch(ctx, sp, p.x - 70, sy, 140, 150, -0.9, 8, L(0.22), 1.3);
    } else if (who === 'n') {
      // corsage noir, un liseré seulement
      ctx.strokeStyle = L(0.42);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.x - 34, sy + 10);
      ctx.quadraticCurveTo(p.x, sy + 50, p.x + 34, sy + 10);
      ctx.moveTo(p.x, sy + 38);
      ctx.lineTo(p.x, 650);
      ctx.stroke();
    } else {
      // gilet à deux rangs de boutons, chemise
      this.blob(ctx, [p.x - 20, sy + 2, p.x, sy + 10, p.x + 20, sy + 2, p.x + 8, sy + 96, p.x - 8, sy + 96], L(0.5));
      ctx.fillStyle = L(0.85);
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        ctx.arc(p.x - 30, sy + 46 + k * 22, 3, 0, 7);
        ctx.moveTo(p.x + 33, sy + 46 + k * 22);
        ctx.arc(p.x + 30, sy + 46 + k * 22, 3, 0, 7);
        ctx.fill();
      }
    }
    // épaules : un fil de lumière
    ctx.strokeStyle = L(0.3);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(p.x - sh + 10, sy + 92);
    ctx.quadraticCurveTo(p.x - sh + 14, sy + 46, p.x - 54, sy + 8);
    ctx.moveTo(p.x + sh - 10, sy + 92);
    ctx.quadraticCurveTo(p.x + sh - 14, sy + 46, p.x + 54, sy + 8);
    ctx.stroke();

    // ── cou ──
    this.poly(ctx, [hx - 15, hy + 44, hx + 15, hy + 44, p.x + 20, sy + 8, p.x - 20, sy + 8], css(this.warm(0.5, seat)));
    this.poly(ctx, [hx - 15, hy + 44, hx + 15, hy + 44, hx + 13, hy + 58, hx - 13, hy + 58], css(mix(INK, UMBER, 0.5)));

    // ── tête ──
    const rw = who === 'm' ? 39 : who === 'n' ? 35 : 37;
    const rh = who === 'm' ? 50 : who === 'n' ? 47 : 49;
    const face = () => {
      ctx.beginPath();
      ctx.moveTo(hx - rw, hy - 8);
      ctx.bezierCurveTo(hx - rw, hy - rh - 6, hx + rw, hy - rh - 6, hx + rw, hy - 8);
      ctx.bezierCurveTo(hx + rw, hy + 22, hx + rw * 0.55, hy + rh, hx, hy + rh + 2);
      ctx.bezierCurveTo(hx - rw * 0.55, hy + rh, hx - rw, hy + 22, hx - rw, hy - 8);
      ctx.closePath();
    };
    // volume : clair en bas (la flamme est dessous), sombre au front
    const g = ctx.createLinearGradient(0, hy + rh, 0, hy - rh);
    g.addColorStop(0, css(this.warm(0.98, seat)));
    g.addColorStop(0.42, css(this.warm(0.66, seat)));
    g.addColorStop(0.78, css(this.warm(0.24, seat)));
    g.addColorStop(1, css(this.warm(0.08, seat)));
    face();
    ctx.fillStyle = g;
    ctx.fill();
    this.hatch(ctx, face, hx - rw, hy - rh, rw * 2, rh * 2, -0.5, 5.5, css(INK, 0.2), 1.1, 0.2);
    this.hatch(ctx, face, hx - rw, hy - rh - 4, rw * 2, rh * 0.9, 0.08, 4.2, css(INK, 0.35), 1.2, 0.1);
    // ombres portées vers le haut : orbites, dessus du nez, lèvre, tempes
    const fx = hx + gx * 6;
    const ey = hy - 9 + gy * 2;
    const ex = rw * 0.44;
    ctx.fillStyle = css(INK, 0.86);
    for (const sgn of [-1, 1]) {
      const cx = fx + sgn * ex;
      this.blob(ctx, [cx - 14, ey - 1, cx - 6, ey - 12 - (who === 'm' ? 3 : 0), cx + 8, ey - 13, cx + 15, ey - 3, cx + 8, ey + 3, cx - 8, ey + 4], css(INK, 0.8));
    }
    // tempes et joues creusées (Marjan), plus lisses pour Naïg
    const hollow = who === 'm' ? 0.75 : who === 'f' ? 0.45 : 0.3;
    for (const sgn of [-1, 1]) {
      this.blob(ctx, [hx + sgn * rw, hy - 12, hx + sgn * (rw - 9), hy + 2, hx + sgn * (rw - 12), hy + 24, hx + sgn * (rw - 4), hy + 26], css(INK, hollow));
    }
    // nez : l'arête dans l'ombre, le dessous éclairé
    this.blob(ctx, [fx - 4, ey + 2, fx + 4, ey + 2, fx + 8, hy + 16, fx, hy + 12, fx - 8, hy + 16], css(INK, 0.55));
    this.blob(ctx, [fx - 8, hy + 17, fx, hy + 13, fx + 8, hy + 17, fx, hy + 21], css(this.warm(1.1, seat)));
    // yeux : un éclat dans l'orbite, la prunelle suit le regard
    for (const sgn of [-1, 1]) {
      const cx = fx + sgn * ex;
      const blink = !this.reduce && (this.t * 0.37 + seat * 1.3) % 4.6 < 0.09;
      if (!blink && gy < 0.8) {
        this.blob(ctx, [cx - 7, ey - 1.5, cx, ey - 4.2, cx + 7, ey - 1.5, cx, ey + 1.2], css(mix(BONE, AMBER, 0.55), 0.8 * clamp(f, 0.4, 1)));
        ctx.fillStyle = css(INK);
        ctx.beginPath();
        ctx.arc(cx + gx * 3, ey - 1.8 + gy * 1, 2.9, 0, 7);
        ctx.fill();
        ctx.strokeStyle = css(INK, 0.9);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 8, ey - 2);
        ctx.quadraticCurveTo(cx, ey - 6.5, cx + 8, ey - 2);
        ctx.stroke();
      } else {
        ctx.strokeStyle = css(this.warm(0.7, seat));
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx - 8, ey - 1);
        ctx.quadraticCurveTo(cx, ey + 2.5, cx + 8, ey - 1);
        ctx.stroke();
      }
    }
    // bouche
    const my = hy + 30;
    const lip = who === 'm' && this.lips > 0 ? Math.sin(this.t * 9) * 1.6 : 0;
    ctx.strokeStyle = css(INK, 0.9);
    ctx.lineWidth = who === 'm' ? 2 : 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(fx - 11, my + (who === 'm' ? 1 : 0));
    ctx.quadraticCurveTo(fx, my + (who === 'n' ? 2 : who === 'f' ? 1 : -1) + lip, fx + 11, my + (who === 'm' ? 1 : 0));
    ctx.stroke();
    this.blob(ctx, [fx - 9, my + 3, fx, my + 5, fx + 9, my + 3, fx, my + 8], css(this.warm(1.05, seat), 0.7));
    if (who === 'm') {
      // rides : deux tailles de gouge de chaque côté de la bouche, trois au front
      ctx.strokeStyle = css(INK, 0.7);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (const sgn of [-1, 1]) {
        ctx.moveTo(fx + sgn * 12, hy + 16);
        ctx.quadraticCurveTo(fx + sgn * 18, hy + 28, fx + sgn * 15, hy + 40);
      }
      ctx.stroke();
    }
    if (who === 'f') {
      // un duvet, pas une moustache
      ctx.strokeStyle = css(INK, 0.35);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let k = -3; k <= 3; k++) {
        ctx.moveTo(fx + k * 3, my - 5);
        ctx.lineTo(fx + k * 3.2, my - 2);
      }
      ctx.stroke();
    }

    // ── coiffure ──
    if (who === 'm') {
      // coiffe blanche de travail : un bonnet serré, deux brides
      this.blob(ctx, [hx - rw - 3, hy - 4, hx - rw + 2, hy - rh + 4, hx - 14, hy - rh - 15, hx + 14, hy - rh - 15, hx + rw - 2, hy - rh + 4, hx + rw + 3, hy - 4, hx + rw - 7, hy - 22, hx, hy - 30, hx - rw + 7, hy - 22], css(mix(this.warm(0.5, seat), BONE, 0.45 * clamp(f, 0, 1))));
      const cap = () => this.blob(ctx, [hx - rw - 3, hy - 4, hx - rw + 2, hy - rh + 4, hx - 14, hy - rh - 15, hx + 14, hy - rh - 15, hx + rw - 2, hy - rh + 4, hx + rw + 3, hy - 4, hx + rw - 7, hy - 22, hx, hy - 30, hx - rw + 7, hy - 22]);
      this.hatch(ctx, cap, hx - rw, hy - rh - 16, rw * 2, 40, 0.05, 5, css(INK, 0.5), 1.3, 0.3);
      for (const sgn of [-1, 1]) this.blob(ctx, [hx + sgn * (rw - 2), hy - 4, hx + sgn * (rw + 5), hy + 20, hx + sgn * (rw - 4), hy + 54, hx + sgn * (rw - 12), hy + 30], css(mix(this.warm(0.6, seat), BONE, 0.4 * clamp(f, 0, 1))));
    } else if (who === 'n') {
      if (this.bareHead) {
        this.blob(ctx, [hx - rw - 4, hy + 4, hx - rw, hy - rh + 6, hx, hy - rh - 12, hx + rw, hy - rh + 6, hx + rw + 4, hy + 4, hx + rw - 8, hy - 20, hx, hy - 28, hx - rw + 8, hy - 20], css([16, 11, 8]));
        ctx.strokeStyle = L(0.32);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let k = -3; k <= 3; k++) {
          ctx.moveTo(hx + k * 9, hy - 26);
          ctx.quadraticCurveTo(hx + k * 11, hy - rh, hx + k * 6, hy - rh - 8);
        }
        ctx.stroke();
      } else {
        // coiffe de deuil : une cape noire, à peine un liseré
        this.blob(ctx, [hx - rw - 34, hy + 92, hx - rw - 11, hy - rh + 14, hx - 16, hy - rh - 18, hx + 16, hy - rh - 18, hx + rw + 11, hy - rh + 14, hx + rw + 34, hy + 92, hx + rw + 4, hy + 60, hx + rw - 2, hy + 6, hx + rw - 7, hy - 22, hx, hy - 31, hx - rw + 7, hy - 22, hx - rw + 2, hy + 6, hx - rw - 4, hy + 60], css([6, 5, 5]));
        ctx.strokeStyle = L(0.36);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(hx - rw + 2, hy + 6);
        ctx.bezierCurveTo(hx - rw + 6, hy - 26, hx - 14, hy - 32, hx, hy - 31);
        ctx.bezierCurveTo(hx + 14, hy - 32, hx + rw - 6, hy - 26, hx + rw - 2, hy + 6);
        ctx.stroke();
      }
    } else {
      // cheveux en désordre
      this.blob(ctx, [hx - rw - 2, hy - 2, hx - rw + 1, hy - rh + 6, hx - 12, hy - rh - 10, hx + 16, hy - rh - 9, hx + rw + 1, hy - rh + 8, hx + rw + 2, hy - 2, hx + rw - 8, hy - 24, hx + 6, hy - 27, hx - 10, hy - 22, hx - rw + 8, hy - 26], css([10, 8, 6]));
      ctx.strokeStyle = L(0.34);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let k = -3; k <= 3; k++) {
        ctx.moveTo(hx + k * 9, hy - 26);
        ctx.quadraticCurveTo(hx + k * 10 + 4, hy - rh + 4, hx + k * 8 + 8, hy - rh - 6);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  /** L'homme en feutre, dans le souvenir : on ne voit de lui que deux petites flammes blanches. */
  drawHatMan(ctx) {
    const x = 800;
    const y = 405;
    const a = clamp((this.memory - 0.3) / 0.7, 0, 1);
    ctx.save();
    ctx.globalAlpha = a;
    this.blob(ctx, [x - 150, 660, x - 130, 540, x - 60, 496, x, 488, x + 60, 496, x + 130, 540, x + 150, 660], css([4, 4, 5]));
    this.blob(ctx, [x - 44, y - 10, x - 40, y + 44, x, y + 62, x + 40, y + 44, x + 44, y - 10], css([5, 5, 6]));
    this.blob(ctx, [x - 104, y - 16, x - 50, y - 26, x + 50, y - 26, x + 104, y - 16, x + 60, y - 4, x - 60, y - 4], css([3, 3, 4]));
    this.blob(ctx, [x - 46, y - 22, x - 40, y - 76, x, y - 86, x + 40, y - 76, x + 46, y - 22], css([3, 3, 4]));
    const f = this.flick(7);
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(x + sgn * 16, y + 12, 2.2, 4.6 * (0.8 + 0.3 * f), 0, 0, 7);
      ctx.fillStyle = `rgba(240,244,250,${0.9 * f})`;
      ctx.fill();
    }
    ctx.restore();
  }

  /** La porte, vue du dedans : la barre, le buis, le bénitier, trois marques claires. */
  drawDoor(ctx) {
    const P = this.poly.bind(this);
    const fl = this.flick(2);
    ctx.fillStyle = css(mix(INK, UMBER, 0.6));
    ctx.fillRect(2400, -400, 1200, 1600);
    const g = ctx.createRadialGradient(3000, 700, 40, 3000, 520, 620);
    g.addColorStop(0, css(mix(UMBER, AMBER, 0.3 * fl)));
    g.addColorStop(1, css(INK, 0));
    ctx.fillStyle = g;
    ctx.fillRect(2400, -200, 1200, 1300);
    P(ctx, [2860, 120, 3140, 120, 3140, 760, 2860, 760], css(mix(INK, WOOD, 0.55 + 0.15 * fl)));
    const door = () => { ctx.beginPath(); ctx.rect(2860, 120, 280, 640); };
    this.hatch(ctx, door, 2860, 120, 280, 640, Math.PI / 2, 46, css(INK, 0.75), 3, 0.05);
    this.hatch(ctx, door, 2860, 120, 280, 640, Math.PI / 2 + 0.01, 9, css(mix(WOOD, AMBER, 0.3 * fl), 0.35), 1.1, 0.7);
    P(ctx, [2834, 400, 3166, 400, 3166, 432, 2834, 432], css(mix(INK, WOOD, 0.75 + 0.15 * fl)));
    P(ctx, [2846, 390, 2864, 390, 2864, 442, 2846, 442], css(INK));
    P(ctx, [3136, 390, 3154, 390, 3154, 442, 3136, 442], css(INK));
    // trois marques, à hauteur de poing
    ctx.fillStyle = css(mix(WOOD, BONE, 0.5 * fl));
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(2986 + i * 15, 322 + (i % 2) * 5, 5, 6.5, 0.3, 0, 7);
      ctx.fill();
    }
    // linteau, rameau de buis, bénitier
    P(ctx, [2840, 96, 3160, 96, 3160, 122, 2840, 122], css(mix(INK, WOOD, 0.7)));
    ctx.strokeStyle = css(mix(INK, [80, 100, 55], 0.8));
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      ctx.moveTo(3000, 104);
      ctx.quadraticCurveTo(2980 + i * 12, 80, 2962 + i * 20, 62 + (i % 2) * 8);
    }
    ctx.stroke();
    this.blob(ctx, [3180, 360, 3204, 352, 3228, 360, 3222, 392, 3204, 400, 3186, 392], css(mix(UMBER, BONE, 0.5 * fl)));
    ctx.fillStyle = css(mix(INK, UMBER, 0.4));
    ctx.fillRect(2400, 760, 1200, 600);
  }

  /** Le dehors : un chemin creux, une seule fenêtre éclairée, la charrette à la barrière. */
  drawFar(ctx) {
    ctx.fillStyle = css([9, 11, 16]);
    ctx.fillRect(4200, -500, 1600, 2400);
    // ciel bas
    const g = ctx.createLinearGradient(0, 0, 0, 620);
    const dawn = !!this.dawn; // l'aube du lendemain : le ciel pâlit, la fenêtre est éteinte, la charrette est partie
    g.addColorStop(0, css(dawn ? [30, 36, 50] : [8, 10, 15]));
    g.addColorStop(0.7, css(dawn ? [96, 92, 100] : [18, 23, 32]));
    g.addColorStop(1, css(dawn ? [176, 146, 120] : [22, 28, 38]));
    ctx.fillStyle = g;
    ctx.fillRect(4200, -500, 1600, 1120);
    // la maison, basse, et sa fenêtre
    this.blob(ctx, [4860, 560, 4876, 470, 5010, 430, 5150, 470, 5164, 560], css([6, 7, 9]));
    this.poly(ctx, [5108, 440, 5126, 440, 5126, 400, 5108, 400], css([6, 7, 9]));
    const f = this.flick(1);
    if (!dawn) {
      ctx.globalCompositeOperation = 'lighter';
      const gl = ctx.createRadialGradient(4996, 512, 2, 4996, 512, 150);
      gl.addColorStop(0, css(AMBER, 0.55 * f));
      gl.addColorStop(1, css(AMBER, 0));
      ctx.fillStyle = gl;
      ctx.fillRect(4840, 360, 320, 320);
      ctx.globalCompositeOperation = 'source-over';
    }
    this.poly(ctx, [4980, 498, 5012, 498, 5012, 528, 4980, 528], css(dawn ? [20, 22, 28] : mix(AMBER, GLOW, 0.6 * f)));
    this.poly(ctx, [4995, 498, 4997, 498, 4997, 528, 4995, 528], css(INK));
    // talus du chemin creux
    this.blob(ctx, [4200, 1400, 4200, 520, 4380, 470, 4560, 540, 4700, 640, 4780, 1400], css([5, 6, 7]));
    this.blob(ctx, [5800, 1400, 5800, 500, 5640, 460, 5450, 530, 5310, 640, 5240, 1400], css([5, 6, 7]));
    // arbres têtards
    ctx.strokeStyle = css([5, 6, 7]);
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const [x, y] of [[4360, 470], [4520, 520], [5500, 510], [5660, 460]]) {
      ctx.moveTo(x, y + 10);
      ctx.lineTo(x + 4, y - 70);
      for (let k = -2; k <= 2; k++) {
        ctx.moveTo(x + 4, y - 70);
        ctx.lineTo(x + 4 + k * 22, y - 128 - Math.abs(k) * -8);
      }
    }
    ctx.stroke();
    // le chemin, pâle
    this.blob(ctx, [4760, 1400, 4900, 640, 4980, 566, 5040, 566, 5130, 640, 5260, 1400], css(dawn ? [58, 56, 60] : [24, 27, 33]));
    // la barrière, la charrette, la bête blanche
    ctx.strokeStyle = css([4, 5, 6]);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(4880, 620);
    ctx.lineTo(4970, 606);
    ctx.moveTo(4880, 640);
    ctx.lineTo(4970, 626);
    ctx.moveTo(4884, 600);
    ctx.lineTo(4884, 660);
    ctx.moveTo(4966, 590);
    ctx.lineTo(4966, 648);
    ctx.stroke();
    if (dawn) return;
    this.poly(ctx, [5080, 640, 5190, 632, 5196, 668, 5086, 676], css([4, 5, 6]));
    ctx.beginPath();
    ctx.arc(5140, 684, 26, 0, 7);
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      ctx.moveTo(5140, 684);
      ctx.lineTo(5140 + 26 * Math.cos(k * 1.047), 684 + 26 * Math.sin(k * 1.047));
    }
    ctx.lineWidth = 2;
    ctx.stroke();
    this.blob(ctx, [5000, 660, 5010, 630, 5050, 622, 5078, 634, 5082, 664, 5072, 700, 5064, 668, 5024, 668, 5016, 700, 5008, 700], css(mix([40, 46, 56], BONE, 0.42)));
    this.blob(ctx, [4984, 636, 5002, 614, 5016, 620, 5012, 640, 4992, 650], css(mix([40, 46, 56], BONE, 0.42)));
  }
}

export { CAMS, CANDLE_POS, SEAT_POS };
