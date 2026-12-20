// Captures de l'écran-titre pour la fenêtre d'installation d'Android (manifeste, champ « screenshots »).
// Elles ne montrent que le titre : rien du récit. Usage : node tools/make-screenshots.mjs
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from '../tests/e2e/bot.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = fileURLToPath(new URL('../app/assets/screenshots/', import.meta.url));
await mkdir(out, { recursive: true });
const PORT = 8143;
const server = spawn(process.execPath, ['tools/serve.mjs', String(PORT), 'app'], { cwd: root, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
try {
  for (const [name, width, height] of [['titre-paysage.jpg', 1280, 800], ['titre-portrait.jpg', 800, 1280]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, serviceWorkers: 'block', locale: 'fr-FR' });
    const page = await ctx.newPage();
    await page.goto(`http://localhost:${PORT}/`);
    await page.waitForSelector('#overlay .btn');
    await page.waitForTimeout(2500); // la scène sort du noir
    await page.screenshot({ path: out + name, type: 'jpeg', quality: 84 });
    await ctx.close();
    console.log(name);
  }
} finally {
  await browser.close();
  server.kill();
}
