// La salle : murs chaulés, poutres, âtre, horloge, lit-clos, miroir voilé, fenêtre, banc, table, chandelles.
// La matière est peinte « en plein jour » ; c'est la passe de lumière (stage.js) qui fait la nuit.

import { INK, UMBER, WOOD, OAK, AMBER, GLOW, BONE, LINEN, SANG, COLD, PLASTER, BLACK, mix, css, clamp, poly, blob, blobPath, hatch, spot, grad, texture, rnd } from './kit.js';
import { CANDLE_POS, SEAT_POS } from './layout.js';
import { drawFigure, drawHatMan, figureShadow, drawHands, figureGlints, glowHatMan } from './figures.js';

const STONE = [128, 120, 110];
const BRASS = [214, 168, 86];
const TABLE_FAR = 650;

function rect(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.rect(x, y, w, h);
}

/** Une pièce de bois : couleur, fil (motif), arête éclairée par en dessous. */
function plank(st, ctx, x, y, w, h, color, { vertical = false, edge = 0.5, tex = 0.85 } = {}) {
  rect(ctx, x, y, w, h);
  ctx.fillStyle = css(color);
  ctx.fill();
  if (vertical) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 2);
    rect(ctx, 0, -w, h, w);
    texture(ctx, st.tex.wood, tex);
    ctx.restore();
  } else texture(ctx, st.tex.wood, tex);
  if (edge) {
    ctx.fillStyle = css(mix(color, GLOW, 0.5), 0.35 * edge);
    ctx.fillRect(x, y + h - 2, w, 2);
    ctx.fillStyle = css(INK, 0.4 * edge);
    ctx.fillRect(x, y, w, 1.5);
  }
}

// ───────────────────────── murs et charpente ─────────────────────────

function wall(st, ctx) {
  rect(ctx, -400, -400, 2400, 990);
  ctx.fillStyle = grad(ctx, 0, -100, 0, 590, [0, css(mix(PLASTER, INK, 0.3)), 0.45, css(PLASTER), 1, css(mix(PLASTER, UMBER, 0.45))]);
  ctx.fill();
  texture(ctx, st.tex.plaster, 1);
  // suie au-dessus de l'âtre, salpêtre au bas des murs
  spot(ctx, 215, 150, 260, 190, [26, 20, 16], 0.5);
  ctx.fillStyle = grad(ctx, 0, 470, 0, 590, [0, 'rgba(30,24,18,0)', 1, 'rgba(30,24,18,0.5)']);
  ctx.fillRect(-400, 470, 2400, 120);
  // poutres du plafond, puis la sablière
  for (let i = 0; i < 6; i++) {
    const x = -200 + i * 400;
    poly(ctx, [x, -400, x + 70, -400, x + 96, 92, x + 26, 92], css(mix(OAK, INK, 0.45)));
    texture(ctx, st.tex.wood, 0.8);
    ctx.fillStyle = css(INK, 0.5);
    ctx.fillRect(x + 22, 86, 80, 8);
  }
  plank(st, ctx, -400, 60, 2400, 46, mix(OAK, INK, 0.3), { edge: 0.8 });
  // ombre de la sablière sur le mur
  ctx.fillStyle = grad(ctx, 0, 106, 0, 150, [0, 'rgba(10,8,6,0.55)', 1, 'rgba(10,8,6,0)']);
  ctx.fillRect(-400, 106, 2400, 44);
}

