// Sauvegarde locale. Tout reste sur l'appareil : localStorage (écriture synchrone, à chaque décision),
// doublé d'une copie IndexedDB (plus résistante aux purges). Aucune donnée ne quitte l'appareil.

const P = 'ldl.';
const K_SAVE = P + 'save.v1';
const K_SET = P + 'settings.v1';
const DB = 'la-derniere-levee';

export const DEFAULT_SETTINGS = {
  v: 1,
  sound: true,
  vol: { master: 0.8, music: 0.7, ambience: 0.75, sfx: 0.8 },
  captions: false,
  silentSwitch: false,
  textSize: 0,
  textSpeed: 0,
  pace: 0,
  reduceFx: false,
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

// ── copie IndexedDB (au mieux : toute erreur est ignorée) ──
function idb() {
  return new Promise((res, rej) => {
    if (typeof indexedDB === 'undefined') return rej(new Error('pas d’IndexedDB'));
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
let idbTimer = null;
function mirror(k, v) {
  clearTimeout(idbTimer);
  idbTimer = setTimeout(async () => {
    try {
      const db = await idb();
      const tx = db.transaction('kv', 'readwrite');
      if (v == null) tx.objectStore('kv').delete(k);
      else tx.objectStore('kv').put(v, k);
      tx.oncomplete = () => db.close();
    } catch {
      /* la copie est facultative */
    }
  }, 400);
}
async function mirrorGet(k) {
  try {
    const db = await idb();
    return await new Promise((res) => {
      const rq = db.transaction('kv').objectStore('kv').get(k);
      rq.onsuccess = () => {
        db.close();
        res(rq.result ?? null);
      };
      rq.onerror = () => res(null);
    });
  } catch {
    return null;
  }
}

export function validSave(o) {
  return !!o && o.app === 'la-derniere-levee' && o.v === 1 && typeof o.beat === 'string' && typeof o.s === 'string' && Array.isArray(o.inputs);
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
    const d = structuredClone(DEFAULT_SETTINGS);
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) d.reduceFx = true;
    return d;
  },
  saveSettings(s) {
    set(K_SET, JSON.stringify(s));
  },

  /** Lit la partie ; si localStorage a été purgé, tente la copie IndexedDB. */
  async loadSave() {
    let raw = get(K_SAVE);
    if (!raw) {
      raw = await mirrorGet(K_SAVE);
      if (raw) set(K_SAVE, raw);
    }
    if (!raw) return null;
    try {
      const o = JSON.parse(raw);
      return validSave(o) ? o : null;
    } catch {
      return null;
    }
  },
  writeSave(o) {
    const raw = JSON.stringify(o);
    const ok = set(K_SAVE, raw);
    mirror(K_SAVE, raw);
    return ok;
  },
  clearSave() {
    delete memory[K_SAVE];
    try {
      ls()?.removeItem(K_SAVE);
    } catch {
      /* rien */
    }
    mirror(K_SAVE, null);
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
