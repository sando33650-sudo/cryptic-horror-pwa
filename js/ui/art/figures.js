// Les vivants, assis derrière la table, éclairés d'en bas par leur chandelle.
// Chaque visage est modelé : la matière d'abord (peau, étoffes), puis les ombres que jette une flamme placée sous le menton.

import { INK, GLOW, BONE, LINEN, SANG, mix, css, clamp, blob, blobPath, hatch, spot, grad, texture } from './kit.js';
import { SEAT_POS, LOOK } from './layout.js';

const SHADE = [40, 22, 15]; // ombre chaude, sur la peau
const DEEP = [16, 10, 9];
const LIT = [255, 232, 196];

// lx : de quel côté se trouve sa chandelle (−1 à gauche, +1 à droite, 0 en face).
const CAST = {
  f: { rw: 37, rh: 49, sh: 102, jaw: 0.66, skin: [226, 180, 140], iris: [104, 80, 48], lx: 1, cloth: [50, 54, 68], cuff: [212, 202, 182] },
  m: { rw: 39, rh: 50, sh: 108, jaw: 0.56, skin: [212, 176, 146], iris: [128, 136, 140], lx: 0, cloth: [60, 52, 50], cuff: [60, 52, 50] },
  n: { rw: 35, rh: 47, sh: 92, jaw: 0.5, skin: [234, 200, 170], iris: [62, 44, 30], lx: -1, cloth: [40, 38, 45], cuff: [40, 38, 45] },
};

/** Posture d'un personnage à cet instant : où est sa tête, où il regarde, s'il a les yeux baissés. */
export function pose(st, seat) {
  const p = SEAT_POS[seat];
  const who = p.who;
  const c = CAST[who];
  const target = st.looks[who];
  const look = LOOK[target] || LOOK.table;
  let gx = look[0];
  if (target === 'player' || target === 'table' || target === 'door') gx = seat === 1 ? 0.45 : seat === 3 ? -0.45 : 0;
  else if (target === 'mort') gx = 1;
  else if (target === 'cradle') gx = -1;
  else if (target === 'm') gx = seat === 1 ? 1 : -1;
  else if (target === 'n') gx = 1;
  else if (target === 'f') gx = -1;
  const gy = look[1];
  const breathe = st.reduce ? 0 : Math.sin(st.t * 0.9 + seat * 2) * 1.6;
  const down = gy > 0.8;
  const hx = p.x + gx * 7;
  const hy = p.y + breathe + (down ? 6 : 0);
  const blink = !st.reduce && (st.t * 0.37 + seat * 1.3) % 4.6 < 0.09;
  return { p, who, c, seat, gx, gy, breathe, hx, hy, fx: hx + gx * 6, ey: hy - 9 + gy * 2, ex: c.rw * 0.44, sy: p.y + 72 + breathe, down, closed: blink };
}

function headPath(ctx, hx, hy, c) {
  const { rw, rh, jaw } = c;
  ctx.beginPath();
  ctx.moveTo(hx - rw, hy - 8);
  ctx.bezierCurveTo(hx - rw, hy - rh - 6, hx + rw, hy - rh - 6, hx + rw, hy - 8);
  ctx.bezierCurveTo(hx + rw, hy + 24, hx + rw * jaw, hy + rh, hx, hy + rh + 2);
  ctx.bezierCurveTo(hx - rw * jaw, hy + rh, hx - rw, hy + 24, hx - rw, hy - 8);
  ctx.closePath();
}

function bustPts(o) {
  const { p, sy } = o;
  const sh = o.c.sh;
  return [p.x - sh, 664, p.x - sh + 8, sy + 50, p.x - 52, sy + 4, p.x, sy - 8, p.x + 52, sy + 4, p.x + sh - 8, sy + 50, p.x + sh, 664];
}

// ───────────────────────── ombres portées sur le mur ─────────────────────────

/** L'ombre d'un vivant, jetée par sa chandelle sur le mur derrière lui : plus grande que lui, et qui tremble. */
export function figureShadow(st, ctx, seat) {
  const o = pose(st, seat);
  const c = st.candle(seat);
  if (!c.lit) return;
  const f = st.flick(seat);
  const t = st.reduce ? 0 : st.t;
  const cx = c.fx + Math.sin(t * 5.3 + seat * 2) * 2.5;
  const cy = c.fy + 26 + Math.sin(t * 7.1 + seat) * 1.5;
  const { hx, hy, who } = o;
  const { rw, rh } = o.c;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-400, -400, 2400, 990);
  ctx.clip();
  // pénombre : trois silhouettes à peine décalées
  for (const [k, al] of [[1.47, 0.36], [1.52, 0.18]]) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(k, k);
    ctx.translate(-cx, -cy);
    ctx.fillStyle = css([7, 5, 6], al * (0.8 + 0.25 * f));
    blobPath(ctx, bustPts(o));
    ctx.fill();
    if (who === 'n' && !st.bareHead) {
      blobPath(ctx, [hx - rw - 34, hy + 92, hx - rw - 11, hy - rh + 14, hx - 16, hy - rh - 18, hx + 16, hy - rh - 18, hx + rw + 11, hy - rh + 14, hx + rw + 34, hy + 92]);
    } else {
      ctx.beginPath();
      ctx.ellipse(hx, hy - 4, rw + 3, rh + (who === 'm' ? 12 : 6), 0, 0, 6.2832);
    }
    ctx.fill();
    ctx.fillRect(hx - 16, hy + rh - 10, 32, 34);
    ctx.restore();
  }
  ctx.restore();
}