function hearth(st, ctx) {
  const fire = 0.8; // matière fixe : le vacillement vient de la lumière et de l'émission
  // foyer : un trou noir, la plaque du fond rougie
  rect(ctx, 106, 266, 218, 326);
  ctx.fillStyle = css([16, 11, 9]);
  ctx.fill();
  spot(ctx, 215, 520, 120, 150, mix(SANG, AMBER, 0.4), 0.75 * fire);
  // jambages et linteau de granit
  for (const [x, w] of [[56, 56], [318, 56]]) {
    rect(ctx, x, 262, w, 330);
    ctx.fillStyle = css(STONE);
    ctx.fill();
    texture(ctx, st.tex.plaster, 1);
    ctx.strokeStyle = css(INK, 0.5);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let k = 1; k < 5; k++) {
      ctx.moveTo(x, 262 + k * 66 + (k % 2) * 6);
      ctx.lineTo(x + w, 262 + k * 66 - (k % 2) * 5);
    }
    ctx.stroke();
    // la face tournée vers le feu est plus claire
    ctx.fillStyle = grad(ctx, x, 0, x + w, 0, x < 200 ? [0, 'rgba(0,0,0,0.35)', 1, 'rgba(255,170,90,0.22)'] : [0, 'rgba(255,170,90,0.22)', 1, 'rgba(0,0,0,0.35)']);
    ctx.fillRect(x, 262, w, 330);
  }
  rect(ctx, 34, 222, 362, 46);
  ctx.fillStyle = css(mix(STONE, UMBER, 0.2));
  ctx.fill();
  texture(ctx, st.tex.plaster, 1);
  ctx.fillStyle = css(INK, 0.45);
  ctx.fillRect(34, 264, 362, 5);
  ctx.fillStyle = css(mix(STONE, GLOW, 0.4), 0.5);
  ctx.fillRect(34, 222, 362, 2.5);
  // les jours comptés au clou sur le manteau
  ctx.strokeStyle = css(mix(BONE, STONE, 0.25), 0.9);
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 26; i++) {
    const x = 150 + i * 8;
    ctx.moveTo(x, 236);
    ctx.lineTo(x + (i % 5 === 4 ? -30 : 0), 256);
  }
  ctx.stroke();
  // crémaillère, marmite
  ctx.strokeStyle = css([20, 16, 14]);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(215, 268);
  ctx.lineTo(215, 452);
  ctx.stroke();
  blob(ctx, [150, 470, 215, 455, 280, 470, 272, 520, 215, 536, 158, 520], css([30, 26, 24]));
  ctx.save();
  blobPath(ctx, [150, 470, 215, 455, 280, 470, 272, 520, 215, 536, 158, 520]);
  ctx.clip();
  spot(ctx, 215, 548, 70, 34, mix(AMBER, SANG, 0.4), 0.8 * fire);
  spot(ctx, 176, 478, 30, 18, [120, 110, 104], 0.35);
  ctx.restore();
  ctx.strokeStyle = css([20, 16, 14]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(215, 463, 62, 9, 0, 0, 6.2832);
  ctx.stroke();
  // bûches, cendres
  blob(ctx, [128, 578, 200, 566, 304, 574, 312, 592, 118, 592], css([34, 24, 18]));
  blob(ctx, [140, 572, 210, 560, 220, 572, 150, 584], css([52, 34, 22]));
  blob(ctx, [206, 566, 292, 562, 300, 574, 214, 580], css([46, 30, 20]));
  // la chaise de l'aîné, tournée vers le feu ; sa veste est restée sur le dossier
  const cw = mix(OAK, INK, 0.2);
  plank(st, ctx, 390, 430, 9, 160, cw, { vertical: true, edge: 0 });
  plank(st, ctx, 447, 430, 9, 160, cw, { vertical: true, edge: 0 });
  plank(st, ctx, 396, 484, 54, 8, cw, { edge: 0.6, tex: 0.5 });
  plank(st, ctx, 388, 522, 70, 12, mix(cw, WOOD, 0.3), { edge: 0.8 });
  const coat = [382, 436, 392, 420, 423, 413, 454, 420, 464, 436, 467, 500, 458, 532, 447, 486, 423, 480, 399, 486, 388, 532, 379, 500];
  blob(ctx, coat, css([52, 50, 62]));
  texture(ctx, st.tex.cloth, 0.9);
  ctx.save();
  blobPath(ctx, coat);
  ctx.clip();
  ctx.fillStyle = grad(ctx, 380, 0, 468, 0, [0, 'rgba(255,150,80,0.16)', 0.4, 'rgba(0,0,0,0.1)', 1, 'rgba(0,0,0,0.5)']);
  ctx.fillRect(376, 410, 96, 130);
  ctx.strokeStyle = css(INK, 0.6);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  // le col, la couture du dos, le pli des manches vides
  ctx.moveTo(404, 418);
  ctx.quadraticCurveTo(423, 432, 442, 418);
  ctx.moveTo(423, 430);
  ctx.lineTo(423, 480);
  ctx.moveTo(392, 444);
  ctx.quadraticCurveTo(388, 490, 392, 526);
  ctx.moveTo(454, 444);
  ctx.quadraticCurveTo(459, 490, 455, 526);
  ctx.stroke();
  ctx.restore();
}

/** À gauche de l'âtre : la provision de bois, la poêle à crêpes pendue à son clou. */
function woodpile(st, ctx) {
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 7 - r; k++) {
      const x = -196 + k * 31 + r * 15.5;
      const y = 574 - r * 27;
      const rad = 14 + rnd(k + r * 7) * 2.4;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, 7);
      ctx.fillStyle = css(mix(WOOD, BONE, 0.25 + rnd(k * 3 + r) * 0.2));
      ctx.fill();
      texture(ctx, st.tex.wood, 0.7);
      ctx.strokeStyle = css(mix(OAK, INK, 0.5));
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = css(OAK, 0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x + 1, y + 1, rad * 0.55, 0, 7);
      ctx.moveTo(x, y);
      ctx.lineTo(x + rad * 0.8, y - rad * 0.3);
      ctx.stroke();
    }
  }
  // la poêle, noire de suie, et la louche
  ctx.fillStyle = css([24, 22, 22]);
  ctx.beginPath();
  ctx.arc(-70, 372, 44, 0, 7);
  ctx.fill();
  ctx.fillRect(-75, 262, 10, 70);
  ctx.strokeStyle = css([86, 80, 76]);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(-70, 372, 41, 0.3, 2.4);
  ctx.stroke();
  ctx.strokeStyle = css([44, 40, 40]);
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, 266);
  ctx.lineTo(-8, 384);
  ctx.stroke();
  blob(ctx, [-22, 384, -8, 378, 6, 384, 2, 404, -8, 410, -18, 404], css([40, 36, 36]));
}

/** Au-dessus du banc : un petit crucifix de buis. */
function crucifix(st, ctx) {
  plank(st, ctx, 1452, 236, 9, 84, mix(OAK, INK, 0.3), { vertical: true, edge: 0, tex: 0.5 });
  plank(st, ctx, 1430, 258, 53, 8, mix(OAK, INK, 0.3), { edge: 0.6, tex: 0.5 });
  ctx.strokeStyle = css(mix(BONE, WOOD, 0.3));
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1438, 262);
  ctx.quadraticCurveTo(1456, 268, 1474, 262);
  ctx.moveTo(1456.5, 262);
  ctx.lineTo(1456.5, 298);
  ctx.stroke();
  ctx.fillStyle = css(mix(BONE, WOOD, 0.3));
  ctx.beginPath();
  ctx.arc(1456.5, 258, 4, 0, 7);
  ctx.fill();
}

