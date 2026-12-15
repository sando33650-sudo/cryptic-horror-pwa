// Le service worker doit lister exactement les fichiers du jeu (sinon le hors-connexion serait incomplet).
import test from 'node:test';
import assert from 'node:assert/strict';
import { precacheBlock, currentBlock } from '../../tools/build-precache.mjs';

test('la liste de mise en cache de sw.js est à jour', async () => {
  const want = await precacheBlock();
  const cur = await currentBlock();
  assert.equal(cur.block, want.block, 'relancer `node tools/build-precache.mjs` après toute modification de app/');
  assert.ok(want.files.includes('index.html') && want.files.includes('js/main.js') && want.files.includes('manifest.webmanifest'));
  assert.ok(!want.files.some((f) => f.startsWith('dev/')), 'les pages d’essai ne sont pas distribuées');
});
