// Hors de la table : la porte de la salle (vue du dedans), et la ferme vue du chemin creux.

import { INK, UMBER, WOOD, OAK, BONE, PLASTER, mix, css, clamp, poly, blob, blobPath, spot, grad, texture, rnd } from './kit.js';

const STONE = [128, 120, 110];
const IRON = [44, 42, 44];

// ───────────────────────── la porte ─────────────────────────

function doorPaint(st, ctx) {
  // le mur
  ctx.beginPath();
  ctx.rect(2200, -600, 1600, 1362);
  ctx.fillStyle = grad(ctx, 0, -200, 0, 760, [0, css(mix(PLASTER, INK, 0.3)), 0.5, css(PLASTER), 1, css(mix(PLASTER, UMBER, 0.5))]);
  ctx.fill();
  texture(ctx, st.tex.plaster, 1);
  spot(ctx, 2700, 640, 260, 200, [40, 34, 28], 0.4); // salpêtre
  spot(ctx, 3380, 200, 200, 260, [40, 34, 28], 0.3);
  // piédroits de granit, en harpe
  for (const [x0, dir] of [[2860, -1], [3140, 1]]) {
    for (let k = 0; k < 8; k++) {
      const long = k % 2 === 0;
      const w = long ? 62 : 38;
      const x = dir < 0 ? x0 - w : x0;
      const y = 122 + k * 80;
      ctx.beginPath();
      ctx.rect(x, y, w, 80);
      ctx.fillStyle = css(mix(STONE, k % 3 === 0 ? UMBER : BONE, 0.12));
      ctx.fill();
      texture(ctx, st.tex.plaster, 1);
      // chaque pierre est un peu bombée : claire en bas (la lumière monte), creusée aux joints
      ctx.fillStyle = grad(ctx, 0, y, 0, y + 80, [0, 'rgba(10,8,7,0.45)', 0.25, 'rgba(10,8,7,0)', 0.85, 'rgba(255,230,190,0.1)', 1, 'rgba(10,8,7,0.5)']);
      ctx.fillRect(x, y, w, 80);
      ctx.strokeStyle = css(INK, 0.45);
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, w, 80);
    }
  }
  // l'embrasure : une ombre au bord de la porte
  ctx.fillStyle = css([10, 8, 7]);
  ctx.fillRect(2856, 118, 288, 646);
  // la porte : cinq planches debout
  for (let k = 0; k < 5; k++) {
    const x = 2862 + k * 55.4;
    const col = mix(mix(OAK, WOOD, 0.35 + rnd(k + 3) * 0.4), INK, 0.1);
    ctx.fillStyle = css(col);
    ctx.fillRect(x, 122, 54, 632);
    ctx.save();
    ctx.translate(x, 122);
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.rect(0, -54, 632, 54);
    ctx.translate(k * 97, k * 31);
    texture(ctx, st.tex.wood, 1);
    ctx.restore();
    // chant de la planche : un fil clair d'un côté, l'ombre de l'autre
    ctx.fillStyle = css(mix(WOOD, BONE, 0.3), 0.35);
    ctx.fillRect(x, 122, 1.5, 632);
    ctx.fillStyle = css(INK, 0.55);
    ctx.fillRect(x + 51, 122, 3, 632);
  }
  // usure : le bas de la porte a pris l'eau, le milieu est poli par les mains
  ctx.fillStyle = grad(ctx, 0, 600, 0, 756, [0, 'rgba(14,12,10,0)', 1, 'rgba(14,12,10,0.6)']);
  ctx.fillRect(2860, 600, 280, 156);
  spot(ctx, 3090, 470, 50, 90, mix(WOOD, BONE, 0.4), 0.22);
  // traverses, clous forgés
  for (const y of [176, 668]) {
    ctx.beginPath();
    ctx.rect(2862, y, 276, 30);
    ctx.fillStyle = css(mix(OAK, INK, 0.15));
    ctx.fill();
    texture(ctx, st.tex.wood, 0.9);
    ctx.fillStyle = css(INK, 0.6);
    ctx.fillRect(2862, y - 3, 276, 3);
    ctx.fillStyle = css(mix(WOOD, BONE, 0.4), 0.4);
    ctx.fillRect(2862, y + 28, 276, 2);
    for (let k = 0; k < 5; k++) nail(ctx, 2889 + k * 55.4, y + 15);
  }
  // pentures
  ctx.fillStyle = css(IRON);
  for (const y of [226, 632]) {
    poly(ctx, [2862, y - 8, 2990, y - 3, 3000, y, 2990, y + 3, 2862, y + 8], css(IRON));
    for (let k = 0; k < 3; k++) nail(ctx, 2880 + k * 40, y, 2.2);
  }
  // la barre, dans ses deux ferrures
  ctx.beginPath();
  ctx.rect(2834, 400, 332, 32);
  ctx.fillStyle = css(mix(OAK, WOOD, 0.5));
  ctx.fill();
  texture(ctx, st.tex.wood, 1);
  ctx.fillStyle = css(mix(WOOD, BONE, 0.45), 0.5);
  ctx.fillRect(2834, 429, 332, 3);
  ctx.fillStyle = css(INK, 0.6);
  ctx.fillRect(2834, 432, 332, 5);
  for (const x of [2846, 3136]) {
    ctx.fillStyle = css(IRON);
    ctx.fillRect(x, 390, 18, 52);
    ctx.fillStyle = css([110, 104, 100], 0.6);
    ctx.fillRect(x, 440, 18, 2);
    nail(ctx, x + 9, 396, 2.2);
    nail(ctx, x + 9, 436, 2.2);
  }
  // trois marques, à hauteur de poing
  for (let i = 0; i < 3; i++) {
    const x = 2986 + i * 15;
    const y = 322 + (i % 2) * 5;
    spot(ctx, x, y, 9, 11, mix(WOOD, BONE, 0.75), 0.75, 0.3);
    ctx.fillStyle = css(mix(WOOD, BONE, 0.8), 0.55);
    ctx.beginPath();
    ctx.ellipse(x, y, 4.4, 6, 0.3, 0, 7);
    ctx.fill();
  }
  // linteau de chêne
  ctx.beginPath();
  ctx.rect(2796, 84, 408, 40);
  ctx.fillStyle = css(mix(OAK, INK, 0.25));
  ctx.fill();
  texture(ctx, st.tex.wood, 0.9);
  ctx.fillStyle = css(mix(WOOD, BONE, 0.4), 0.5);
  ctx.fillRect(2796, 121, 408, 3);
  ctx.fillStyle = grad(ctx, 0, 124, 0, 160, [0, 'rgba(8,6,5,0.6)', 1, 'rgba(8,6,5,0)']);
  ctx.fillRect(2856, 124, 288, 36);
  // le rameau de buis, glissé au-dessus de la porte
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const ex = 2962 + i * 20;
    const ey = 60 + (i % 2) * 8;
    ctx.strokeStyle = css([64, 70, 40]);
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(3000, 102);
    ctx.quadraticCurveTo(2980 + i * 12, 80, ex, ey);
    ctx.stroke();
    ctx.fillStyle = css(i % 2 ? [78, 104, 58] : [62, 88, 48]);
    for (let k = 1; k <= 5; k++) {
      const t = k / 5.5;
      const px = 3000 + (ex - 3000) * t + (i - 2) * 2 * t * (1 - t);
      const py = 102 + (ey - 102) * t - 10 * t * (1 - t);
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(px + s * 4, py - 1, 4.4, 2.1, s * 0.8 + (i - 2) * 0.25, 0, 7);
        ctx.fill();
      }
    }
  }
  // le bénitier de faïence, à droite : une plaque cintrée, une petite cuve
  ctx.beginPath();
  ctx.moveTo(3186, 384);
  ctx.lineTo(3186, 344);
  ctx.quadraticCurveTo(3204, 318, 3222, 344);
  ctx.lineTo(3222, 384);
  ctx.closePath();
  ctx.fillStyle = css([214, 208, 196]);
  ctx.fill();
  ctx.strokeStyle = css([64, 92, 140]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(3204, 336);
  ctx.lineTo(3204, 362);
  ctx.moveTo(3196, 345);
  ctx.lineTo(3212, 345);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(3180, 376);
  ctx.lineTo(3228, 376);
  ctx.quadraticCurveTo(3226, 404, 3204, 406);
  ctx.quadraticCurveTo(3182, 404, 3180, 376);
  ctx.closePath();
  ctx.fillStyle = css([226, 220, 208]);
  ctx.fill();
  ctx.fillStyle = css([150, 146, 140], 0.6);
  ctx.fillRect(3180, 376, 48, 3);
  ctx.strokeStyle = css([64, 92, 140], 0.8);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(3188, 388);
  ctx.lineTo(3220, 388);
  ctx.stroke();
  // le sol, la pierre du seuil
  ctx.beginPath();
  ctx.rect(2200, 760, 1600, 900);
  ctx.fillStyle = css([82, 66, 50]);
  ctx.fill();
  texture(ctx, st.tex.earth, 1);
  ctx.beginPath();
  ctx.rect(2830, 754, 340, 26);
  ctx.fillStyle = css(mix(STONE, UMBER, 0.2));
  ctx.fill();
  texture(ctx, st.tex.plaster, 1);
  ctx.fillStyle = css([4, 4, 5]);
  ctx.fillRect(2862, 748, 276, 7); // le jour sous la porte
  ctx.fillStyle = grad(ctx, 0, 760, 0, 830, [0, 'rgba(8,6,5,0.65)', 1, 'rgba(8,6,5,0)']);
  ctx.fillRect(2200, 760, 1600, 70);
  // une paire de sabots, laissée près du seuil
  for (const [x, y, s2] of [[2716, 808, 1], [2768, 816, 1]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s2, 1);
    blob(ctx, [-30, 8, -30, -8, -12, -16, 12, -10, 30, -2, 34, 8, 0, 12], css(mix(WOOD, BONE, 0.3)));
    blob(ctx, [-27, -6, -13, -13, 2, -9, -10, -2], css([20, 15, 12]));
    ctx.fillStyle = css(INK, 0.5);
    ctx.fillRect(-30, 8, 64, 3);
    ctx.restore();
  }
}