// ───────────────────────── étoffes ─────────────────────────

function bust(st, ctx, o) {
  const { p, sy, who, c } = o;
  const x = p.x;
  const pts = bustPts(o);
  blob(ctx, pts, css(c.cloth));
  texture(ctx, st.tex.cloth, 0.9);
  ctx.save();
  blobPath(ctx, pts);
  ctx.clip();
  // le haut des épaules se perd dans l'ombre ; le bas reçoit la flamme
  ctx.fillStyle = grad(ctx, 0, sy - 10, 0, 660, [0, 'rgba(8,6,6,0.62)', 0.5, 'rgba(8,6,6,0.22)', 1, 'rgba(8,6,6,0)']);
  ctx.fillRect(x - 130, sy - 12, 260, 250);
  if (who === 'm') {
    // châle de laine croisé sur la poitrine, la pointe rentrée dans le tablier
    const shawl = [x - 96, sy + 64, x - 58, sy + 12, x, sy - 4, x + 58, sy + 12, x + 96, sy + 64, x + 60, 664, x - 60, 664];
    blob(ctx, shawl, css([134, 116, 98]));
    texture(ctx, st.tex.cloth, 1);
    const sp = () => blobPath(ctx, shawl);
    hatch(ctx, sp, x - 100, sy - 6, 200, 250, 0.82, st.q > 1 ? 7 : 10, css([52, 40, 32], 0.3), 1.2, 0.1);
    hatch(ctx, sp, x - 100, sy - 6, 200, 250, -0.82, st.q > 1 ? 7 : 10, css([52, 40, 32], 0.24), 1.2, 0.1);
    // les deux pans se croisent : une ombre le long du bord qui passe dessous
    ctx.strokeStyle = css(DEEP, 0.75);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 44, sy + 10);
    ctx.quadraticCurveTo(x + 4, sy + 70, x - 34, 664);
    ctx.stroke();
    ctx.strokeStyle = css([196, 176, 150], 0.7);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x - 44, sy + 10);
    ctx.quadraticCurveTo(x - 2, sy + 72, x + 36, 664);
    ctx.stroke();
    // col de toile blanche
    blob(ctx, [x - 22, sy + 2, x, sy + 16, x + 22, sy + 2, x + 12, sy - 6, x - 12, sy - 6], css(LINEN));
    // une petite croix d'argent
    ctx.strokeStyle = css([210, 208, 200]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, sy + 26);
    ctx.lineTo(x, sy + 44);
    ctx.moveTo(x - 6, sy + 32);
    ctx.lineTo(x + 6, sy + 32);
    ctx.stroke();
  } else if (who === 'n') {
    // corsage de deuil : drap noir, un liseré de velours, une rangée de boutons de jais
    ctx.strokeStyle = css([112, 110, 124], 0.8);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 34, sy + 10);
    ctx.quadraticCurveTo(x, sy + 52, x + 34, sy + 10);
    ctx.stroke();
    ctx.strokeStyle = css([18, 16, 20]);
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x - 34, sy + 18);
    ctx.quadraticCurveTo(x, sy + 60, x + 34, sy + 18);
    ctx.stroke();
    ctx.fillStyle = css([20, 18, 22]);
    for (let k = 0; k < 6; k++) {
      ctx.beginPath();
      ctx.arc(x, sy + 62 + k * 17, 3.2, 0, 7);
      ctx.fill();
    }
    // plis du drap, de l'épaule vers la taille
    ctx.strokeStyle = css([88, 86, 100], 0.5);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (const s of [-1, 1]) {
      ctx.moveTo(x + s * 60, sy + 40);
      ctx.quadraticCurveTo(x + s * 46, sy + 110, x + s * 30, 664);
      ctx.moveTo(x + s * 78, sy + 70);
      ctx.quadraticCurveTo(x + s * 70, sy + 120, x + s * 62, 664);
    }
    ctx.stroke();
  } else {
    // chemise de chanvre, gilet à deux rangs de boutons
    blob(ctx, [x - 24, sy - 2, x, sy + 8, x + 24, sy - 2, x + 15, 664, x - 15, 664], css([220, 210, 190]));
    texture(ctx, st.tex.cloth, 1);
    ctx.strokeStyle = css([120, 104, 84], 0.6);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, sy + 10);
    ctx.lineTo(x, 660);
    ctx.stroke();
    // col droit
    blob(ctx, [x - 23, sy - 4, x - 6, sy + 12, x, sy + 4, x + 6, sy + 12, x + 23, sy - 4, x + 18, sy - 12, x - 18, sy - 12], css([230, 222, 204]));
    // revers du gilet, galon
    for (const s of [-1, 1]) {
      blob(ctx, [x + s * 24, sy, x + s * 15, 664, x + s * 46, 664, x + s * 50, sy + 26], css(mix(c.cloth, [90, 96, 120], 0.4)));
      ctx.strokeStyle = css([150, 124, 70], 0.75);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + s * 23, sy + 2);
      ctx.lineTo(x + s * 14.5, 664);
      ctx.stroke();
    }
    ctx.fillStyle = css([216, 172, 92]);
    for (let k = 0; k < 4; k++) {
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(x + s * 32, sy + 46 + k * 23, 3.4, 0, 7);
        ctx.fill();
      }
    }
    // plis des manches
    ctx.strokeStyle = css(DEEP, 0.55);
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const s of [-1, 1]) {
      ctx.moveTo(x + s * 66, sy + 44);
      ctx.quadraticCurveTo(x + s * 76, sy + 100, x + s * 70, 664);
    }
    ctx.stroke();
  }
  // l'ombre du menton sur la gorge
  spot(ctx, o.hx, o.hy + o.c.rh + 26, 40, 16, DEEP, 0.5);
  ctx.restore();
}

