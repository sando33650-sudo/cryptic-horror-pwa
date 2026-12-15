// Internationalisation : le jeu ne contient aucun texte hors des dossiers locales/<code>/.
// Pour ajouter une langue : copier locales/fr, traduire, l'enregistrer ci-dessous.
import fr from './locales/fr/index.js';

const LOCALES = { fr };
let current = fr;

export function setLocale(code) {
  current = LOCALES[code] || fr;
  document.documentElement.lang = current.code;
  return current;
}
export const locale = () => current;

/** Texte d'interface, avec remplacement des {variables}. */
export function t(key, vars) {
  let s = current.ui[key];
  if (s == null) return key;
  if (vars && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));
  return s;
}

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ESC[c]);

/** Typographie française : espaces insécables devant ; : ! ? et dans les guillemets. */
export function typo(s) {
  return String(s)
    .replace(/ ([;:!?»])/g, ' $1')
    .replace(/« /g, '« ')
    .replace(/ —/g, ' —');
}

/** Texte prêt pour innerHTML : échappé, typographié, exposants rendus. */
export function html(s) {
  return esc(typo(s)).replace(/ᵉʳ/g, '<sup>er</sup>');
}

/** Remplit les éléments marqués data-t="clé". */
export function applyStatic(root = document) {
  for (const el of root.querySelectorAll('[data-t]')) el.textContent = typo(t(el.dataset.t));
}
