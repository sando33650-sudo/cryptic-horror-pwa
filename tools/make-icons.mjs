// Fabrique les icônes de l'application à partir d'un dessin vectoriel écrit ici même (aucune image externe).
// Usage : node tools/make-icons.mjs   (demande Chromium via Playwright ; les PNG produits sont versionnés)
import { writeFile, mkdir } from 'node:fs/promises';
import { loadPlaywright } from '../tests/e2e/bot.mjs';

// Une chandelle graduée sur une table de ferme : la cire translucide en haut, les crans, la coulure, le reflet sur le bois.
const svg = (pad) => {
  const ty = 256 + (404 - 256) * pad; // bord de la table (hors du groupe réduit, pour qu'elle aille d'un bord à l'autre)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<defs>
  <radialGradient id="bg" cx="50%" cy="36%" r="82%"><stop offset="0" stop-color="#4b2d15"/><stop offset="0.4" stop-color="#22150b"/><stop offset="1" stop-color="#070605"/></radialGradient>
  <radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe2a6" stop-opacity="0.85"/><stop offset="0.22" stop-color="#ffb55a" stop-opacity="0.42"/><stop offset="0.6" stop-color="#f2a53a" stop-opacity="0.1"/><stop offset="1" stop-color="#f2a53a" stop-opacity="0"/></radialGradient>
  <linearGradient id="wax" x1="0" x2="1"><stop offset="0" stop-color="#8a7552"/><stop offset="0.28" stop-color="#e6d8b6"/><stop offset="0.6" stop-color="#fff6de"/><stop offset="1" stop-color="#a48d66"/></linearGradient>
  <linearGradient id="waxTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc56e" stop-opacity="0.9"/><stop offset="1" stop-color="#ffc56e" stop-opacity="0"/></linearGradient>
  <linearGradient id="waxLow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0f08" stop-opacity="0"/><stop offset="1" stop-color="#1a0f08" stop-opacity="0.55"/></linearGradient>
  <linearGradient id="table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4d28"/><stop offset="0.5" stop-color="#3c2413"/><stop offset="1" stop-color="#120b07"/></linearGradient>
  <radialGradient id="flame" cx="50%" cy="72%" r="60%"><stop offset="0" stop-color="#fffbea"/><stop offset="0.38" stop-color="#ffe08a"/><stop offset="0.75" stop-color="#f79a2e"/><stop offset="1" stop-color="#d9601a"/></radialGradient>
  <radialGradient id="vig" cx="50%" cy="45%" r="72%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.7"/></radialGradient>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="1" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.5 0 0 0 -0.16"/></filter>
</defs>
<rect width="512" height="512" fill="url(#bg)"/>
<rect x="0" y="${ty}" width="512" height="${512 - ty}" fill="url(#table)"/>
<g stroke="#120b07" stroke-opacity="0.6" stroke-width="2.5"><path d="M0 ${ty + (512 - ty) * 0.34}h512M0 ${ty + (512 - ty) * 0.72}h512"/></g>
<path d="M0 ${ty}h512" stroke="#d8985a" stroke-opacity="0.55" stroke-width="3"/>
<g transform="translate(256 256) scale(${pad}) translate(-256 -256)">
  <circle cx="256" cy="170" r="210" fill="url(#halo)"/>
  <ellipse cx="256" cy="440" rx="170" ry="30" fill="#ffb55a" opacity="0.3" filter="url(#soft)"/>
  <ellipse cx="256" cy="424" rx="92" ry="16" fill="#050403" opacity="0.85"/>
  <ellipse cx="256" cy="417" rx="74" ry="12.5" fill="#6f695f"/>
  <ellipse cx="256" cy="413" rx="56" ry="8.5" fill="#aaa293"/>
  <rect x="220" y="226" width="72" height="190" rx="6" fill="url(#wax)"/>
  <rect x="220" y="226" width="72" height="70" rx="6" fill="url(#waxTop)"/>
  <rect x="220" y="330" width="72" height="86" rx="6" fill="url(#waxLow)"/>
  <path d="M231 226c0 34-3 58 5 64s10-22 10-64z" fill="#fff4d9"/>
  <path d="M271 226c0 24-2 38 4.500 42s7.500-15 7.500-42z" fill="#f4e6c4"/>
  <g stroke="#3a2613" stroke-width="4.500" stroke-linecap="round"><path d="M220 262h26M220 291h26M220 320h26M220 349h26M220 378h26"/></g>
  <path d="M256 230v-20" stroke="#1a120b" stroke-width="5" stroke-linecap="round"/>
  <path d="M256 84c30 38 46 66 46 92 0 30-21 50-46 50s-46-20-46-50c0-26 16-54 46-92z" fill="#f08a24" opacity="0.5" filter="url(#soft)"/>
  <path d="M256 92c27 36 41 60 41 85 0 27-18.500 45-41 45s-41-18-41-45c0-25 14-49 41-85z" fill="url(#flame)"/>
  <ellipse cx="256" cy="212" rx="12" ry="9" fill="#5f8fe0" opacity="0.75"/>
  <path d="M256 150c11 16 16 28 16 39 0 12-7.500 20-16 20s-16-8-16-20c0-11 5-23 16-39z" fill="#fffdf2"/>
</g>
<rect width="512" height="512" fill="url(#vig)"/>
<rect width="512" height="512" filter="url(#grain)" opacity="0.2"/>
</svg>`;
};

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