function neck(st, ctx, o) {
  const { hx, hy, p, sy, c, who } = o;
  const pts = [hx - 15, hy + 36, hx + 15, hy + 36, p.x + 19, sy + 6, p.x - 19, sy + 6];
  blob(ctx, pts, css(mix(c.skin, SHADE, 0.5)));
  ctx.save();
  blobPath(ctx, pts);
  ctx.clip();
  ctx.fillStyle = grad(ctx, hx - 19, 0, hx + 19, 0, [0, css(DEEP, 0.6), 0.35, css(DEEP, 0), 0.65, css(DEEP, 0), 1, css(DEEP, 0.6)]);
  ctx.fillRect(hx - 22, hy + 30, 44, 60);
  // sous la mâchoire, l'ombre ; plus bas, la gorge prend la lumière
  spot(ctx, hx, hy + c.rh + 2, 26, 11, DEEP, 0.75);
  spot(ctx, p.x + c.lx * 4, sy - 4, 12, 9, LIT, 0.22);
  if (who === 'm') {
    ctx.strokeStyle = css(DEEP, 0.4);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy + 54);
    ctx.lineTo(p.x - 7, sy + 4);
    ctx.moveTo(hx + 6, hy + 54);
    ctx.lineTo(p.x + 7, sy + 4);
    ctx.stroke();
  }
  ctx.restore();
}

// ───────────────────────── visage ─────────────────────────

function eyeShape(ctx, cx, ey, s, who, open = 1) {
  // amande : le coin extérieur un peu plus bas chez Marjan, un peu plus haut chez Naïg ;
  // `open` < 1 : la paupière descend (le regard posé sur les cartes)
  const tilt = who === 'm' ? 1.2 : who === 'n' ? -0.8 : 0;
  ctx.beginPath();
  ctx.moveTo(cx - s * 8.4, ey - 0.4);
  ctx.quadraticCurveTo(cx - s * 1, ey - 0.4 - 5.8 * open, cx + s * 8.4, ey - 0.8 + tilt);
  ctx.quadraticCurveTo(cx + s * 0.5, ey + 3.4, cx - s * 8.4, ey - 0.4);
  ctx.closePath();
}