function clock(st, ctx) {
  const c = mix(OAK, UMBER, 0.15);
  plank(st, ctx, 440, 152, 70, 438, c, { vertical: true, edge: 0 });
  plank(st, ctx, 432, 128, 86, 26, mix(c, WOOD, 0.4), { edge: 0.8 });
  plank(st, ctx, 434, 568, 82, 22, mix(c, INK, 0.2), { edge: 0.4 });
  // arêtes : la gaine est éclairée de la droite, par les chandelles
  ctx.fillStyle = grad(ctx, 440, 0, 510, 0, [0, 'rgba(0,0,0,0.4)', 0.6, 'rgba(0,0,0,0)', 1, 'rgba(255,200,130,0.16)']);
  ctx.fillRect(440, 152, 70, 438);
  // cadran d'émail jauni
  ctx.beginPath();
  ctx.arc(475, 205, 27, 0, 7);
  ctx.fillStyle = css(mix(BONE, AMBER, 0.12));
  ctx.fill();
  spot(ctx, 468, 196, 26, 26, [255, 250, 235], 0.4);
  ctx.strokeStyle = css(mix(BRASS, INK, 0.35));
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = css(INK, 0.75);
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * 6.2832;
    ctx.moveTo(475 + 19 * Math.sin(a), 205 - 19 * Math.cos(a));
    ctx.lineTo(475 + 23 * Math.sin(a), 205 - 23 * Math.cos(a));
  }
  ctx.stroke();
  // arrêtée sur quatre heures dix
  ctx.strokeStyle = css(INK);
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(475, 205);
  ctx.lineTo(475 + 12 * Math.sin((4.17 / 12) * 6.283), 205 - 12 * Math.cos((4.17 / 12) * 6.283));
  ctx.stroke();
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(475, 205);
  ctx.lineTo(475 + 20 * Math.sin((10 / 60) * 6.283), 205 - 20 * Math.cos((10 / 60) * 6.283));
  ctx.stroke();
  // la lunette du balancier : une vitre noire, le balancier immobile
  rect(ctx, 461, 268, 28, 206);
  ctx.fillStyle = css([12, 10, 10]);
  ctx.fill();
  ctx.fillStyle = css(mix(BRASS, INK, 0.3));
  ctx.fillRect(474, 286, 2, 148);
  ctx.beginPath();
  ctx.arc(475, 442, 11.5, 0, 7);
  ctx.fillStyle = css(BRASS);
  ctx.fill();
  spot(ctx, 471, 438, 8, 8, [255, 244, 210], 0.7);
  ctx.strokeStyle = css(mix(c, WOOD, 0.5));
  ctx.lineWidth = 2.5;
  ctx.strokeRect(461, 268, 28, 206);
  // reflet sur la vitre
  ctx.fillStyle = 'rgba(200,215,235,0.1)';
  poly(ctx, [463, 270, 472, 270, 465, 330, 463, 330]);
  ctx.fill();
}

function litClos(st, ctx) {
  const body = mix(OAK, WOOD, 0.35);
  plank(st, ctx, 590, 150, 350, 440, body, { vertical: true, edge: 0 });
  // intérieur du lit derrière les claires-voies
  for (const [x, open] of [[612, 0], [788, 0.2]]) {
    rect(ctx, x, 196, 130, 274);
    ctx.fillStyle = css(mix([10, 8, 8], OAK, open));
    ctx.fill();
  }
  // roues solaires ajourées et fuseaux tournés
  const lit = css(mix(WOOD, AMBER, 0.45));
  const dark = css(mix(OAK, INK, 0.55));
  for (const cx of [677, 853]) {
    for (const [col, lw, dx] of [[dark, 5, 0], [lit, 1.6, -1]]) {
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(cx + dx, 250 + dx, 30, 0, 7);
      for (let k = 0; k < 8; k++) {
        ctx.moveTo(cx + dx, 250 + dx);
        ctx.lineTo(cx + dx + 30 * Math.cos((k * Math.PI) / 4), 250 + dx + 30 * Math.sin((k * Math.PI) / 4));
      }
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, 250, 5, 0, 7);
    ctx.fillStyle = lit;
    ctx.fill();
    for (let k = 0; k < 7; k++) {
      const x = cx - 48 + k * 16;
      ctx.strokeStyle = dark;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x, 300);
      ctx.lineTo(x, 455);
      ctx.stroke();
      ctx.strokeStyle = lit;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x - 1.5, 302);
      ctx.lineTo(x - 1.5, 453);
      ctx.stroke();
      // bagues du tournage
      ctx.fillStyle = dark;
      for (const yy of [330, 378, 426]) {
        ctx.beginPath();
        ctx.ellipse(x, yy, 4.6, 3.2, 0, 0, 7);
        ctx.fill();
      }
    }
    // cadre de la porte
    ctx.strokeStyle = css(mix(OAK, INK, 0.3));
    ctx.lineWidth = 6;
    ctx.strokeRect(cx - 65, 196, 130, 274);
    ctx.strokeStyle = css(mix(WOOD, GLOW, 0.3), 0.5);
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - 62, 199, 124, 268);
  }
  // corniche, clous de cuivre
  plank(st, ctx, 580, 130, 370, 44, mix(body, WOOD, 0.5), { edge: 1 });
  ctx.fillStyle = css(BRASS);
  for (let i = 0; i < 22; i++) {
    ctx.beginPath();
    ctx.arc(598 + i * 16.2, 182, 2.1, 0, 7);
    ctx.fill();
  }
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.arc(765, 204 + i * 32, 2.1, 0, 7);
    ctx.fill();
  }
  // cœurs au fronton, et l'inscription au couteau
  const carve = css(mix(BONE, WOOD, 0.35));
  ctx.strokeStyle = carve;
  ctx.lineWidth = 2;
  for (const cx of [612, 918]) {
    ctx.beginPath();
    ctx.moveTo(cx, 164);
    ctx.bezierCurveTo(cx - 14, 148, cx - 16, 140, cx, 148);
    ctx.bezierCurveTo(cx + 16, 140, cx + 14, 148, cx, 164);
    ctx.stroke();
  }
  ctx.fillStyle = carve;
  ctx.font = '13px "IM Fell English", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Y. RIOU — A. KERVELLA — 1912', 765, 158);
  // banc-coffre au pied du lit
  plank(st, ctx, 596, 508, 338, 82, mix(OAK, WOOD, 0.25), { edge: 0 });
  plank(st, ctx, 590, 500, 350, 12, mix(OAK, WOOD, 0.55), { edge: 1 });
  ctx.strokeStyle = css(INK, 0.45);
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) ctx.strokeRect(612 + i * 106, 524, 94, 54);
  // le chapeau rond, sur la planche
  plank(st, ctx, 806, 428, 94, 7, mix(OAK, WOOD, 0.4), { edge: 1, tex: 0.5 });
  blob(ctx, [826, 428, 829, 410, 853, 404, 877, 410, 880, 428], css([22, 20, 22]));
  blob(ctx, [812, 426, 853, 420, 894, 426, 853, 432], css([18, 16, 18]));
  ctx.strokeStyle = css([70, 66, 76], 0.8);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(829, 422);
  ctx.quadraticCurveTo(853, 417, 877, 422);
  ctx.stroke();
}

