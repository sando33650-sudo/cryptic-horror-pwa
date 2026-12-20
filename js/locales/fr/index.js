// Langue française : assemble tous les textes. Pour ajouter une langue, créer
// app/js/locales/<code>/ avec les mêmes fichiers et les mêmes clés, puis l'enregistrer dans i18n.js.
import { story } from './story.js';
import { questions, dits, veilleurOptions } from './dits.js';
import { hotspots, world, barks, breton, swapOptions } from './world.js';
import { endings, epitaphs, codas } from './endings.js';
import { ui } from './ui.js';

export default {
  code: 'fr',
  name: 'Français',
  passages: { ...story, ...dits, ...world, ...endings },
  questions,
  veilleurOptions,
  hotspots,
  swapOptions,
  barks,
  breton,
  epitaphs,
  codas,
  ui,
};