function face(st, ctx, o) {
  const { hx, hy, fx, ey, ex, c, who, gx, gy } = o;
  const { rw, rh, skin, lx } = c;
  ctx.save();
  headPath(ctx, hx, hy, c);
  ctx.fillStyle = css(skin);
  ctx.fill();
  ctx.clip();

  // ── les grandes masses ──
  // la flamme est sous le menton : le bas du visage est clair, le front se perd
  ctx.fillStyle = grad(ctx, 0, hy + rh, 0, hy - rh - 6, [0, css(LIT, 0.3), 0.26, css(LIT, 0), 0.5, css(SHADE, 0.2), 0.76, css(SHADE, 0.62), 1, css(DEEP, 0.92)]);
  ctx.fillRect(hx - rw - 2, hy - rh - 8, rw * 2 + 4, rh * 2 + 12);
  // et elle est d'un côté : l'autre joue tourne dans l'ombre
  if (lx) {
    const x0 = hx + lx * rw;
    const x1 = hx - lx * rw;
    ctx.fillStyle = grad(ctx, x0, 0, x1, 0, [0, css(LIT, 0.16), 0.3, css(SHADE, 0), 0.72, css(SHADE, 0.5), 1, css(DEEP, 0.85)]);
  } else {
    ctx.fillStyle = grad(ctx, hx - rw, 0, hx + rw, 0, [0, css(DEEP, 0.5), 0.24, css(SHADE, 0), 0.76, css(SHADE, 0), 1, css(DEEP, 0.5)]);
  }
  ctx.fillRect(hx - rw - 2, hy - rh - 8, rw * 2 + 4, rh * 2 + 12);

  // ── orbites, arcades ──
  for (const s of [-1, 1]) {
    const cx = fx + s * ex;
    spot(ctx, cx, ey - 1, 19, 13, DEEP, who === 'm' ? 0.66 : 0.62);
    // le dessus de la pommette fait de l'ombre sous l'œil (la lumière monte)
    spot(ctx, cx + s * 2, ey + 8, 14, 5, SHADE, who === 'n' ? 0.55 : 0.42);
    // l'arcade, elle, prend la lumière par en dessous
    spot(ctx, cx + s * 1, ey - 12, 12, 4, LIT, 0.2);
  }
  // ── joues ──
  for (const s of [-1, 1]) {
    const near = lx === 0 ? 0.75 : s === lx ? 1 : 0.35;
    spot(ctx, fx + s * rw * 0.56, hy + 15, 15, 12, LIT, 0.42 * near);
    if (who === 'm') {
      // joues creusées, sillons
      spot(ctx, fx + s * rw * 0.66, hy + 24, 9, 16, SHADE, 0.62);
    }
    if (who === 'f') spot(ctx, fx + s * rw * 0.52, hy + 12, 12, 8, SANG, 0.16 * near);
  }
  // ── nez : l'arête dans l'ombre, le dessous éclairé ──
  blob(ctx, [fx - 3.4, ey + 1, fx + 3.4, ey + 1, fx + 7, hy + 13, fx, hy + 10.5, fx - 7, hy + 13], css(SHADE, 0.3));
  if (lx) spot(ctx, fx - lx * 6, ey + 10, 6, 15, DEEP, 0.36);
  spot(ctx, fx + lx * 1.5, hy + 16.5, 9.5, 4.6, LIT, 0.95);
  ctx.fillStyle = css(DEEP, 0.85);
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(fx + s * 4.4, hy + 17.6, 2.3, 1.3, s * 0.3, 0, 7);
    ctx.fill();
  }
  // ailes du nez
  ctx.strokeStyle = css(SHADE, 0.6);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (const s of [-1, 1]) {
    ctx.moveTo(fx + s * 7.6, hy + 12);
    ctx.quadraticCurveTo(fx + s * 9.4, hy + 16, fx + s * 6.6, hy + 19);
  }
  ctx.stroke();

  // ── bouche ──
  const my = hy + 30;
  const tremble = who === 'm' && st.lips > 0 && !st.reduce ? Math.sin(st.t * 9) * 1.6 : 0;
  const mw = who === 'm' ? 10.5 : who === 'n' ? 10 : 11.5;
  const curve = (who === 'n' ? 1.6 : who === 'f' ? 0.8 : -0.8) + tremble;
  // lèvre du haut : dans l'ombre
  blob(ctx, [fx - mw, my, fx - 4, my - (who === 'm' ? 1.4 : 2.6), fx, my - (who === 'm' ? 0.8 : 1.6), fx + 4, my - (who === 'm' ? 1.4 : 2.6), fx + mw, my, fx, my + curve + 0.6], css(mix(SHADE, SANG, who === 'm' ? 0.2 : 0.42), 0.6));
  // lèvre du bas : elle reçoit la flamme
  blob(ctx, [fx - mw + 2, my + 0.6, fx, my + curve + 1, fx + mw - 2, my + 0.6, fx, my + (who === 'm' ? 5 : 7)], css(mix(skin, SANG, who === 'm' ? 0.18 : 0.34)));
  spot(ctx, fx + lx * 1.5, my + 4.4, 6, 2.2, LIT, 0.6);
  ctx.strokeStyle = css(DEEP, 0.9);
  ctx.lineWidth = who === 'm' ? 1.3 : 1.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(fx - mw, my + (who === 'm' ? 1 : 0));
  ctx.quadraticCurveTo(fx, my + curve, fx + mw, my + (who === 'm' ? 1 : 0));
  ctx.stroke();
  // menton, et le creux sous la lèvre
  spot(ctx, fx, my + 10, 8, 2.6, SHADE, 0.4);
  spot(ctx, fx + lx * 2, hy + rh - 7, 13, 7, LIT, 0.55);

  // ── yeux ──
  for (const s of [-1, 1]) {
    const cx = fx + s * ex;
    if (!o.closed) {
      const open = o.down ? 0.4 : 1;
      if (o.down) {
        // la paupière baissée : une peau bombée, que la flamme éclaire par en dessous
        ctx.beginPath();
        ctx.moveTo(cx - s * 8.4, ey - 0.4);
        ctx.quadraticCurveTo(cx - s * 1, ey - 6.6, cx + s * 8.6, ey - 0.6);
        ctx.quadraticCurveTo(cx - s * 1, ey - 0.4 - 5.8 * open, cx - s * 8.4, ey - 0.4);
        ctx.fillStyle = css(mix(skin, SHADE, 0.34));
        ctx.fill();
      }
      ctx.save();
      eyeShape(ctx, cx, ey, s, who, open);
      ctx.fillStyle = css(mix(mix(BONE, skin, 0.45), SHADE, 0.22));
      ctx.fill();
      ctx.clip();
      // la paupière fait de l'ombre sur le haut de l'œil
      ctx.fillStyle = grad(ctx, 0, ey - 6, 0, ey + 3, [0, css(DEEP, 0.75), 0.6, css(DEEP, 0.12), 1, css(DEEP, 0)]);
      ctx.fillRect(cx - 10, ey - 7, 20, 12);
      const ix = cx + gx * 3.1;
      const iy = o.down ? ey + 0.9 : ey - 1.5 + gy * 1.3;
      ctx.beginPath();
      ctx.arc(ix, iy, 4, 0, 7);
      ctx.fillStyle = css(mix(c.iris, DEEP, 0.25));
      ctx.fill();
      // le bas de l'iris est traversé par la lumière
      spot(ctx, ix, iy + 2.2, 3.6, 2.4, mix(c.iris, LIT, 0.5), 0.8);
      ctx.beginPath();
      ctx.arc(ix, iy, 1.9, 0, 7);
      ctx.fillStyle = css([6, 4, 4]);
      ctx.fill();
      ctx.restore();
      // paupière du haut : un trait ferme, les cils au coin
      ctx.strokeStyle = css(DEEP);
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(cx - s * 8.6, ey - 0.4);
      ctx.quadraticCurveTo(cx - s * 1, ey - 0.8 - 5.8 * open, cx + s * 9.4, ey - 0.4 + (who === 'm' ? 1.4 : who === 'n' ? -0.9 : 0));
      ctx.stroke();
      // paupière du bas : éclairée
      ctx.strokeStyle = css(LIT, 0.35);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - s * 6.5, ey + 2.4);
      ctx.quadraticCurveTo(cx, ey + 4.4, cx + s * 7, ey + 1.8);
      ctx.stroke();
      // pli de la paupière
      ctx.strokeStyle = css(DEEP, 0.55);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - s * 7, ey - 5);
      ctx.quadraticCurveTo(cx, ey - 9.4, cx + s * 8, ey - 4.4);
      ctx.stroke();
    } else {
      // yeux baissés : la paupière, bombée, reçoit la lumière ; les cils font un trait
      blob(ctx, [cx - 8.4, ey - 0.6, cx, ey - 5.6, cx + 8.4, ey - 0.6, cx, ey + 3], css(mix(skin, SHADE, 0.42)));
      spot(ctx, cx, ey + 0.8, 6, 2.2, LIT, 0.16);
      ctx.strokeStyle = css(DEEP);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 8.6, ey - 0.4);
      ctx.quadraticCurveTo(cx, ey + 4, cx + 8.6, ey - 0.4);
      ctx.stroke();
      ctx.strokeStyle = css(DEEP, 0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 7, ey - 5);
      ctx.quadraticCurveTo(cx, ey - 8.6, cx + 7, ey - 5);
      ctx.stroke();
    }
    // sourcil
    ctx.lineCap = 'round';
    if (who === 'm') {
      ctx.strokeStyle = css([116, 108, 102], 0.9);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - s * 9, ey - 14.5);
      ctx.quadraticCurveTo(cx, ey - 18, cx + s * 11, ey - 11.5);
      ctx.stroke();
    } else if (who === 'n') {
      ctx.strokeStyle = css([26, 18, 14]);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - s * 9.5, ey - 11.6);
      ctx.quadraticCurveTo(cx + s * 1, ey - 14.6, cx + s * 11, ey - 12.6);
      ctx.stroke();
    } else {
      ctx.strokeStyle = css([36, 25, 18]);
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx - s * 9, ey - 14.4);
      ctx.quadraticCurveTo(cx + s * 1, ey - 16.6, cx + s * 11.5, ey - 11.8);
      ctx.stroke();
    }
  }

  // ── l'âge, la jeunesse ──
  if (who === 'm') {
    ctx.strokeStyle = css(SHADE, 0.5);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const s of [-1, 1]) {
      // sillons de la bouche, pattes d'oie, poches
      ctx.moveTo(fx + s * 10, hy + 14);
      ctx.quadraticCurveTo(fx + s * 17, hy + 26, fx + s * 14.5, hy + 39);
      ctx.moveTo(fx + s * (ex + 11), ey - 2);
      ctx.lineTo(fx + s * (ex + 16), ey - 5);
      ctx.moveTo(fx + s * (ex + 11), ey + 1);
      ctx.lineTo(fx + s * (ex + 16), ey + 2);
      ctx.moveTo(fx + s * (ex - 7), ey + 7);
      ctx.quadraticCurveTo(fx + s * ex, ey + 10.5, fx + s * (ex + 8), ey + 6);
      ctx.moveTo(fx + s * 5, my - 4.5);
      ctx.lineTo(fx + s * 5.5, my - 8);
    }
    // front
    for (let k = 0; k < 3; k++) {
      ctx.moveTo(fx - 17 + k * 2, hy - 27 - k * 5.5);
      ctx.quadraticCurveTo(fx, hy - 30 - k * 5.5, fx + 17 - k * 2, hy - 27 - k * 5.5);
    }
    // entre les sourcils
    ctx.moveTo(fx - 2.5, ey - 18);
    ctx.lineTo(fx - 2, ey - 11);
    ctx.moveTo(fx + 2.5, ey - 18);
    ctx.lineTo(fx + 2, ey - 11);
    ctx.stroke();
  }
  if (who === 'f') {
    // un duvet, pas une moustache
    ctx.strokeStyle = css(SHADE, 0.45);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let k = -3; k <= 3; k++) {
      ctx.moveTo(fx + k * 3, my - 6.5);
      ctx.lineTo(fx + k * 3.3, my - 3.4);
    }
    ctx.stroke();
  }
  if (who === 'n') {
    // des nuits sans sommeil
    for (const s of [-1, 1]) spot(ctx, fx + s * ex, ey + 6, 9, 3.2, [70, 60, 84], 0.4);
  }
  // quelques tailles de gouge du côté de l'ombre : la main du graveur
  if (st.q > 1) {
    // (on est déjà à l'intérieur du contour du visage : un simple rectangle suffit à borner les tailles)
    const sx = lx > 0 ? hx - rw - 2 : lx < 0 ? hx + rw * 0.28 : hx - rw - 2;
    const sw = lx ? rw * 0.74 : rw * 2 + 4;
    const box = (x, y, w, h) => () => {
      ctx.beginPath();
      ctx.rect(x, y, w, h);
    };
    hatch(ctx, box(sx, hy - rh - 6, sw, rh * 2 + 10), sx, hy - rh - 6, sw, rh * 2 + 10, -0.55 * (lx || 1), 5, css(DEEP, lx ? 0.16 : 0.08), 0.9, 0.25);
    hatch(ctx, box(hx - rw - 2, hy - rh - 8, rw * 2 + 4, rh * 0.74), hx - rw - 2, hy - rh - 8, rw * 2 + 4, rh * 0.74, 0.1, 4.4, css(DEEP, 0.13), 0.9, 0.12);
  }
  ctx.restore();
}

