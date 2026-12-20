// Particularités des appareils : le geste « Retour » d'Android, les vibrations.
// Rien ici ne touche à autre chose qu'à la page du jeu : ni fichiers, ni permissions, ni réglages de l'appareil.

const nav = typeof navigator !== 'undefined' ? navigator : {};

export const device = {
  android: /Android/i.test(nav.userAgent || ''),
  samsung: /SamsungBrowser/i.test(nav.userAgent || ''),
  canVibrate: typeof nav.vibrate === 'function',
};

/**
 * Une vibration brève, pour quelques gestes seulement (frapper à la porte, une flamme qui manque de s'éteindre).
 * Jamais si le joueur l'a coupée ou a demandé moins d'effets, jamais quand la page est cachée.
 */
export function buzz(settings, pattern) {
  if (!device.canVibrate || !settings || settings.haptics === false || settings.reduceFx || document.hidden) return;
  try {
    nav.vibrate(pattern);
  } catch {
    /* refusé par le navigateur : sans importance */
  }
}

/**
 * Le geste ou le bouton « Retour » ne doit pas faire quitter la veillée par mégarde.
 * On garde une entrée d'historique « tampon » : Retour la consomme, et le jeu décide (ouvrir la pause, refermer
 * un écran). `onBack` rend `false` pour laisser partir (écran-titre). Un second Retour immédiat quitte toujours :
 * le joueur n'est jamais retenu.
 */
export function trapBack(onBack) {
  if (typeof history === 'undefined' || typeof history.pushState !== 'function') return;
  let armed = false;
  const arm = () => {
    if (armed) return;
    try {
      history.pushState({ ldl: 'retour' }, '');
      armed = true;
    } catch {
      /* historique indisponible : Retour garde son comportement habituel */
    }
  };
  // Les navigateurs ignorent les entrées créées sans geste de l'utilisateur : on arme au premier toucher,
  // puis de nouveau après chaque Retour.
  window.addEventListener('pointerdown', arm, { passive: true });
  window.addEventListener('keydown', arm);
  window.addEventListener('popstate', () => {
    if (!armed) return;
    armed = false;
    if (!onBack()) history.back();
  });
}
