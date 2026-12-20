// Sauvegarde locale. Tout reste sur l'appareil : localStorage (écriture synchrone, à chaque décision),
// doublé d'une copie IndexedDB (plus résistante aux purges). Aucune donnée ne quitte l'appareil.

const P = 'ldl.';
const K_SAVE = P + 'save.v1';
const K_SET = P + 'settings.v1';
const K_GONE = P + 'cleared.v1'; // horodatage du dernier effacement volontaire
const DB = 'la-derniere-levee';
const IDB_WAIT = 1500; // au-delà, on se passe de la copie

export const DEFAULT_SETTINGS = {
  v: 1,
  sound: true,
  vol: { master: 0.9, music: 0.8, ambience: 0.8, sfx: 0.85 },
  captions: false,
  silentSwitch: false,
  textSize: 0,
  textSpeed: 0,
  pace: 0,
  reduceFx: false,
  haptics: true,
  contrast: false,
  confirmCard: false,
  warned: false,
};

let lsOk = null;
function ls() {
  if (lsOk === null) {
    try {
      localStorage.setItem(P + 't', '1');
      localStorage.removeItem(P + 't');
      lsOk = true;
    } catch {
      lsOk = false;
    }
  }
  return lsOk ? localStorage : null;
}
const memory = {};
function get(k) {
  const s = ls();
  try {
    return s ? s.getItem(k) : memory[k] ?? null;
  } catch {
    return memory[k] ?? null;
  }
}
function set(k, v) {
  memory[k] = v;
  const s = ls();
  if (!s) return false;
  try {
    s.setItem(k, v);
    return true;
  } catch {
    return false;
  }
}

// ── copie IndexedDB (au mieux : toute erreur est ignorée, toute attente est bornée) ──
function idb() {
  return new Promise((res, rej) => {
    if (typeof indexedDB === 'undefined') return rej(new Error('pas d’IndexedDB'));
    let r;
    try {
      r = indexedDB.open(DB, 1);
    } catch (e) {
      return rej(e);
    }
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
    r.onblocked = () => rej(new Error('IndexedDB occupée'));
  });
}
const within = (promise, ms, fallback) =>
  Promise.race([promise, new Promise((res) => setTimeout(() => res(fallback), ms))]);

async function idbPut(k, v) {
  try {
    const db = await idb();
    await new Promise((res) => {
      const tx = db.transaction('kv', 'readwrite');
      if (v == null) tx.objectStore('kv').delete(k);
      else tx.objectStore('kv').put(v, k);
      tx.oncomplete = tx.onerror = tx.onabort = () => {
        db.close();
        res();
      };
    });
  } catch {
    /* la copie est facultative */
  }
}
let idbTimer = null;
let pending = null;
function flushMirror() {
  clearTimeout(idbTimer);
  idbTimer = null;
  if (!pending) return Promise.resolve();
  const { k, v } = pending;
  pending = null;
  return idbPut(k, v);
}
/** Écrit la copie un peu plus tard (les écritures rapprochées sont regroupées), ou tout de suite. */
function mirror(k, v, now = false) {
  pending = { k, v };
  clearTimeout(idbTimer);
  if (now) return flushMirror();
  idbTimer = setTimeout(flushMirror, 400);
  return Promise.resolve();
}
function mirrorGet(k) {
  const read = (async () => {
    try {
      const db = await idb();
      return await new Promise((res) => {
        const rq = db.transaction('kv').objectStore('kv').get(k);
        rq.onsuccess = () => {
          db.close();
          res(rq.result ?? null);
        };
        rq.onerror = () => {
          db.close();
          res(null);
        };
      });
    } catch {
      return null;
    }
  })();
  // Un navigateur dont IndexedDB ne répond jamais ne doit pas bloquer l'écran-titre.
  return within(read, IDB_WAIT, null);
}

let lastRev = 0;
const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);