// ───────────────────────── coiffes, cheveux ─────────────────────────

function hair(st, ctx, o) {
  const { hx, hy, who, c } = o;
  const { rw, rh } = c;
  if (who === 'm') {
    // coiffe de travail : un bonnet de toile serré, deux brides qui pendent
    const cap = [hx - rw - 3, hy - 4, hx - rw + 2, hy - rh + 4, hx - 14, hy - rh - 15, hx + 14, hy - rh - 15, hx + rw - 2, hy - rh + 4, hx + rw + 3, hy - 4, hx + rw - 7, hy - 22, hx, hy - 30, hx - rw + 7, hy - 22];
    blob(ctx, cap, css(LINEN));
    texture(ctx, st.tex.cloth, 1);
    ctx.save();
    blobPath(ctx, cap);
    ctx.clip();
    ctx.fillStyle = grad(ctx, 0, hy - rh - 16, 0, hy - 4, [0, css(DEEP, 0.78), 0.55, css(SHADE, 0.36), 1, css(SHADE, 0)]);
    ctx.fillRect(hx - rw - 6, hy - rh - 18, rw * 2 + 12, rh + 20);
    // fronces
    ctx.strokeStyle = css(SHADE, 0.45);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let k = -4; k <= 4; k++) {
      ctx.moveTo(hx + k * 8.6, hy - 24 - (4 - Math.abs(k)) * 1.2);
      ctx.quadraticCurveTo(hx + k * 7.4, hy - rh + 2, hx + k * 4.4, hy - rh - 14);
    }
    ctx.stroke();
    ctx.restore();
    // le bord qui encadre le front : un fil de lumière
    ctx.strokeStyle = css([255, 246, 226], 0.8);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx - rw + 2, hy - 6);
    ctx.bezierCurveTo(hx - rw + 7, hy - 24, hx - 14, hy - 31, hx, hy - 30);
    ctx.bezierCurveTo(hx + 14, hy - 31, hx + rw - 7, hy - 24, hx + rw - 2, hy - 6);
    ctx.stroke();
    // mèches grises aux tempes
    ctx.strokeStyle = css([170, 164, 156], 0.7);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const s of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        ctx.moveTo(hx + s * (rw - 6 - k * 2), hy - 20 + k * 3);
        ctx.quadraticCurveTo(hx + s * (rw - 1), hy - 12 + k * 3, hx + s * (rw - 2), hy - 3 + k * 2);
      }
    }
    ctx.stroke();
    for (const s of [-1, 1]) {
      const br = [hx + s * (rw - 2), hy - 4, hx + s * (rw + 6), hy + 20, hx + s * (rw - 3), hy + 62, hx + s * (rw - 13), hy + 34];
      blob(ctx, br, css(mix(LINEN, SHADE, 0.12)));
      ctx.strokeStyle = css(SHADE, 0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx + s * (rw + 1), hy + 2);
      ctx.quadraticCurveTo(hx + s * (rw + 1), hy + 30, hx + s * (rw - 7), hy + 58);
      ctx.stroke();
    }
  } else if (who === 'n') {
    if (st.bareHead) {
      // tête nue : les cheveux tirés, la raie au milieu, des mèches échappées
      const h = [hx - rw - 5, hy + 8, hx - rw - 1, hy - rh + 6, hx, hy - rh - 12, hx + rw + 1, hy - rh + 6, hx + rw + 5, hy + 8, hx + rw - 6, hy - 18, hx + 4, hy - 30, hx, hy - 34, hx - 4, hy - 30, hx - rw + 6, hy - 18];
      blob(ctx, h, css([46, 32, 24]));
      ctx.save();
      blobPath(ctx, h);
      ctx.clip();
      ctx.fillStyle = grad(ctx, 0, hy - rh - 12, 0, hy, [0, css(DEEP, 0.85), 1, css(DEEP, 0.1)]);
      ctx.fillRect(hx - rw - 8, hy - rh - 14, rw * 2 + 16, rh + 30);
      ctx.strokeStyle = css([150, 106, 70], 0.55);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const s of [-1, 1]) {
        for (let k = 1; k <= 5; k++) {
          ctx.moveTo(hx + s * 1.5, hy - 32);
          ctx.quadraticCurveTo(hx + s * k * 7, hy - 36 + k * 1.5, hx + s * (rw - 3 + k * 0.4), hy - 20 + k * 5);
        }
      }
      ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = css([40, 28, 21], 0.9);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (const s of [-1, 1]) {
        ctx.moveTo(hx + s * (rw - 5), hy - 14);
        ctx.quadraticCurveTo(hx + s * (rw + 5), hy + 8, hx + s * (rw - 3), hy + 30);
        ctx.moveTo(hx + s * (rw - 9), hy - 16);
        ctx.quadraticCurveTo(hx + s * (rw - 1), hy, hx + s * (rw - 8), hy + 16);
      }
      ctx.stroke();
    } else {
      // coiffe de deuil : une cape noire qui tombe aux épaules ; le visage au fond
      const cape = [hx - rw - 34, hy + 92, hx - rw - 11, hy - rh + 14, hx - 16, hy - rh - 18, hx + 16, hy - rh - 18, hx + rw + 11, hy - rh + 14, hx + rw + 34, hy + 92, hx + rw + 4, hy + 60, hx + rw - 2, hy + 6, hx + rw - 7, hy - 22, hx, hy - 31, hx - rw + 7, hy - 22, hx - rw + 2, hy + 6, hx - rw - 4, hy + 60];
      blob(ctx, cape, css([34, 32, 38]));
      texture(ctx, st.tex.cloth, 0.8);
      ctx.save();
      blobPath(ctx, cape);
      ctx.clip();
      ctx.fillStyle = grad(ctx, 0, hy - rh - 18, 0, hy + 92, [0, css([4, 4, 5], 0.9), 0.5, css([4, 4, 5], 0.5), 1, css([4, 4, 5], 0.1)]);
      ctx.fillRect(hx - rw - 40, hy - rh - 20, rw * 2 + 80, rh + 116);
      // plis lourds : le drap luit à peine
      ctx.strokeStyle = css([120, 122, 140], 0.4);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (const s of [-1, 1]) {
        ctx.moveTo(hx + s * (rw + 2), hy - 6);
        ctx.quadraticCurveTo(hx + s * (rw + 9), hy + 40, hx + s * (rw + 14), hy + 88);
        ctx.moveTo(hx + s * (rw + 7), hy - rh + 22);
        ctx.quadraticCurveTo(hx + s * (rw + 17), hy + 30, hx + s * (rw + 26), hy + 90);
      }
      ctx.stroke();
      ctx.restore();
      // le liseré, autour du visage
      ctx.strokeStyle = css([150, 150, 168], 0.7);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(hx - rw + 2, hy + 6);
      ctx.bezierCurveTo(hx - rw + 6, hy - 26, hx - 14, hy - 32, hx, hy - 31);
      ctx.bezierCurveTo(hx + 14, hy - 32, hx + rw - 6, hy - 26, hx + rw - 2, hy + 6);
      ctx.stroke();
    }
  } else {
    // oreilles : celle du côté de la flamme rougit par transparence
    // cheveux en désordre
    const h = [hx - rw - 3, hy - 1, hx - rw, hy - rh + 6, hx - 12, hy - rh - 11, hx + 16, hy - rh - 10, hx + rw + 1, hy - rh + 8, hx + rw + 3, hy - 1, hx + rw - 7, hy - 22, hx + 16, hy - 20, hx + 6, hy - 27, hx - 4, hy - 19, hx - 12, hy - 25, hx - rw + 8, hy - 24];
    blob(ctx, h, css([52, 36, 25]));
    ctx.save();
    blobPath(ctx, h);
    ctx.clip();
    ctx.fillStyle = grad(ctx, 0, hy - rh - 12, 0, hy - 14, [0, css(DEEP, 0.88), 1, css(DEEP, 0.1)]);
    ctx.fillRect(hx - rw - 6, hy - rh - 14, rw * 2 + 12, rh + 16);
    ctx.strokeStyle = css([168, 118, 74], 0.55);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let k = -4; k <= 4; k++) {
      ctx.moveTo(hx + k * 8, hy - 21 - (k % 2) * 3);
      ctx.quadraticCurveTo(hx + k * 9 + 5, hy - rh + 6, hx + k * 7 + 9, hy - rh - 7);
    }
    ctx.stroke();
    ctx.restore();
    // épis
    ctx.strokeStyle = css([40, 28, 20]);
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy - rh - 9);
    ctx.quadraticCurveTo(hx + 18, hy - rh - 19, hx + 25, hy - rh - 16);
    ctx.moveTo(hx - 6, hy - rh - 10);
    ctx.quadraticCurveTo(hx - 8, hy - rh - 18, hx - 2, hy - rh - 20);
    ctx.stroke();
  }
}