function mirror(st, ctx) {
  // un miroir sous un drap noir
  plank(st, ctx, 986, 198, 108, 144, mix(OAK, WOOD, 0.3), { edge: 0.6 });
  if (st.uncovered) {
    rect(ctx, 998, 210, 84, 122);
    ctx.fillStyle = grad(ctx, 998, 210, 1082, 332, [0, css(mix(COLD, BONE, 0.5)), 0.5, css(mix(COLD, INK, 0.35)), 1, css(mix(COLD, BONE, 0.3))]);
    ctx.fill();
  }
  const drape = st.uncovered
    ? [982, 196, 1040, 188, 1098, 196, 1102, 250, 1088, 280, 1060, 268, 1030, 284, 1002, 270, 982, 282]
    : [982, 196, 1040, 188, 1098, 196, 1104, 300, 1092, 352, 1060, 338, 1030, 358, 1000, 340, 980, 352];
  blob(ctx, drape, css([22, 20, 22]));
  ctx.save();
  blobPath(ctx, drape);
  ctx.clip();
  // plis : alternance d'ombres et de reflets de crêpe
  for (let i = 0; i < 6; i++) {
    const x = 992 + i * 19;
    ctx.fillStyle = grad(ctx, x, 0, x + 19, 0, [0, 'rgba(0,0,0,0.5)', 0.5, 'rgba(96,100,120,0.34)', 1, 'rgba(0,0,0,0.5)']);
    ctx.fillRect(x, 186, 19, 180);
  }
  ctx.restore();
}

function windowPane(st, ctx) {
  // embrasure profonde, vitres sur la nuit
  rect(ctx, 1240, 190, 150, 186);
  ctx.fillStyle = css(mix(PLASTER, INK, 0.45));
  ctx.fill();
  texture(ctx, st.tex.plaster, 1);
  rect(ctx, 1254, 204, 122, 157);
  ctx.fillStyle = grad(ctx, 0, 204, 0, 361, [0, css([44, 58, 84]), 0.6, css([30, 40, 60]), 1, css([18, 22, 32])]);
  ctx.fill();
  // au loin, la barrière et quelque chose de pâle
  poly(ctx, [1258, 340, 1372, 336, 1372, 361, 1258, 361], css([14, 16, 22]));
  ctx.strokeStyle = css([10, 12, 16]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1266, 326);
  ctx.lineTo(1312, 322);
  ctx.moveTo(1266, 334);
  ctx.lineTo(1312, 330);
  ctx.moveTo(1270, 318);
  ctx.lineTo(1270, 342);
  ctx.moveTo(1308, 314);
  ctx.lineTo(1308, 340);
  ctx.stroke();
  blob(ctx, [1330, 322, 1348, 316, 1362, 324, 1362, 340, 1330, 340], css(mix([120, 140, 170], BONE, 0.45), 0.7));
  // croisillons
  const fr = css(mix(OAK, INK, 0.5));
  ctx.fillStyle = fr;
  ctx.fillRect(1311, 204, 8, 157);
  ctx.fillRect(1254, 277, 122, 7);
  ctx.strokeStyle = fr;
  ctx.lineWidth = 5;
  ctx.strokeRect(1254, 204, 122, 157);
  // buée, reflets
  ctx.fillStyle = 'rgba(190,205,230,0.07)';
  poly(ctx, [1258, 208, 1290, 208, 1262, 272, 1258, 272]);
  ctx.fill();
  poly(ctx, [1322, 288, 1344, 288, 1326, 356, 1322, 356]);
  ctx.fill();
}

const SHROUD = [1218, 540, 1222, 500, 1250, 478, 1288, 482, 1310, 500, 1380, 494, 1450, 500, 1520, 490, 1552, 470, 1566, 500, 1568, 540];

function bench(st, ctx) {
  // le banc
  plank(st, ctx, 1210, 540, 360, 20, mix(OAK, WOOD, 0.4), { edge: 1 });
  plank(st, ctx, 1226, 560, 18, 30, mix(OAK, INK, 0.2), { vertical: true, edge: 0 });
  plank(st, ctx, 1536, 560, 18, 30, mix(OAK, INK, 0.2), { vertical: true, edge: 0 });
  // la forme sous le drap : la tête vers la table
  blob(ctx, SHROUD, css(LINEN));
  texture(ctx, st.tex.cloth, 1);
  ctx.save();
  blobPath(ctx, SHROUD);
  ctx.clip();
  // modelé : le dessus du corps prend la lumière, les creux la perdent
  ctx.fillStyle = grad(ctx, 0, 468, 0, 544, [0, 'rgba(255,250,236,0.35)', 0.35, 'rgba(0,0,0,0)', 1, 'rgba(40,34,30,0.6)']);
  ctx.fillRect(1200, 460, 380, 90);
  spot(ctx, 1262, 492, 38, 22, [255, 250, 238], 0.5);
  spot(ctx, 1548, 484, 26, 20, [255, 250, 238], 0.4);
  spot(ctx, 1320, 512, 26, 16, [50, 44, 40], 0.5);
  spot(ctx, 1496, 508, 30, 14, [50, 44, 40], 0.4);
  // plis qui tombent
  ctx.strokeStyle = css([60, 52, 46], 0.6);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const x = 1244 + i * 44;
    ctx.moveTo(x, 500 + (i % 2) * 5);
    ctx.quadraticCurveTo(x + 7, 522, x - 4, 542);
  }
  ctx.stroke();
  ctx.restore();
  hatch(ctx, () => blobPath(ctx, SHROUD), 1300, 500, 270, 44, -0.12, st.q > 1 ? 6 : 10, css([70, 60, 54], 0.28), 1.1);
  if (st.uncoveredFace) {
    // le drap rabattu : un visage de cire
    blob(ctx, [1236, 502, 1250, 486, 1274, 488, 1286, 506, 1264, 520, 1240, 516], css([206, 196, 170]));
    ctx.save();
    blobPath(ctx, [1236, 502, 1250, 486, 1274, 488, 1286, 506, 1264, 520, 1240, 516]);
    ctx.clip();
    spot(ctx, 1256, 498, 9, 5, [70, 60, 56], 0.7);
    spot(ctx, 1272, 500, 7, 4, [70, 60, 56], 0.6);
    spot(ctx, 1262, 512, 10, 4, [90, 76, 68], 0.5);
    ctx.restore();
  }
  // un tabouret, l'assiette d'eau bénite, le brin de buis
  plank(st, ctx, 1170, 556, 52, 7, mix(OAK, WOOD, 0.4), { edge: 1, tex: 0.5 });
  plank(st, ctx, 1178, 563, 6, 27, mix(OAK, INK, 0.2), { vertical: true, edge: 0 });
  plank(st, ctx, 1208, 563, 6, 27, mix(OAK, INK, 0.2), { vertical: true, edge: 0 });
  blob(ctx, [1176, 550, 1196, 546, 1216, 550, 1196, 557], css([214, 206, 190]));
  blob(ctx, [1182, 550, 1196, 548, 1210, 550, 1196, 553], css([120, 132, 140]));
  ctx.strokeStyle = css([58, 78, 44]);
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1196, 550);
  ctx.quadraticCurveTo(1188, 532, 1200, 514);
  ctx.stroke();
  ctx.fillStyle = css([66, 90, 50]);
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse(1191 + (i % 2) * 7 + i * 0.8, 542 - i * 5, 4, 2, i % 2 ? 0.7 : -0.7, 0, 7);
    ctx.fill();
  }
}