function nail(ctx, x, y, r = 3) {
  ctx.fillStyle = css([26, 24, 26]);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
  ctx.fillStyle = css([150, 140, 130], 0.7);
  ctx.beginPath();
  ctx.arc(x, y + r * 0.35, r * 0.45, 0, 7);
  ctx.fill();
}

function doorLights(st) {
  const f = st.flick(2);
  return {
    ambient: [14, 15, 22],
    lights: [
      // les chandelles de la table, dans le dos de celui qui regarde
      { x: 3000, y: 560, r: 760, c: st.flameColor, a: 1 * f },
      { x: 3000, y: 800, r: 900, c: st.flameColor, a: 0.5 * f },
      // l'âtre, loin à gauche
      { x: 2380, y: 640, r: 700, c: [255, 128, 60], a: 0.34 * st.fire },
    ],
  };
}

function doorGlow(st, ctx) {
  // sous la porte, la nuit
  ctx.globalCompositeOperation = 'lighter';
  spot(ctx, 3000, 754, 150, 9, [84, 110, 160], 0.5);
  spot(ctx, 3000, 778, 190, 26, [60, 80, 120], 0.12);
  ctx.globalCompositeOperation = 'source-over';
}

export const door = { back: doorPaint, key: () => 'porte', lights: doorLights, glow: doorGlow };