function ears(ctx, o) {
  const { hx, hy, c } = o;
  for (const s of [-1, 1]) {
    const near = s === c.lx;
    blob(ctx, [hx + s * (c.rw - 3), hy - 9, hx + s * (c.rw + 7), hy - 7, hx + s * (c.rw + 6), hy + 8, hx + s * (c.rw - 2), hy + 13], css(mix(c.skin, near ? SANG : SHADE, near ? 0.3 : 0.6)));
  }
}

/** Un vivant : buste, cou, visage, coiffe. */
export function drawFigure(st, ctx, seat) {
  const o = pose(st, seat);
  ctx.save();
  ctx.lineCap = 'round';
  bust(st, ctx, o);
  neck(st, ctx, o);
  if (o.who === 'f') ears(ctx, o);
  face(st, ctx, o);
  hair(st, ctx, o);
  ctx.restore();
}

/** Après la passe de lumière : l'éclat des yeux. C'est lui qui fait qu'on se sent regardé. */
export function figureGlints(st, ctx, seat) {
  const o = pose(st, seat);
  if (o.closed) return;
  const f = clamp(st.flick(seat), 0.4, 1.1) * (o.down ? 0.6 : 1);
  const lx = o.c.lx;
  for (const s of [-1, 1]) {
    const ix = o.fx + s * o.ex + o.gx * 3.1;
    const iy = o.down ? o.ey - 0.2 : o.ey - 1.5 + o.gy * 1.3;
    ctx.fillStyle = css([255, 238, 206], 0.95 * f);
    ctx.beginPath();
    ctx.arc(ix + lx * 1.3 + 0.4, iy + 1.5, 1.15, 0, 7);
    ctx.fill();
    ctx.fillStyle = css([255, 238, 206], 0.4 * f);
    ctx.beginPath();
    ctx.arc(ix - lx * 1.2 - 1, iy + 2.1, 0.7, 0, 7);
    ctx.fill();
  }
}

