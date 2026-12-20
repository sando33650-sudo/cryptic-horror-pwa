// Matières fabriquées au lancement (aucune image chargée) : grain, bois, chaux, toile, terre.
// Ce sont de petites tuiles raccordables, utilisées comme motifs en mode « multiplier ».

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Bruit de valeur raccordable (taille en pixels, nombre de cellules par côté). */
function valueNoise(size, cells, seed) {
  const r = rng(seed);
  const g = new Float32Array(cells * cells);
  for (let i = 0; i < g.length; i++) g[i] = r();
  const out = new Float32Array(size * size);
  const step = cells / size;
  for (let y = 0; y < size; y++) {
    const fy = y * step;
    const y0 = Math.floor(fy);
    const ty = fy - y0;
    const sy = ty * ty * (3 - 2 * ty);
    const ya = (y0 % cells) * cells;
    const yb = ((y0 + 1) % cells) * cells;
    for (let x = 0; x < size; x++) {
      const fx = x * step;
      const x0 = Math.floor(fx);
      const tx = fx - x0;
      const sx = tx * tx * (3 - 2 * tx);
      const xa = x0 % cells;
      const xb = (x0 + 1) % cells;
      const top = g[ya + xa] + (g[ya + xb] - g[ya + xa]) * sx;
      const bot = g[yb + xa] + (g[yb + xb] - g[yb + xa]) * sx;
      out[y * size + x] = top + (bot - top) * sy;
    }
  }
  return out;
}

function fbm(size, seed, octaves) {
  const out = new Float32Array(size * size);
  let total = 0;
  octaves.forEach(([cells, amp], k) => {
    const n = valueNoise(size, cells, seed + k * 101);
    for (let i = 0; i < out.length; i++) out[i] += n[i] * amp;
    total += amp;
  });
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/** Écrit un champ de valeurs (0..1) dans un canevas, entre deux niveaux de gris teintés. */
function paint(field, size, lo, hi, tint = [1, 1, 1], speck = 0, seed = 1) {
  const c = canvas(size, size);
  const ctx = c.getContext('2d');
  const im = ctx.createImageData(size, size);
  const r = rng(seed);
  for (let i = 0; i < field.length; i++) {
    let v = lo + (hi - lo) * field[i];
    if (speck) v += (r() - 0.5) * speck;
    v = Math.max(0, Math.min(1, v)) * 255;
    im.data[i * 4] = v * tint[0];
    im.data[i * 4 + 1] = v * tint[1];
    im.data[i * 4 + 2] = v * tint[2];
    im.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
  return c;
}

function grainTile() {
  const size = 192;
  const f = new Float32Array(size * size);
  const r = rng(12345);
  for (let i = 0; i < f.length; i++) f[i] = r();
  return paint(f, size, 0.5, 1, [1, 1, 1]);
}

function plasterTile() {
  const size = 384;
  const f = fbm(size, 77, [[3, 1], [7, 0.6], [17, 0.35], [41, 0.2]]);
  const c = paint(f, size, 0.62, 1.02, [1, 0.985, 0.95], 0.07, 9);
  const ctx = c.getContext('2d');
  const r = rng(5);
  // coups de brosse du chaulage, lézardes fines
  ctx.globalAlpha = 0.07;
  ctx.strokeStyle = '#000';
  for (let i = 0; i < 70; i++) {
    const y = r() * size;
    const x = r() * size;
    ctx.lineWidth = 0.6 + r() * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 30 + r() * 40, y + (r() - 0.5) * 6, x + 60 + r() * 90, y + (r() - 0.5) * 8);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 4; i++) {
    let x = r() * size;
    let y = r() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 9; k++) {
      x += (r() - 0.5) * 16;
      y += 6 + r() * 12;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  return c;
}

function woodTile() {
  const w = 512;
  const h = 256;
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(214,208,200)';
  ctx.fillRect(0, 0, w, h);
  const r = rng(31);
  // fil du bois : des lignes ondulées, raccordées à gauche et à droite
  for (let i = 0; i < 150; i++) {
    const y0 = r() * h;
    const a = 1.5 + r() * 5;
    const k = (1 + Math.floor(r() * 3)) * ((2 * Math.PI) / w);
    const ph = r() * 6.28;
    const dark = r() < 0.72;
    ctx.strokeStyle = dark ? `rgba(40,26,14,${0.05 + r() * 0.2})` : `rgba(255,246,230,${0.05 + r() * 0.12})`;
    ctx.lineWidth = 0.5 + r() * (dark ? 2.4 : 1.2);
    for (const off of [-h, 0, h]) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = y0 + off + a * Math.sin(x * k + ph) + a * 0.4 * Math.sin(x * k * 3 + ph * 2);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }
  // deux nœuds
  for (const [kx, ky, kr] of [[130, 70, 13], [372, 186, 9]]) {
    for (let q = 5; q >= 1; q--) {
      ctx.beginPath();
      ctx.ellipse(kx, ky, kr * q * 0.5, kr * q * 0.22, 0, 0, 6.2832);
      ctx.strokeStyle = `rgba(30,18,10,${0.1 + 0.06 * (5 - q)})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(kx, ky, kr * 0.45, kr * 0.2, 0, 0, 6.2832);
    ctx.fillStyle = 'rgba(24,14,8,0.5)';
    ctx.fill();
  }
  return c;
}

function clothTile() {
  const size = 96;
  const c = canvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(236,234,230)';
  ctx.fillRect(0, 0, size, size);
  const r = rng(8);
  for (let i = 0; i < size; i += 3) {
    ctx.fillStyle = `rgba(60,50,40,${0.05 + r() * 0.1})`;
    ctx.fillRect(0, i, size, 1);
    ctx.fillStyle = `rgba(60,50,40,${0.04 + r() * 0.08})`;
    ctx.fillRect(i, 0, 1, size);
  }
  return c;
}

function earthTile() {
  const size = 256;
  const f = fbm(size, 211, [[4, 1], [11, 0.7], [29, 0.5]]);
  const c = paint(f, size, 0.5, 1, [1, 0.97, 0.93], 0.16, 3);
  const ctx = c.getContext('2d');
  const r = rng(17);
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = `rgba(20,14,10,${0.12 + r() * 0.2})`;
    ctx.beginPath();
    ctx.ellipse(r() * size, r() * size, 1 + r() * 3, 0.6 + r() * 1.4, 0, 0, 6.2832);
    ctx.fill();
  }
  return c;
}

/** Fabrique les tuiles une fois, puis les motifs pour un contexte de dessin donné. */
export function makeTextures(ctx) {
  const tiles = { grain: grainTile(), plaster: plasterTile(), wood: woodTile(), cloth: clothTile(), earth: earthTile() };
  const pat = {};
  for (const k in tiles) pat[k] = ctx.createPattern(tiles[k], 'repeat');
  return pat;
}
