// Fabrique les icônes de l'application à partir d'un dessin vectoriel écrit ici même (aucune image externe).
// Usage : node tools/make-icons.mjs   (demande Chromium via Playwright ; les PNG produits sont versionnés)
import { writeFile, mkdir } from 'node:fs/promises';
import { loadPlaywright } from '../tests/e2e/bot.mjs';

const svg = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<defs>
  <radialGradient id="bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#3a2412"/><stop offset="0.5" stop-color="#1c120a"/><stop offset="1" stop-color="#0b0907"/></radialGradient>
  <radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity="0.75"/><stop offset="0.35" stop-color="#f2a53a" stop-opacity="0.32"/><stop offset="1" stop-color="#f2a53a" stop-opacity="0"/></radialGradient>
  <linearGradient id="wax" x1="0" x2="1"><stop offset="0" stop-color="#b9a47c"/><stop offset="0.45" stop-color="#f1e6cc"/><stop offset="1" stop-color="#a08c66"/></linearGradient>
</defs>
<rect width="512" height="512" fill="url(#bg)"/>
<g transform="translate(256 256) scale(${pad}) translate(-256 -256)">
  <circle cx="256" cy="178" r="170" fill="url(#halo)"/>
  <ellipse cx="256" cy="432" rx="92" ry="16" fill="#060504"/>
  <rect x="222" y="232" width="68" height="200" rx="5" fill="url(#wax)"/>
  <g stroke="#2a1a0e" stroke-width="5" stroke-linecap="round">
    <path d="M222 262h22M222 290h22M222 318h22M222 346h22M222 374h22M222 402h22"/>
  </g>
  <path d="M256 236v-18" stroke="#1a120b" stroke-width="5" stroke-linecap="round"/>
  <path d="M256 98c26 34 40 58 40 82 0 26-18 44-40 44s-40-18-40-44c0-24 14-48 40-82z" fill="#f2a53a"/>
  <path d="M256 140c14 20 21 34 21 48 0 15-9.500 26-21 26s-21-11-21-26c0-14 7-28 21-48z" fill="#ffe9b8"/>
</g>
</svg>`;

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const out = new URL('../app/assets/icons/', import.meta.url);
await mkdir(out, { recursive: true });
async function shot(name, size, pad) {
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(`<style>html,body{margin:0;background:#0b0907}svg{display:block;width:${size}px;height:${size}px}</style>${svg(pad)}`);
  await writeFile(new URL(name, out), await page.screenshot({ type: 'png', omitBackground: false }));
  await page.close();
}
await shot('icon-512.png', 512, 1);
await shot('icon-192.png', 192, 1);
await shot('apple-touch-icon.png', 180, 0.96); // opaque, sans coins arrondis : iOS les arrondit lui-même
await shot('icon-maskable-512.png', 512, 0.74); // le dessin tient dans la zone sûre des icônes « masquables »
await browser.close();
console.log('icônes écrites dans app/assets/icons/');
