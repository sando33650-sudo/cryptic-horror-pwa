// Outils de dessin communs à toute la scène : palette, tracés, hachures, taches de lumière.
// Rien n'est chargé : tout ce qui apparaît à l'écran est tracé par ces fonctions.

export const INK = [11, 9, 7];
export const UMBER = [38, 25, 15];
export const WOOD = [118, 80, 48];
export const OAK = [92, 60, 36];
export const AMBER = [242, 165, 58];
export const GLOW = [255, 213, 138];
export const BONE = [233, 220, 192];
export const LINEN = [224, 214, 192];
export const SANG = [168, 54, 31];
export const COLD = [70, 100, 135];
export const PLASTER = [164, 146, 120];
export const SKIN = [226, 184, 146];
export const BLACK = [20, 17, 17];

export const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const css = (c, al = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${al})`;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, k) => a + (b - a) * k;

export function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

/** Contour organique fermé passant par les points (courbes lissées). Ne remplit pas. */
export function blobPath(ctx, pts) {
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
}

export function blob(ctx, pts, fill, stroke, lw) {
  blobPath(ctx, pts);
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

/** Hachures dans le chemin donné : la « taille de gouge » qui signe la gravure. */
export function hatch(ctx, path, x, y, w, h, angle, gap, color, lw = 1.4, jitter = 0.5) {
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

/** Tache douce (dégradé elliptique) : lumière, ombre ou modelé, selon la couleur et le mode de fusion courant. */
export function spot(ctx, x, y, rx, ry, color, alpha = 1, rot = 0, core = 0) {
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * core, 0, 0, rx);
  g.addColorStop(0, css(color, alpha));
  g.addColorStop(0.55, css(color, alpha * 0.42));
  g.addColorStop(1, css(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, 6.2832);
  ctx.fill();
  ctx.restore();
}

/** Dégradé linéaire en une ligne : stops = [position, couleur css, …]. */
export function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (let i = 0; i < stops.length; i += 2) g.addColorStop(stops[i], stops[i + 1]);
  return g;
}

/** Remplit le chemin courant d'une matière (motif) en mode « multiplier ». */
export function texture(ctx, pattern, alpha = 1) {
  if (!pattern) return;
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = alpha;
  ctx.fillStyle = pattern;
  ctx.fill();
  ctx.restore();
}

/** Pseudo-hasard déterministe et bon marché (pour des détails qui ne doivent pas trembler d'une image à l'autre). */
export const rnd = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