function floor(st, ctx) {
  rect(ctx, -400, 590, 2400, 2900);
  ctx.fillStyle = grad(ctx, 0, 590, 0, 900, [0, css([82, 66, 50]), 1, css([64, 50, 38])]);
  ctx.fill();
  texture(ctx, st.tex.earth, 1);
  // ombre au pied des murs et des meubles
  ctx.fillStyle = grad(ctx, 0, 590, 0, 640, [0, 'rgba(8,6,5,0.7)', 1, 'rgba(8,6,5,0)']);
  ctx.fillRect(-400, 590, 2400, 50);
}

function cradle(st, ctx) {
  const c = mix(OAK, WOOD, 0.5);
  spot(ctx, 362, 652, 100, 16, [8, 6, 5], 0.6);
  blob(ctx, [288, 632, 360, 648, 436, 632, 436, 642, 360, 660, 288, 642], css(mix(c, INK, 0.3)));
  poly(ctx, [292, 566, 432, 566, 420, 630, 304, 630], css(c));
  texture(ctx, st.tex.wood, 0.9);
  poly(ctx, [290, 566, 300, 528, 332, 528, 336, 566], css(mix(c, WOOD, 0.3)));
  texture(ctx, st.tex.wood, 0.9);
  // le linge, et ce qui dort dessous
  blob(ctx, [334, 568, 380, 554, 430, 568, 380, 574], css(LINEN));
  ctx.strokeStyle = css(mix(c, INK, 0.5));
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    ctx.moveTo(312 + i * 20, 576);
    ctx.lineTo(314 + i * 19, 624);
  }
  ctx.stroke();
  ctx.fillStyle = css(mix(c, GLOW, 0.4), 0.5);
  ctx.fillRect(292, 566, 140, 2);
}

function dog(st, ctx) {
  // un chien noir couché, le museau blanc
  spot(ctx, 330, 786, 120, 14, [6, 5, 4], 0.6);
  const body = [236, 772, 262, 742, 318, 734, 372, 742, 404, 760, 412, 782, 250, 786];
  blob(ctx, body, css([26, 23, 22]));
  blob(ctx, [388, 752, 414, 744, 436, 756, 440, 772, 412, 780, 392, 772], css([28, 25, 24]));
  ctx.save();
  blobPath(ctx, body);
  ctx.clip();
  spot(ctx, 300, 738, 70, 14, [96, 84, 78], 0.4); // l'échine prend la lueur du feu
  ctx.restore();
  blob(ctx, [396, 748, 404, 736, 412, 748], css([20, 18, 18])); // oreille
  blob(ctx, [422, 762, 440, 760, 446, 770, 432, 776], css([214, 204, 190]));
}

// ───────────────────────── table, chandelles ─────────────────────────

function tablePath(ctx) {
  ctx.beginPath();
  ctx.moveTo(430, TABLE_FAR);
  ctx.lineTo(1170, TABLE_FAR);
  ctx.lineTo(1470, 1150);
  ctx.lineTo(1470, 3400);
  ctx.lineTo(130, 3400);
  ctx.lineTo(130, 1150);
  ctx.closePath();
}

