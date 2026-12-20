// Prépare le commit de publication pour GitHub Pages : le contenu de app/ (sans les pages d'essai app/dev/),
// plus un fichier .nojekyll, à la racine d'une branche à part (gh-pages).
// Ce script ne pousse rien : publier reste un geste volontaire, soumis à l'accord du commanditaire.
//
//   node tools/pages-commit.mjs ["message du commit"]
//
// Il affiche l'identifiant du commit et la commande de poussée.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'ldl-pages-'));
const env = { ...process.env, GIT_INDEX_FILE: join(dir, 'index') };
const git = (args, opts = {}) => execFileSync('git', args, { cwd: root, encoding: 'utf8', ...opts }).trim();

try {
  const dirty = git(['status', '--porcelain', '--', 'app']);
  if (dirty) throw new Error('app/ contient des modifications non enregistrées : enregistrez-les d’abord.\n' + dirty);
  const head = git(['rev-parse', '--short', 'HEAD']);
  git(['read-tree', 'HEAD:app'], { env });
  git(['rm', '--cached', '-r', '-q', '--ignore-unmatch', 'dev'], { env });
  const empty = git(['hash-object', '-w', '--stdin'], { input: '' });
  git(['update-index', '--add', '--cacheinfo', `100644,${empty},.nojekyll`], { env });
  const tree = git(['write-tree'], { env });
  // la publication précédente, si elle existe, devient le parent : l'historique des mises en ligne reste lisible
  let parent = '';
  try {
    parent = git(['rev-parse', '--verify', '-q', 'refs/remotes/origin/gh-pages']);
  } catch {
    /* première publication */
  }
  if (parent && git(['rev-parse', `${parent}^{tree}`]) === tree) {
    console.log(`Rien à publier : la branche gh-pages contient déjà app/ au commit ${head}.`);
  } else {
    const message = process.argv[2] || `Publication : app/ au commit ${head}`;
    const commit = git(['commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', message]);
    console.log(commit);
    console.log(`Pour publier : git push origin ${commit}:refs/heads/gh-pages`);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