// ───────────────────────── le dehors ─────────────────────────

const NIGHT = { top: [4, 6, 12], mid: [13, 19, 32], low: [34, 44, 62], land: [7, 9, 13], bank: [5, 6, 9], path: [30, 34, 43], house: [13, 15, 20], thatch: [20, 23, 30] };
const DAWN = { top: [38, 46, 66], mid: [118, 112, 122], low: [222, 178, 138], land: [26, 26, 30], bank: [16, 17, 20], path: [96, 88, 86], house: [34, 33, 37], thatch: [50, 48, 50] };

function pollard(ctx, x, y, s, col, rim) {
  // un têtard : tronc trapu, tête renflée par les tailles, repousses de l'année
  blob(ctx, [x - 10 * s, y + 14 * s, x - 7 * s, y - 38 * s, x - 15 * s, y - 62 * s, x - 6 * s, y - 80 * s, x + 9 * s, y - 80 * s, x + 16 * s, y - 60 * s, x + 8 * s, y - 36 * s, x + 11 * s, y + 14 * s], col);
  ctx.strokeStyle = col;
  ctx.lineCap = 'round';
  for (let k = 0; k < 13; k++) {
    const a = -Math.PI / 2 + (k - 6) * 0.2 + (rnd(k + x) - 0.5) * 0.14;
    const len = (56 + rnd(k * 3 + x) * 52) * s;
    const bx = x + (k - 6) * 2.2 * s;
    const by = y - 74 * s;
    const ex = bx + Math.cos(a) * len;
    const ey = by + Math.sin(a) * len;
    ctx.lineWidth = (2.8 - Math.abs(k - 6) * 0.16) * s;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + Math.cos(a) * len * 0.5 + (k - 6) * 1.6 * s, by + Math.sin(a) * len * 0.55, ex, ey);
    ctx.stroke();
    // brindilles
    ctx.lineWidth = 1 * s;
    ctx.beginPath();
    const mx = bx + Math.cos(a) * len * 0.62;
    const my = by + Math.sin(a) * len * 0.62;
    ctx.moveTo(mx, my);
    ctx.lineTo(mx + Math.cos(a + 0.5) * len * 0.3, my + Math.sin(a + 0.5) * len * 0.3);
    ctx.moveTo(mx, my);
    ctx.lineTo(mx + Math.cos(a - 0.6) * len * 0.24, my + Math.sin(a - 0.6) * len * 0.24);
    ctx.stroke();
  }
  if (rim) {
    // le côté de la lune
    ctx.strokeStyle = rim;
    ctx.lineWidth = 1.6 * s;
    ctx.beginPath();
    ctx.moveTo(x + 10 * s, y + 6 * s);
    ctx.quadraticCurveTo(x + 7 * s, y - 36 * s, x + 15 * s, y - 60 * s);
    ctx.stroke();
  }
}