function table(st, ctx) {
  // l'ombre de la table sur le sol
  spot(ctx, 800, 700, 560, 70, [6, 5, 4], 0.7);
  tablePath(ctx);
  ctx.fillStyle = grad(ctx, 0, TABLE_FAR, 0, 1250, [0, css(mix(WOOD, AMBER, 0.12)), 0.5, css(WOOD), 1, css(mix(WOOD, UMBER, 0.4))]);
  ctx.fill();
  texture(ctx, st.tex.wood, 1);
  ctx.save();
  tablePath(ctx);
  ctx.clip();
  // joints des planches : de plus en plus écartés vers le joueur
  ctx.strokeStyle = css(INK, 0.55);
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let k = 1; k < 16; k++) {
    const y = TABLE_FAR + 30 * Math.pow(k, 1.42);
    ctx.moveTo(100, y);
    ctx.lineTo(1500, y + 3);
  }
  ctx.stroke();
  ctx.strokeStyle = css(mix(WOOD, GLOW, 0.5), 0.2);
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let k = 1; k < 16; k++) {
    const y = TABLE_FAR + 30 * Math.pow(k, 1.42) + 2.4;
    ctx.moveTo(100, y);
    ctx.lineTo(1500, y + 3);
  }
  ctx.stroke();
  // usure : le milieu de la table est poli par les coudes, taché de cire
  spot(ctx, 800, 800, 380, 110, mix(WOOD, GLOW, 0.5), 0.2);
  for (let i = 0; i < 14; i++) spot(ctx, 470 + rnd(i) * 660, 690 + rnd(i + 40) * 240, 5 + rnd(i + 9) * 9, 2 + rnd(i + 3) * 3, [226, 214, 190], 0.28);
  ctx.restore();
  // chant de la table : il prend la lumière
  poly(ctx, [430, TABLE_FAR, 1170, TABLE_FAR, 1176, TABLE_FAR + 10, 424, TABLE_FAR + 10], css(mix(WOOD, GLOW, 0.35)));
  ctx.fillStyle = css(INK, 0.5);
  ctx.fillRect(424, TABLE_FAR + 10, 752, 2.5);
  // l'écuelle de lait et les crêpes, devant la place du bout ; la boîte du jeu
  spot(ctx, 662, 958, 62, 12, [8, 6, 5], 0.55);
  blob(ctx, [612, 930, 660, 918, 708, 930, 700, 952, 660, 960, 620, 952], css([196, 180, 156]));
  blob(ctx, [622, 931, 660, 922, 698, 931, 660, 943], css([244, 238, 222]));
  ctx.strokeStyle = css([120, 100, 80], 0.7);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(660, 932, 47, 11, 0, 0.1, 3.04);
  ctx.stroke();
  for (let i = 0; i < 3; i++) blob(ctx, [716, 946 - i * 4, 756, 940 - i * 4, 790, 948 - i * 4, 754, 958 - i * 4], css(mix([206, 160, 96], INK, i === 2 ? 0 : 0.25)));
  spot(ctx, 958, 968, 78, 12, [8, 6, 5], 0.55);
  poly(ctx, [900, 912, 1010, 908, 1018, 962, 896, 966], css(mix(OAK, INK, 0.25)));
  texture(ctx, st.tex.wood, 0.9);
  poly(ctx, [900, 912, 1010, 908, 1012, 919, 900, 923], css(mix(OAK, WOOD, 0.6)));
  ctx.strokeStyle = css(mix(BRASS, INK, 0.3));
  ctx.lineWidth = 1.4;
  ctx.strokeRect(946, 930, 22, 14);
}

function candleBody(st, ctx, i) {
  const c = st.candle(i);
  if (i === 0 && st.hidden.candle0) return;
  const { w, h, big } = c;
  ctx.save();
  ctx.translate(c.x, c.by);
  ctx.scale(c.sc, c.sc);
  // ombre de contact, bougeoir de fer-blanc
  spot(ctx, 0, 3, w * 2.6, 6, [6, 5, 4], 0.7);
  blob(ctx, [-w * 1.6, 0, 0, -5, w * 1.6, 0, 0, 6], css([96, 92, 86]));
  blob(ctx, [-w * 1.1, -1.5, 0, -5, w * 1.1, -1.5, 0, 2], css([150, 144, 132]));
  // cire : un cylindre, plus clair du côté de la flamme voisine, translucide en haut
  const wax = big ? [232, 220, 196] : [238, 228, 204];
  rect(ctx, -w / 2, -h, w, h);
  ctx.fillStyle = grad(ctx, -w / 2, 0, w / 2, 0, [0, css(mix(wax, UMBER, 0.5)), 0.3, css(wax), 0.7, css(mix(wax, [255, 250, 235], 0.5)), 1, css(mix(wax, UMBER, 0.35))]);
  ctx.fill();
  ctx.fillStyle = grad(ctx, 0, -h, 0, -h + 26, [0, 'rgba(255,214,150,0.75)', 1, 'rgba(255,214,150,0)']);
  ctx.fillRect(-w / 2, -h, w, Math.min(h, 26));
  // crans : la cire est marquée comme une règle
  ctx.strokeStyle = css([70, 54, 40], 0.85);
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let k = 1; k < Math.round(c.n); k++) {
    ctx.moveTo(-w / 2, -k * c.unit);
    ctx.lineTo(w * 0.2, -k * c.unit);
  }
  ctx.stroke();
  // coulures
  ctx.fillStyle = css(mix(wax, [255, 250, 235], 0.4));
  for (const [dx, len] of [[-w * 0.32, 0.5], [w * 0.28, 0.3]]) {
    const l = Math.min(h - 2, 10 + h * len * 0.4);
    ctx.beginPath();
    ctx.moveTo(dx - 2, -h);
    ctx.lineTo(dx + 2, -h);
    ctx.quadraticCurveTo(dx + 2.6, -h + l, dx, -h + l + 3);
    ctx.quadraticCurveTo(dx - 2.6, -h + l, dx - 2, -h);
    ctx.fill();
  }
  // mèche
  ctx.fillStyle = css([24, 18, 14]);
  ctx.fillRect(-0.8, -h - 5, 1.6, 5);
  ctx.restore();
}

