// Dresse la liste des fichiers du jeu et l'inscrit, avec une empreinte de version, dans app/sw.js.
// À relancer après toute modification de app/ :  node tools/build-precache.mjs
// (`--check` vérifie seulement que sw.js est à jour ; le test unitaire s'en sert.)
import { createHash } from 'node:crypto';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, relative, sep } from 'node:path';

const root = fileURLToPath(new URL('../app/', import.meta.url));
// (les captures d'écran ne servent qu'à la fenêtre d'installation d'Android : inutile de les mettre en cache)
const SKIP = (rel) => rel === 'sw.js' || rel.startsWith('dev/') || rel.startsWith('assets/screenshots/') || rel.endsWith('.map') || rel.split('/').some((p) => p.startsWith('.'));

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else out.push(relative(root, p).split(sep).join('/'));
  }
  return out;
}

export async function precacheBlock() {
  const files = (await walk(root)).filter((f) => !SKIP(f)).sort();
  const h = createHash('sha256');
  for (const f of files) {
    h.update(f);
    h.update(await readFile(join(root, f)));
  }
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const version = `${pkg.version}-${h.digest('hex').slice(0, 10)}`;
  const list = ['./', ...files];
  const block =
    `/* PRECACHE:BEGIN (bloc écrit par tools/build-precache.mjs — ne pas modifier à la main) */\n` +
    `const VERSION = '${version}';\n` +
    `const FILES = [\n${list.map((f) => `  '${f}',`).join('\n')}\n];\n` +
    `/* PRECACHE:END */`;
  return { block, version, files: list };
}

export async function currentBlock() {
  const sw = await readFile(join(root, 'sw.js'), 'utf8');
  const m = /\/\* PRECACHE:BEGIN[\s\S]*?PRECACHE:END \*\//.exec(sw);
  return { sw, block: m ? m[0] : null };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { block, version, files } = await precacheBlock();
  const cur = await currentBlock();
  if (!cur.block) throw new Error('bloc PRECACHE introuvable dans app/sw.js');
  if (process.argv.includes('--check')) {
    if (cur.block !== block) {
      console.error('app/sw.js n’est pas à jour : lancer `node tools/build-precache.mjs`.');
      process.exit(1);
    }
    console.log(`sw.js à jour (${version}, ${files.length} fichiers).`);
  } else {
    await writeFile(join(root, 'sw.js'), cur.sw.replace(cur.block, block));
    console.log(`sw.js : version ${version}, ${files.length} fichiers.`);
  }
}