/** Les mains qui tiennent l'éventail de cartes, au bord de la table. */
export function drawHands(st, ctx, seat, cx, cy) {
  const c = CAST[SEAT_POS[seat].who];
  // manche
  blob(ctx, [cx - 27, cy + 13, cx - 19, cy - 1, cx + 19, cy - 1, cx + 27, cy + 13], css(c.cuff));
  // le poing fermé sur les cartes
  const fist = [cx - 16, cy + 4, cx - 17, cy - 9, cx - 8, cy - 16, cx + 8, cy - 16, cx + 17, cy - 9, cx + 16, cy + 4];
  blob(ctx, fist, css(mix(c.skin, SHADE, 0.12)));
  ctx.save();
  blobPath(ctx, fist);
  ctx.clip();
  spot(ctx, cx, cy + 5, 20, 8, LIT, 0.4);
  ctx.strokeStyle = css(SHADE, 0.75);
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  for (let k = -1; k <= 1; k++) {
    ctx.moveTo(cx + k * 8 + 4, cy - 15);
    ctx.quadraticCurveTo(cx + k * 8.4 + 5, cy - 6, cx + k * 8 + 4, cy + 2);
  }
  ctx.stroke();
  ctx.restore();
  // le pouce, par-dessus
  blob(ctx, [cx - 15, cy - 6, cx - 9, cy - 21, cx - 3, cy - 22, cx - 4, cy - 10, cx - 9, cy - 3], css(mix(c.skin, LIT, 0.1)));
  ctx.strokeStyle = css(SHADE, 0.6);
  ctx.lineWidth = 1;
  ctx.stroke();
}