function flame(st, ctx, i) {
  const c = st.candle(i);
  if (!c.lit) return;
  const f = st.flick(i);
  const tint = st.flameColor;
  const { h, big } = c;
  ctx.save();
  ctx.translate(c.x, c.by);
  ctx.scale(c.sc, c.sc);
  // halos : un large voile, puis le cœur
  ctx.globalCompositeOperation = 'lighter';
  spot(ctx, 0, -h - 14, (big ? 150 : 120) * (0.85 + 0.2 * f), (big ? 150 : 120) * (0.85 + 0.2 * f), tint, 0.075 * f);
  spot(ctx, 0, -h - 13, 46, 46, mix(tint, [255, 255, 240], 0.3), 0.5 * f);
  ctx.globalCompositeOperation = 'source-over';
  const fh = (big ? 30 : 24) * (0.8 + 0.3 * f);
  const sway = st.reduce ? 0 : Math.sin(st.t * 5.1 + i * 1.3) * 2.2 + Math.sin(st.t * 11.3 + i) * 0.8;
  const body = (k, col) => {
    ctx.beginPath();
    ctx.moveTo(0, -h - 1);
    ctx.bezierCurveTo(-6.8 * k, -h - fh * 0.34, -3 * k + sway, -h - fh * 0.8 * k, sway * k, -h - fh * k);
    ctx.bezierCurveTo(3 * k + sway, -h - fh * 0.8 * k, 6.8 * k, -h - fh * 0.34, 0, -h - 1);
    ctx.fillStyle = col;
    ctx.fill();
  };
  body(1, css(mix(tint, [255, 150, 60], 0.45), 0.9));
  body(0.72, css(mix(tint, [255, 240, 200], 0.6)));
  ctx.beginPath();
  ctx.ellipse(sway * 0.3, -h - fh * 0.3, 2.3, fh * 0.24, 0, 0, 7);
  ctx.fillStyle = 'rgba(255,252,238,0.97)';
  ctx.fill();
  // le pied de la flamme est bleu
  spot(ctx, 0, -h - 3, 5, 4, [90, 130, 220], 0.7);
  // fumée : un fil qui monte, plus épais quand la flamme faiblit
  if (st.q > 1 && !st.reduce) {
    ctx.strokeStyle = css([190, 180, 170], 0.05 + st.gutter * 0.25);
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sway, -h - fh);
    const t = st.t * 0.9 + i;
    ctx.bezierCurveTo(sway + 8 * Math.sin(t), -h - fh - 34, -10 * Math.sin(t * 0.7), -h - fh - 70, 12 * Math.sin(t * 0.5 + 1), -h - fh - 120);
    ctx.stroke();
  }
  ctx.restore();
}

function fan(st, ctx, seat) {
  const n = st.fans[seat] || 0;
  if (!n || st.hidden[seat]) return;
  const { x } = SEAT_POS[seat];
  // chacun tient ses cartes à l'écart de sa chandelle
  const cx = x + (seat === 1 ? 12 : seat === 3 ? -12 : -58);
  const cy = 640;
  ctx.save();
  ctx.translate(cx, cy);
  for (let k = 0; k < n; k++) {
    const a = (k - (n - 1) / 2) * 0.17;
    ctx.save();
    ctx.rotate(a);
    // dos des cartes : rouge sombre, un filet clair
    ctx.beginPath();
    ctx.rect(-10, -46, 20, 30);
    ctx.fillStyle = css([132, 44, 30]);
    ctx.fill();
    ctx.strokeStyle = css([40, 14, 10]);
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.strokeStyle = css([226, 190, 150], 0.55);
    ctx.lineWidth = 0.8;
    ctx.strokeRect(-7.5, -43.5, 15, 25);
    ctx.restore();
  }
  ctx.restore();
  drawHands(st, ctx, seat, cx, cy);
}

// ───────────────────────── la scène ─────────────────────────

// La salle se peint en quatre couches. Deux ne changent pas tant que le cadrage est fixe (le moteur les garde
// en réserve et ne les repeint pas à chaque image) ; deux sont vivantes.

/** Fixe : murs, meubles, sol. */
function back(st, ctx) {
  wall(st, ctx);
  woodpile(st, ctx);
  crucifix(st, ctx);
  hearth(st, ctx);
  clock(st, ctx);
  litClos(st, ctx);
  mirror(st, ctx);
  windowPane(st, ctx);
  bench(st, ctx);
  floor(st, ctx);
  cradle(st, ctx);
  dog(st, ctx);
}

/** Vivant : les ombres portées sur le mur (elles tremblent avec les flammes), puis ceux qui veillent. */
function mid(st, ctx) {
  for (const seat of [1, 3, 2]) if (!st.hidden[seat]) figureShadow(st, ctx, seat);
  for (const seat of [1, 3, 2]) if (!st.hidden[seat]) drawFigure(st, ctx, seat);
  if (st.memory > 0.3) drawHatMan(st, ctx);
}

/** Fixe : la table et ce qui y est posé. */
function front(st, ctx) {
  table(st, ctx);
}

/** Vivant : les chandelles (elles raccourcissent), les cartes dans les mains. */
function top(st, ctx) {
  for (const i of [1, 2, 3, 4, 0]) candleBody(st, ctx, i);
  for (const seat of [1, 2, 3]) fan(st, ctx, seat);
}

/** Ce qui, en changeant, oblige à repeindre les couches fixes. */
const key = (st) => `${st.uncovered ? 1 : 0}${st.uncoveredFace ? 1 : 0}`;

function lights(st) {
  const mem = st.memory;
  const tint = st.flameColor;
  const out = [];
  for (const i of [0, 1, 2, 3, 4]) {
    const c = st.candle(i);
    if (!c.lit) continue;
    const f = st.flick(i);
    out.push({ x: c.fx, y: c.fy, r: (c.big ? 640 : 560) * c.sc * (0.92 + 0.1 * f), c: tint, a: 0.98 * f });
    // la nappe de lumière sur la table, autour du pied
    out.push({ x: c.x, y: c.by + 6, r: 230 * c.sc, sy: 0.36, c: tint, a: 0.4 * f });
  }
  // chaque visage reçoit sa propre flamme, par en dessous : c'est là que l'œil doit aller
  for (const seat of [1, 2, 3]) {
    if (st.hidden[seat] || !st.candle(seat).lit) continue;
    const p = SEAT_POS[seat];
    const lx = seat === 1 ? 1 : seat === 3 ? -1 : 0;
    out.push({ x: p.x + lx * 22, y: p.y + 64, r: 200, c: tint, a: 0.62 * st.flick(seat) });
  }
  const fire = st.fire * (1 - mem * 0.8);
  out.push({ x: 215, y: 548, r: 520, c: [255, 132, 60], a: 0.8 * fire });
  out.push({ x: 215, y: 620, r: 300, sy: 0.4, c: [255, 120, 50], a: 0.5 * fire });
  // la nuit, par la fenêtre
  out.push({ x: 1315, y: 285, r: 250, c: [96, 124, 176], a: 0.42 });
  if (st.uncovered) out.push({ x: 1040, y: 280, r: 150, c: [120, 150, 200], a: 0.4 });
  const ambient = mem > 0.01 ? mix([12, 13, 21], [10, 16, 30], mem) : [12, 13, 21];
  return { ambient, lights: out };
}