function farPaint(st, ctx) {
  const dawn = !!st.dawn;
  const P = dawn ? DAWN : NIGHT;
  const t = st.reduce ? 0 : st.t;
  // ── le ciel ──
  ctx.fillStyle = grad(ctx, 0, -500, 0, 600, [0, css(P.top), 0.6, css(P.mid), 1, css(P.low)]);
  ctx.fillRect(3900, -900, 2200, 1500);
  if (!dawn) {
    // quelques étoiles dans les trouées
    for (let i = 0; i < 70; i++) {
      const x = 4300 + rnd(i) * 1400;
      const y = -480 + rnd(i + 100) * 860;
      const a = 0.25 + 0.5 * rnd(i + 200);
      ctx.fillStyle = css([210, 220, 240], a * (0.75 + 0.25 * Math.sin(t * (0.6 + rnd(i + 7)) + i)));
      ctx.fillRect(x, y, 1.6, 1.6);
    }
    // la lune, derrière un voile
    spot(ctx, 5340, 300, 260, 200, [88, 110, 150], 0.34);
    spot(ctx, 5340, 300, 90, 80, [150, 172, 210], 0.4);
    spot(ctx, 5340, 300, 31, 31, [226, 232, 242], 0.86, 0, 0.72);
    spot(ctx, 5332, 308, 16, 14, [150, 160, 180], 0.45);
    // le voile : des bancs de nuée passent devant elle
    for (const [dx, dy, rx, ry, al] of [[-40, -12, 170, 11, 0.7], [60, 6, 210, 13, 0.75], [-10, 24, 150, 9, 0.6], [30, -30, 120, 8, 0.45]]) {
      spot(ctx, 5340 + dx + Math.sin(t * 0.05 + dy) * 14, 300 + dy, rx, ry, [9, 12, 20], al, -0.06, 0.2);
    }
  } else {
    // l'aube : une clarté derrière la colline, à l'est
    spot(ctx, 5240, 590, 620, 250, [255, 206, 150], 0.5);
    spot(ctx, 5240, 590, 240, 90, [255, 232, 196], 0.5);
  }
  // nuées : de grandes masses qui passent lentement
  for (let i = 0; i < 16; i++) {
    const drift = ((t * (1.2 + rnd(i + 30) * 1.4) + rnd(i) * 2400) % 2400) - 300;
    const x = 4000 + drift;
    const y = -360 + rnd(i + 50) * 700;
    const rx = 240 + rnd(i + 60) * 300;
    const ry = 34 + rnd(i + 70) * 60;
    spot(ctx, x, y, rx, ry, dawn ? [70, 70, 86] : [3, 5, 10], dawn ? 0.42 : 0.74);
    // le dessous de la nuée s'éclaire
    spot(ctx, x + 20, y + ry * 0.5, rx * 0.8, ry * 0.3, dawn ? [255, 190, 150] : [70, 86, 120], dawn ? 0.2 : 0.1);
  }
  // ── l'horizon : collines, un clocher très loin ──
  blob(ctx, [3900, 620, 3900, 560, 4300, 538, 4600, 552, 4900, 540, 5200, 548, 5500, 532, 5800, 548, 6100, 540, 6100, 620], css(mix(P.land, P.mid, 0.35)));
  poly(ctx, [4706, 548, 4712, 512, 4718, 548], css(mix(P.land, P.mid, 0.35)));
  // brume sur les champs
  ctx.fillStyle = grad(ctx, 0, 500, 0, 600, [0, css(P.low, 0), 0.7, css(mix(P.low, [150, 160, 180], 0.3), dawn ? 0.5 : 0.3), 1, css(P.low, 0)]);
  ctx.fillRect(3900, 500, 2200, 100);
  // ── la terre ──
  ctx.fillStyle = grad(ctx, 0, 560, 0, 900, [0, css(mix(P.land, P.mid, 0.2)), 1, css(P.land)]);
  ctx.fillRect(3900, 560, 2200, 1200);

  // ── la ferme : une maison basse sous le chaume ──
  const wall = P.house;
  // appentis
  poly(ctx, [4806, 562, 4806, 520, 4870, 498, 4870, 562], css(mix(wall, INK, 0.3)));
  // murs
  ctx.fillStyle = css(wall);
  ctx.fillRect(4866, 488, 292, 76);
  // pierres : à peine devinées, du côté de la lune
  if (st.q > 0) {
    ctx.strokeStyle = css(mix(wall, P.low, 0.35), 0.5);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 34; i++) {
      const x = 4874 + rnd(i + 11) * 270;
      const y = 496 + rnd(i + 31) * 60;
      ctx.moveTo(x, y);
      ctx.lineTo(x + 8 + rnd(i) * 10, y + (rnd(i + 3) - 0.5) * 2);
    }
    ctx.stroke();
  }
  ctx.fillStyle = grad(ctx, 4866, 0, 5158, 0, [0, 'rgba(0,0,0,0.5)', 0.6, 'rgba(0,0,0,0)', 1, css(P.low, 0.12)]);
  ctx.fillRect(4866, 488, 292, 76);
  // cheminées
  ctx.fillStyle = css(mix(wall, INK, 0.2));
  ctx.fillRect(5106, 392, 22, 54);
  ctx.fillRect(4890, 410, 16, 34);
  ctx.fillStyle = css(mix(wall, P.low, 0.3));
  ctx.fillRect(5124, 392, 4, 54);
  ctx.fillRect(5102, 390, 30, 5);
  // chaume : le faîte ploie un peu, l'égout déborde
  const roof = [4852, 496, 4882, 444, 5010, 434, 5140, 442, 5172, 496, 5010, 490];
  blob(ctx, roof, css(P.thatch));
  ctx.save();
  blobPath(ctx, roof);
  ctx.clip();
  ctx.fillStyle = grad(ctx, 4852, 0, 5172, 0, [0, 'rgba(0,0,0,0.55)', 0.5, 'rgba(0,0,0,0.1)', 1, css(P.low, dawn ? 0.3 : 0.18)]);
  ctx.fillRect(4850, 430, 324, 70);
  ctx.strokeStyle = css(mix(P.thatch, P.low, 0.4), 0.55);
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 60; i++) {
    const x = 4860 + rnd(i + 5) * 304;
    const y = 440 + rnd(i + 17) * 46;
    ctx.moveTo(x, y);
    ctx.lineTo(x + (x - 5010) * 0.03, y + 9 + rnd(i) * 6);
  }
  ctx.stroke();
  ctx.restore();
  // l'ombre de l'égout sur le mur
  ctx.fillStyle = grad(ctx, 0, 490, 0, 508, [0, 'rgba(0,0,0,0.6)', 1, 'rgba(0,0,0,0)']);
  ctx.fillRect(4866, 490, 292, 18);
  // la porte
  ctx.fillStyle = css(mix(wall, INK, 0.7));
  ctx.fillRect(5050, 506, 26, 58);
  // la fenêtre : la seule lumière du pays
  if (dawn) {
    ctx.fillStyle = css([24, 26, 32]);
    ctx.fillRect(4980, 498, 32, 30);
  } else {
    const f = st.flick(1);
    ctx.fillStyle = grad(ctx, 0, 498, 0, 528, [0, css(mix([255, 190, 96], [255, 226, 160], 0.4 * f)), 1, css([236, 150, 60])]);
    ctx.fillRect(4980, 498, 32, 30);
    // ceux qui veillent : des ombres passent sur la vitre
    spot(ctx, 4988 + Math.sin(t * 0.21) * 3, 522, 9, 12, [60, 30, 12], 0.5);
    spot(ctx, 5005 + Math.sin(t * 0.17 + 2) * 2, 524, 7, 10, [60, 30, 12], 0.45);
  }
  ctx.fillStyle = css(mix(wall, INK, 0.5));
  ctx.fillRect(4995, 498, 2, 30);
  ctx.fillRect(4980, 512, 32, 1.6);
  ctx.strokeStyle = css(mix(wall, P.low, 0.25));
  ctx.lineWidth = 2;
  ctx.strokeRect(4979, 497, 34, 32);

  // ── le chemin creux ──
  const rim = dawn ? css([220, 180, 150], 0.35) : css([110, 130, 170], 0.4);
  // arbres de l'arrière-plan, sur les talus
  pollard(ctx, 4360, 470, 1, css(P.bank), rim);
  pollard(ctx, 5660, 460, 1.05, css(P.bank), rim);
  // talus
  const bankL = [3900, 1700, 3900, 500, 4200, 520, 4380, 470, 4560, 540, 4700, 640, 4780, 1700];
  const bankR = [6100, 1700, 6100, 480, 5800, 500, 5640, 460, 5450, 530, 5310, 640, 5240, 1700];
  for (const b of [bankL, bankR]) {
    blob(ctx, b, css(P.bank), rim, 1.6);
    texture(ctx, st.tex.earth, 0.6);
  }
  // herbes sèches sur la crête des talus
  ctx.strokeStyle = css(mix(P.bank, P.low, dawn ? 0.5 : 0.3), 0.8);
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 70; i++) {
    const left = i % 2 === 0;
    const u = rnd(i + 90);
    const x = left ? 4200 + u * 500 : 5310 + u * 500;
    const y = left ? (x < 4380 ? 520 - (x - 4200) * 0.28 : x < 4560 ? 470 + (x - 4380) * 0.39 : 540 + (x - 4560) * 0.71) : x < 5450 ? 640 - (x - 5310) * 0.78 : x < 5640 ? 530 - (x - 5450) * 0.37 : 460 + (x - 5640) * 0.25;
    const h = 8 + rnd(i) * 14;
    ctx.moveTo(x, y + 4);
    ctx.quadraticCurveTo(x + (rnd(i + 4) - 0.5) * 8, y - h * 0.5, x + (rnd(i + 8) - 0.3) * 12, y - h);
  }
  ctx.stroke();
  pollard(ctx, 4520, 520, 1.15, css(P.bank), rim);
  pollard(ctx, 5500, 510, 1.2, css(P.bank), rim);
  // le chemin : pâle, deux ornières, de l'eau dans les creux
  const pathShape = () => {
    ctx.beginPath();
    ctx.moveTo(4972, 564);
    ctx.lineTo(5052, 564);
    ctx.bezierCurveTo(5078, 600, 5126, 660, 5176, 900);
    ctx.lineTo(5270, 1700);
    ctx.lineTo(4750, 1700);
    ctx.lineTo(4852, 900);
    ctx.bezierCurveTo(4902, 660, 4948, 600, 4972, 564);
    ctx.closePath();
  };
  pathShape();
  ctx.fillStyle = css(P.path);
  ctx.fill();
  ctx.save();
  pathShape();
  ctx.clip();
  texture(ctx, st.tex.earth, 0.7);
  ctx.fillStyle = grad(ctx, 0, 566, 0, 1300, [0, css(P.low, dawn ? 0.3 : 0.14), 0.3, css(P.low, 0), 1, 'rgba(0,0,0,0.6)']);
  ctx.fillRect(4700, 560, 620, 1200);
  ctx.strokeStyle = css(mix(P.path, INK, 0.6), 0.8);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(4996, 570);
  ctx.quadraticCurveTo(4960, 700, 4880, 1300);
  ctx.moveTo(5024, 570);
  ctx.quadraticCurveTo(5070, 700, 5150, 1300);
  ctx.stroke();
  // flaques : elles gardent un peu du ciel
  for (const [x, y, rx] of [[4972, 742, 26], [5062, 838, 34], [4950, 960, 42]]) spot(ctx, x, y, rx, rx * 0.2, dawn ? [236, 206, 176] : [96, 116, 156], dawn ? 0.5 : 0.42, -0.05, 0.3);
  ctx.restore();
  // lueur de la fenêtre sur la cour
  if (!dawn) spot(ctx, 4996, 580, 90, 22, [255, 170, 80], 0.16 * st.flick(1));

  // ── la barrière ──
  const dark = css(mix(P.bank, INK, 0.3));
  ctx.strokeStyle = dark;
  ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(4884, 596);
  ctx.lineTo(4884, 664);
  ctx.moveTo(4966, 586);
  ctx.lineTo(4966, 652);
  ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(4884, 612);
  ctx.lineTo(4966, 600);
  ctx.moveTo(4884, 630);
  ctx.lineTo(4966, 618);
  ctx.moveTo(4884, 648);
  ctx.lineTo(4966, 636);
  ctx.moveTo(4886, 648);
  ctx.lineTo(4964, 602);
  ctx.stroke();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(4886, 610);
  ctx.lineTo(4964, 598.5);
  ctx.stroke();

  if (!dawn) cart(st, ctx, rim);
}