// ───────────────────────── l'homme au feutre ─────────────────────────

/** Dans le souvenir : une forme noire sous un chapeau rond. */
export function drawHatMan(st, ctx) {
  const x = 800;
  const y = 405;
  ctx.save();
  ctx.globalAlpha = clamp((st.memory - 0.3) / 0.7, 0, 1);
  blob(ctx, [x - 150, 664, x - 130, 540, x - 60, 496, x, 488, x + 60, 496, x + 130, 540, x + 150, 664], css([13, 13, 16]));
  blob(ctx, [x - 44, y - 10, x - 40, y + 44, x, y + 62, x + 40, y + 44, x + 44, y - 10], css([15, 15, 18]));
  blob(ctx, [x - 104, y - 16, x - 50, y - 26, x + 50, y - 26, x + 104, y - 16, x + 60, y - 4, x - 60, y - 4], css([9, 9, 12]));
  blob(ctx, [x - 46, y - 22, x - 40, y - 76, x, y - 86, x + 40, y - 76, x + 46, y - 22], css([9, 9, 12]));
  // le ruban du chapeau, un rien plus clair
  ctx.strokeStyle = css([60, 62, 76], 0.7);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 45, y - 28);
  ctx.quadraticCurveTo(x, y - 34, x + 45, y - 28);
  ctx.stroke();
  ctx.restore();
}

/** On ne voit de lui que deux petites flammes blanches. */
export function glowHatMan(st, ctx) {
  const x = 800;
  const y = 405;
  const a = clamp((st.memory - 0.3) / 0.7, 0, 1);
  const f = st.flick(7);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const s of [-1, 1]) spot(ctx, x + s * 16, y + 12, 15, 17, [150, 176, 220], 0.3 * a * f);
  ctx.globalCompositeOperation = 'source-over';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(x + s * 16, y + 12, 2.2, 4.6 * (0.8 + 0.3 * f), 0, 0, 7);
    ctx.fillStyle = `rgba(240,244,250,${0.92 * f * a})`;
    ctx.fill();
  }
  ctx.restore();
}