/** Une sauvegarde lisible ET rejouable : forme vérifiée en profondeur avant tout usage. */
export function validSave(o) {
  if (!isObj(o) || o.app !== 'la-derniere-levee' || o.v !== 1) return false;
  if (typeof o.beat !== 'string' || typeof o.s !== 'string' || !Array.isArray(o.inputs)) return false;
  if (!Number.isFinite(o.rng)) return false;
  if (o.notes != null && !isObj(o.notes)) return false;
  if (o.bn != null && !isObj(o.bn)) return false;
  if (o.rev != null && !Number.isFinite(o.rev)) return false;
  let s;
  try {
    s = JSON.parse(o.s);
  } catch {
    return false;
  }
  return (
    isObj(s) &&
    s.v === 1 &&
    isObj(s.flags) &&
    isObj(s.candles) &&
    isObj(s.scene) &&
    isObj(s.gTold) &&
    Array.isArray(s.log) &&
    Array.isArray(s.asked) &&
    Array.isArray(s.ders) &&
    Array.isArray(s.seen)
  );
}

function parseSave(raw) {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw);
    return validSave(o) ? o : null;
  } catch {
    return null;
  }
}

export const storage = {
  available: () => !!ls(),

  loadSettings() {
    try {
      const o = JSON.parse(get(K_SET) || 'null');
      if (o && o.v === 1) return { ...DEFAULT_SETTINGS, ...o, vol: { ...DEFAULT_SETTINGS.vol, ...(o.vol || {}) } };
    } catch {
      /* réglages illisibles : valeurs par défaut */
    }
    const d = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) d.reduceFx = true;
    return d;
  },
  saveSettings(s) {
    set(K_SET, JSON.stringify(s));
  },

  /**
   * Lit la partie. Deux copies existent (localStorage et IndexedDB) : on garde la plus récente des deux,
   * sauf si elle est antérieure au dernier effacement demandé par le joueur.
   */
  async loadSave() {
    const local = parseSave(get(K_SAVE));
    const gone = Number(get(K_GONE)) || 0;
    let copy = parseSave(await mirrorGet(K_SAVE));
    if (copy && gone && (copy.rev || 0) <= gone) {
      copy = null;
      mirror(K_SAVE, null, true); // une copie d'avant l'effacement ne doit pas revenir
    }
    const best = copy && (!local || (copy.rev || 0) > (local.rev || 0)) ? copy : local;
    if (best === copy && copy) set(K_SAVE, JSON.stringify(copy));
    if (best) lastRev = Math.max(lastRev, best.rev || 0);
    return best;
  },
  /** Écrit la partie (horodatée). Renvoie faux si l'écriture durable a échoué. */
  writeSave(o) {
    lastRev = Math.max(Date.now(), lastRev + 1); // toujours croissant, même si l'horloge recule
    o.rev = lastRev;
    const raw = JSON.stringify(o);
    const ok = set(K_SAVE, raw);
    mirror(K_SAVE, raw);
    return ok;
  },
  clearSave() {
    delete memory[K_SAVE];
    set(K_GONE, String(Date.now()));
    try {
      ls()?.removeItem(K_SAVE);
    } catch {
      /* rien */
    }
    return mirror(K_SAVE, null, true);
  },
  /** Écrit sans attendre la copie en cours (à appeler quand la page passe à l'arrière-plan). */
  flush() {
    return flushMirror();
  },

  /** Demande au navigateur de ne pas purger ce stockage (sans garantie ; aucune invite sur iOS). */
  async persist() {
    try {
      if (navigator.storage?.persisted && (await navigator.storage.persisted())) return true;
      if (navigator.storage?.persist) return await navigator.storage.persist();
    } catch {
      /* rien */
    }
    return false;
  },
};

// ── export / import : un code texte, vérifié par somme de contrôle ──
function crc32(str) {
  let c;
  let crc = -1;
  for (let i = 0; i < str.length; i++) {
    c = (crc ^ str.charCodeAt(i)) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return ((crc ^ -1) >>> 0).toString(16).padStart(8, '0');
}
const b64 = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));

export function exportCode(save) {
  const body = b64(JSON.stringify(save));
  return `LDL1.${crc32(body)}.${body}`;
}
export function importCode(code) {
  const m = /^\s*LDL1\.([0-9a-f]{8})\.([A-Za-z0-9_-]+)\s*$/.exec(String(code).replace(/\s+/g, ''));
  if (!m || crc32(m[2]) !== m[1]) return null;
  try {
    const o = JSON.parse(unb64(m[2]));
    return validSave(o) ? o : null;
  } catch {
    return null;
  }
}