function glow(st, ctx) {
  const fire = st.fire * (1 - st.memory * 0.8);
  const t = st.reduce ? 0 : st.t;
  // l'âtre : braises, flammes, étincelles
  ctx.globalCompositeOperation = 'lighter';
  spot(ctx, 215, 566, 96, 40, [255, 120, 40], 0.75 * fire);
  spot(ctx, 215, 520, 190, 170, [255, 110, 40], 0.14 * fire);
  ctx.globalCompositeOperation = 'source-over';
  // flammes : des langues souples, plus chaudes au cœur
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) {
    const x = 146 + i * 17.5 + Math.sin(t * 1.3 + i * 2.1) * 5;
    const h = (56 + 26 * Math.sin(t * (3.1 + i * 0.7) + i * 1.7) + 12 * Math.sin(t * 8.3 + i * 3)) * fire * (i % 2 ? 1 : 1.3);
    const lean = Math.sin(t * 2.2 + i) * 9;
    tongue(ctx, x, 590, 21, h * 1.1, lean, [255, 80, 20], 0.16);
    tongue(ctx, x, 590, 12, h, lean, [255, 110, 30], 0.3);
    tongue(ctx, x + 1, 590, 7, h * 0.66, lean * 0.7, [255, 170, 70], 0.36);
    tongue(ctx, x + 1, 590, 3.4, h * 0.38, lean * 0.4, [255, 230, 180], 0.4);
  }
  ctx.globalCompositeOperation = 'source-over';
  if (st.q > 1 && !st.reduce) {
    ctx.fillStyle = 'rgba(255,190,110,0.9)';
    for (let i = 0; i < 7; i++) {
      const p = (t * (0.22 + rnd(i) * 0.2) + rnd(i + 20)) % 1;
      ctx.globalAlpha = (1 - p) * fire;
      ctx.fillRect(150 + rnd(i + 5) * 130 + Math.sin(t * 2 + i) * 9, 570 - p * 230, 1.8, 1.8);
    }
    ctx.globalAlpha = 1;
  }
  // la fenêtre : la nuit a sa propre clarté
  ctx.globalCompositeOperation = 'lighter';
  spot(ctx, 1315, 282, 90, 110, [70, 96, 150], 0.3);
  ctx.globalCompositeOperation = 'source-over';
  // le bois ciré renvoie chaque flamme : une traînée claire sous le pied
  ctx.globalCompositeOperation = 'lighter';
  for (const i of [1, 2, 3, 4, 0]) {
    const c = st.candle(i);
    if (c.lit) spot(ctx, c.x, c.by + 46 * c.sc, 13 * c.sc, 84 * c.sc, st.flameColor, 0.13 * st.flick(i));
  }
  ctx.globalCompositeOperation = 'source-over';
  for (const i of [1, 2, 3, 4, 0]) flame(st, ctx, i);
  // les regards, l'œil du chien, le cuivre du balancier
  for (const seat of [1, 2, 3]) if (!st.hidden[seat]) figureGlints(st, ctx, seat);
  if (st.memory > 0.3) glowHatMan(st, ctx);
  ctx.fillStyle = css([255, 196, 120], 0.55 + 0.3 * fire);
  ctx.beginPath();
  ctx.arc(416, 757, 1.6, 0, 7);
  ctx.fill();
  ctx.fillStyle = css([255, 226, 170], 0.5);
  ctx.beginPath();
  ctx.arc(471, 438, 1.8, 0, 7);
  ctx.fill();
  // poussières dans la lumière
  if (st.q > 0 && !st.reduce) {
    ctx.globalCompositeOperation = 'lighter';
    for (const m of st.motes) {
      let near = 0;
      for (const i of [1, 2, 3, 4]) {
        const c = CANDLE_POS[i];
        const d = Math.hypot(m.x - c[0], m.y - (c[1] - 90));
        near = Math.max(near, 1 - d / 330);
      }
      if (near <= 0) continue;
      ctx.fillStyle = css(st.flameColor, near * 0.5 * (0.6 + 0.4 * Math.sin(st.t * 1.7 + m.ph)));
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.sz, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  if (st.memory > 0.01) {
    // le souvenir : la couleur s'en va
    ctx.globalCompositeOperation = 'saturation';
    if (ctx.globalCompositeOperation === 'saturation') {
      ctx.fillStyle = `rgba(128,128,128,${0.7 * st.memory})`;
      ctx.fillRect(-600, -600, 2800, 4200);
    }
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = `rgba(150,172,205,${0.5 * st.memory})`;
    ctx.fillRect(-600, -600, 2800, 4200);
    ctx.globalCompositeOperation = 'source-over';
  }
}

/** Une langue de feu : pleine à la base, elle se défait vers la pointe. */
function tongue(ctx, x, y, w, h, lean, col, a) {
  const g = ctx.createLinearGradient(0, y, 0, y - h);
  g.addColorStop(0, css(col, a));
  g.addColorStop(0.55, css(col, a * 0.75));
  g.addColorStop(1, css(col, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - w, y);
  ctx.bezierCurveTo(x - w * 1.1, y - h * 0.45, x + lean * 0.4 - w * 0.2, y - h * 0.7, x + lean, y - h);
  ctx.bezierCurveTo(x + lean * 0.5 + w * 0.5, y - h * 0.62, x + w * 1.1, y - h * 0.4, x + w, y);
  ctx.closePath();
  ctx.fill();
}

export const scene = { back, mid, front, top, key, lights, glow };
