// Disposition de la salle : cadrages, places, chandelles, directions de regard.

/** Cadrages : centre visé, largeur et hauteur de monde à montrer au minimum, ancrage vertical à l'écran. */
export const CAMS = {
  wide: { x: 800, y: 430, w: 840, h: 640, ay: 0.36 },
  room: { x: 800, y: 430, w: 840, h: 640, ay: 0.36 },
  table: { x: 800, y: 560, w: 800, h: 520, ay: 0.27 },
  m: { x: 800, y: 420, w: 430, h: 430, ay: 0.34 },
  f: { x: 500, y: 440, w: 430, h: 430, ay: 0.34 },
  n: { x: 1100, y: 440, w: 430, h: 430, ay: 0.34 },
  mort: { x: 1380, y: 470, w: 520, h: 420, ay: 0.36 },
  hearth: { x: 215, y: 430, w: 480, h: 460, ay: 0.38 },
  clock: { x: 470, y: 330, w: 330, h: 480, ay: 0.38 },
  litclos: { x: 765, y: 330, w: 460, h: 460, ay: 0.36 },
  mirror: { x: 1040, y: 270, w: 300, h: 330, ay: 0.36 },
  window: { x: 1315, y: 285, w: 330, h: 330, ay: 0.36 },
  cradle: { x: 360, y: 590, w: 340, h: 320, ay: 0.4 },
  dog: { x: 330, y: 730, w: 360, h: 300, ay: 0.4 },
  all: { x: 810, y: 440, w: 1560, h: 700, ay: 0.36 },
  door: { x: 3000, y: 430, w: 520, h: 640, ay: 0.38 },
  far: { x: 5000, y: 430, w: 760, h: 640, ay: 0.3 },
  black: { x: 800, y: 430, w: 840, h: 640, ay: 0.36, black: true },
  memory: { x: 800, y: 430, w: 760, h: 600, ay: 0.34, memory: true },
};

export const SEAT_POS = {
  1: { x: 500, y: 440, who: 'f' },
  2: { x: 800, y: 415, who: 'm' },
  3: { x: 1100, y: 440, who: 'n' },
};
export const CANDLE_POS = { 0: [800, 965], 1: [585, 712], 2: [800, 694], 3: [1015, 712], 4: [1166, 706] };
export const LOOK = { player: [0, 0.5], table: [0, 1], mort: [1, 0.2], door: [0, 0.3], cradle: [-1, 0.6], m: [0, 0], n: [1, 0], f: [-1, 0] };