/** À la barrière : une charrette dételée à demi, et une bête pâle qui attend. */
function cart(st, ctx, rim) {
  const dark = css([4, 5, 7]);
  // la roue
  ctx.strokeStyle = dark;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(5140, 684, 26, 0, 7);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let k = 0; k < 8; k++) {
    ctx.moveTo(5140, 684);
    ctx.lineTo(5140 + 26 * Math.cos(k * 0.7854 + 0.2), 684 + 26 * Math.sin(k * 0.7854 + 0.2));
  }
  ctx.stroke();
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.arc(5140, 684, 5, 0, 7);
  ctx.fill();
  // la caisse, les ridelles, les brancards
  poly(ctx, [5080, 644, 5192, 634, 5198, 668, 5086, 678], dark);
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let k = 0; k < 6; k++) {
    ctx.moveTo(5084 + k * 22, 646 - k * 2);
    ctx.lineTo(5082 + k * 22, 620 - k * 2);
  }
  ctx.moveTo(5080, 622);
  ctx.lineTo(5194, 611);
  ctx.moveTo(5084, 664);
  ctx.lineTo(4998, 652);
  ctx.stroke();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(5140, 684, 27.5, -2.3, -0.5);
  ctx.moveTo(5082, 621);
  ctx.lineTo(5194, 610);
  ctx.stroke();
  // la bête : trop pâle pour la nuit qu'il fait. Maigre, l'encolure tendue, la tête basse, elle ne bouge pas.
  const pale = mix([196, 204, 212], [40, 46, 56], 0.24);
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(5020, 631); // le garrot
    ctx.bezierCurveTo(5034, 637, 5052, 639, 5066, 633); // le dos creusé
    ctx.bezierCurveTo(5074, 629, 5084, 630, 5090, 637); // la croupe
    ctx.bezierCurveTo(5096, 645, 5095, 658, 5091, 668); // la fesse
    ctx.bezierCurveTo(5088, 674, 5080, 674, 5075, 669); // le grasset
    ctx.bezierCurveTo(5062, 663, 5044, 668, 5030, 673); // le ventre levretté
    ctx.bezierCurveTo(5022, 676, 5012, 673, 5008, 666); // le passage de sangle
    ctx.bezierCurveTo(5004, 661, 5003, 656, 5004, 652); // la pointe de l'épaule
    ctx.bezierCurveTo(4998, 655, 4990, 658, 4983, 663); // le dessous de l'encolure, la gorge
    ctx.bezierCurveTo(4984, 670, 4981, 676, 4976, 678); // la ganache
    ctx.bezierCurveTo(4971, 683, 4965, 689, 4961, 694); // la mâchoire
    ctx.bezierCurveTo(4958, 699, 4949, 697, 4948, 691); // le bout du nez
    ctx.bezierCurveTo(4949, 680, 4955, 666, 4962, 655); // le chanfrein
    ctx.bezierCurveTo(4965, 650, 4969, 646, 4974, 645); // le front, la nuque
    ctx.bezierCurveTo(4988, 640, 5004, 632, 5020, 631); // la crête de l'encolure
    ctx.closePath();
  };
  // une jambe de devant, une jambe de derrière (le jarret pointe en arrière), dessinées autour de x = 0
  const FRONT = [-6, 660, 6, 660, 3.6, 680, 3.4, 691, 2.6, 697, 2, 710, 3, 714, 1.4, 718, 2, 722, -6, 722, -4.4, 717, -2.4, 713, -2, 698, -3.6, 692, -3, 680];
  const HIND = [-10, 660, 10, 656, 10, 676, 9.6, 689, 7.4, 695, 6.4, 710, 7, 714, 5.4, 718, 6, 722, -2, 722, -0.4, 717, 1.6, 713, 2, 697, 0.4, 692, -4, 680];
  const leg = (pts, x, dy, al) => {
    ctx.fillStyle = grad(ctx, 0, 660, 0, 722, [0, css(pale, al), 0.6, css(pale, al * 0.82), 1, css(pale, al * 0.16)]);
    poly(ctx, pts.map((v, i) => (i % 2 ? v + dy : v + x)));
    ctx.fill();
  };
  ctx.save();
  // les jambes se perdent dans la brume
  leg(FRONT, 5010, -1, 0.62);
  leg(HIND, 5075, -1, 0.62);
  // la queue pend, droite
  ctx.fillStyle = grad(ctx, 0, 636, 0, 712, [0, css(pale, 0.95), 0.7, css(pale, 0.7), 1, css(pale, 0)]);
  ctx.beginPath();
  ctx.moveTo(5088, 635);
  ctx.bezierCurveTo(5099, 638, 5104, 658, 5102, 684);
  ctx.bezierCurveTo(5101, 696, 5099, 706, 5097, 712);
  ctx.bezierCurveTo(5096, 702, 5096, 690, 5095, 678);
  ctx.bezierCurveTo(5095, 662, 5093, 648, 5088, 641);
  ctx.closePath();
  ctx.fill();
  leg(FRONT, 5019, 0, 1);
  leg(HIND, 5084, 0, 1);
  body();
  ctx.fillStyle = css(pale);
  ctx.fill();
  // les oreilles, couchées
  poly(ctx, [4971, 647, 4974.5, 635, 4978, 644.5], css(pale));
  poly(ctx, [4976, 645.5, 4981.5, 637, 4983, 643.5], css(mix(pale, [40, 46, 56], 0.25)));
  // modelé : l'échine prend la lune, le dessous reste dans l'ombre, les côtes se comptent
  ctx.save();
  body();
  ctx.clip();
  spot(ctx, 5050, 629, 50, 9, [240, 244, 250], 0.6);
  spot(ctx, 4994, 638, 30, 8, [240, 244, 250], 0.45, -0.33);
  spot(ctx, 5046, 676, 54, 13, [20, 24, 32], 0.62);
  spot(ctx, 4990, 668, 20, 9, [20, 24, 32], 0.4, -0.3);
  spot(ctx, 4958, 694, 12, 8, [20, 24, 32], 0.3);
  ctx.strokeStyle = css([40, 46, 58], 0.42);
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let k = 0; k < 6; k++) {
    ctx.moveTo(5031 + k * 6.2, 642 - (k > 3 ? 1 : 0));
    ctx.quadraticCurveTo(5027.5 + k * 6.2, 654, 5031 + k * 6.2, 666 - k * 0.5);
  }
  // l'épaule, la hanche, le creux de la ganache
  ctx.moveTo(5016, 638);
  ctx.quadraticCurveTo(5008, 650, 5011, 664);
  ctx.moveTo(5072, 637);
  ctx.quadraticCurveTo(5079, 642, 5078, 652);
  ctx.moveTo(4979, 664);
  ctx.quadraticCurveTo(4979, 672, 4973, 676);
  ctx.stroke();
  ctx.restore();
  // la crinière tombe d'un seul côté, le toupet sur le front
  ctx.strokeStyle = css([222, 228, 236], 0.62);
  ctx.lineWidth = 1.3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let k = 0; k < 9; k++) {
    const mx = 5015 - k * 4.7;
    const my = 632 + k * 1.55;
    ctx.moveTo(mx, my);
    ctx.quadraticCurveTo(mx - 3.5, my + 6 + (k % 3), mx - 1.5, my + 11 + (k % 3) * 2.5);
  }
  ctx.moveTo(4973, 646);
  ctx.quadraticCurveTo(4966, 649, 4964, 657);
  ctx.moveTo(4975, 646);
  ctx.quadraticCurveTo(4969, 651, 4968, 660);
  ctx.stroke();
  // l'œil : un trou. Le naseau.
  ctx.fillStyle = css([6, 8, 12], 0.92);
  ctx.beginPath();
  ctx.arc(4964.5, 663, 1.7, 0, 7);
  ctx.fill();
  ctx.fillStyle = css([6, 8, 12], 0.55);
  ctx.beginPath();
  ctx.ellipse(4952, 690.5, 1.5, 1, -0.6, 0, 7);
  ctx.fill();
  ctx.restore();
}

