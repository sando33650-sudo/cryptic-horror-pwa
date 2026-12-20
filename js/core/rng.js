// Générateur pseudo-aléatoire déterministe (mulberry32) à état sérialisable.
// Toute la logique de jeu passe par lui : une sauvegarde rejouée redonne exactement la même partie.

export class Rng {
  constructor(seed = 1) {
    this.s = seed >>> 0;
  }
  /** Nombre dans [0, 1). */
  next() {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  /** Entier dans [0, n). */
  int(n) {
    return Math.floor(this.next() * n);
  }
  pick(arr) {
    return arr[this.int(arr.length)];
  }
  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = this.int(i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }
  get state() {
    return this.s;
  }
  set state(v) {
    this.s = v >>> 0;
  }
  /** Générateur dérivé, indépendant du flux principal (pour les effets sans conséquence). */
  fork() {
    return new Rng((this.s ^ 0x9e3779b9) >>> 0);
  }
}

/** Graine initiale non déterministe (heure + hasard du système), utilisée une seule fois par partie. */
export function freshSeed() {
  let x = Date.now() >>> 0;
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    x ^= a[0];
  } else {
    x ^= Math.floor(Math.random() * 0xffffffff);
  }
  return x >>> 0;
}