function farGlow(st, ctx) {
  const dawn = !!st.dawn;
  const t = st.reduce ? 0 : st.t;
  ctx.globalCompositeOperation = 'lighter';
  if (!dawn) {
    const f = st.flick(1);
    // la fenêtre
    spot(ctx, 4996, 513, 150, 130, [255, 160, 70], 0.34 * f);
    spot(ctx, 4996, 513, 44, 40, [255, 206, 130], 0.5 * f);
    // la bête : elle a sa propre pâleur
    spot(ctx, 5036, 650, 80, 50, [120, 140, 170], 0.12);
  }
  // la brume rampe au fond du chemin
  const mist = dawn ? [200, 180, 170] : [96, 112, 146];
  const n = st.q > 1 ? 9 : st.q > 0 ? 6 : 4;
  for (let i = 0; i < n; i++) {
    const x = 4300 + ((rnd(i + 3) * 1400 + t * (3 + rnd(i) * 5)) % 1400);
    const y = 600 + rnd(i + 12) * 190;
    spot(ctx, x, y, 260 + rnd(i + 5) * 220, 16 + rnd(i + 8) * 24, mist, dawn ? 0.1 : 0.085);
  }
  ctx.globalCompositeOperation = 'source-over';
  // fumée de la cheminée (la nuit seulement : au matin le feu est mort)
  if (!dawn && st.q > 0) {
    for (let k = 0; k < 6; k++) {
      const p = ((t * 0.05 + k / 6) % 1);
      spot(ctx, 5117 + p * 60 + Math.sin(t * 0.4 + k) * 6, 388 - p * 150, 10 + p * 40, 8 + p * 26, [70, 78, 96], 0.2 * (1 - p));
    }
  }
}

export const far = { paint: farPaint, lights: null, glow: farGlow };
