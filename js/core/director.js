// Le metteur en scène : déroule la veillée, battement après battement, et la rend reprenable.
//
// Sauvegarde par journal d'événements : au début de chaque battement on fige { battement, état, état du
// générateur aléatoire } ; chaque décision du joueur s'ajoute au journal et s'écrit aussitôt. À la reprise,
// le battement est rejoué en accéléré avec les décisions enregistrées (le hasard étant déterministe, les
// personnages rejouent exactement les mêmes cartes), puis l'interface est resynchronisée et le jeu continue.
// Rien n'est jamais perdu, rien ne peut être repris : il n'existe pas de « charger une autre sauvegarde ».
//
// Ce module ne touche ni au DOM ni au son : il parle à une interface abstraite (`ui`), que réalisent le jeu
// réel et le joueur automatique des tests.

import { Rng } from './rng.js';
import { BEATS, newState, candleView } from './night.js';

const LOOPS = ['murmur', 'baby', 'tick'];

export const SAVE_VERSION = 1;
export const SAVE_APP = 'la-derniere-levee';

export class Director {
  /**
   * @param {object} o
   * @param {object} o.ui     interface (voir ui/ et tests/helpers/headless.mjs)
   * @param {object} o.text   textes de la langue courante (locales/<code>/index.js)
   * @param {object} [o.store] { write(save) } — appelé à chaque battement et à chaque décision
   * @param {object} [o.save]  sauvegarde à reprendre
   * @param {number} [o.seed]  graine d'une nouvelle partie
   * @param {object} [o.notes] ce que le joueur a fait hors récit (ex. ouvrir la boîte)
   */
  constructor({ ui, text, store, save, seed, notes }) {
    this.ui = ui;
    this.text = text;
    this.store = store || { write() {} };
    this.rng = new Rng(1);
    this.crng = new Rng((Date.now() ^ 0x5bd1e995) >>> 0); // hasard sans conséquence (répliques d'ambiance)
    this.notes = notes || (save && save.notes) || {};
    this.table = null; // donne en cours (éphémère, reconstruite par la relecture)
    this.queue = [];
    this.replaying = false;
    if (save) {
      this.beat = save.beat;
      this.s = JSON.parse(save.s);
      this.rng.state = save.rng;
      this.queue = save.inputs.slice();
      this.snap = { beat: save.beat, s: save.s, rng: save.rng, inputs: save.inputs.slice(), notes: save.bn || { ...this.notes } };
      this.replaying = this.queue.length > 0;
      this.resumed = true;
    } else {
      const sd = seed >>> 0 || 1;
      this.s = newState(sd);
      this.rng.state = sd;
      this.beat = 'pro.road';
      this.snap = null;
      this.resumed = false;
    }
  }

  toSave() {
    return {
      app: SAVE_APP,
      v: SAVE_VERSION,
      beat: this.snap.beat,
      s: this.snap.s,
      rng: this.snap.rng,
      inputs: this.snap.inputs,
      notes: this.notes,
      bn: this.snap.notes,
      done: this.snap.beat === 'after',
      outcome: this.s.outcome ?? null,
    };
  }

  persist() {
    this.store.write(this.toSave());
  }

  note(key) {
    if (this.notes[key]) return;
    this.notes[key] = true;
    if (this.snap) this.persist();
  }

  /** Déroule la veillée jusqu'à son terme (ou jusqu'à ce que l'interface interrompe). */
  async run() {
    let first = this.resumed;
    while (this.beat && this.beat !== 'after') {
      const fn = BEATS[this.beat];
      if (!fn) throw new Error(`battement inconnu : ${this.beat}`);
      if (!first) {
        this.snap = { beat: this.beat, s: JSON.stringify(this.s), rng: this.rng.state, inputs: [], notes: { ...this.notes } };
        this.persist();
      }
      let next;
      if (first && this.replaying) {
        try {
          next = await fn(this);
        } catch (e) {
          if (!this.replaying || e?.interrupt) throw e;
          // La relecture a échoué (sauvegarde d'une autre version ?) : on reprend le battement à son début.
          this.s = JSON.parse(this.snap.s);
          this.rng.state = this.snap.rng;
          this.snap.inputs = [];
          this.queue = [];
          this.replaying = false;
          this.table = null;
          this.persist();
          await this.resync();
          next = await fn(this);
        }
      } else {
        if (first) await this.resync();
        next = await fn(this);
      }
      first = false;
      this.table = null;
      this.beat = next;
    }
    this.beat = 'after';
    this.snap = { beat: 'after', s: JSON.stringify(this.s), rng: this.rng.state, inputs: [], notes: { ...this.notes } };
    this.persist();
    return this.s;
  }

  // ───────────── outils offerts aux battements ─────────────

  /**
   * Ce que le joueur avait fait hors récit quand le battement a commencé. Le récit ne lit que cela :
   * un geste fait en cours de battement ne compte qu'au suivant, et la relecture reste fidèle.
   */
  get beatNotes() {
    return (this.snap && this.snap.notes) || this.notes;
  }

  get named() {
    return !!this.s.flags.named;
  }

  lines(key) {
    const l = this.text.passages[key];
    if (!l) throw new Error(`passage manquant : ${key}`);
    return l;
  }

  has(key) {
    return !!this.text.passages[key];
  }

  /** Suit les indications durables (noms connus, musique, cadrage) pour pouvoir les restaurer. */
  track(lines) {
    const sc = this.s.scene;
    for (const line of lines) {
      for (let i = 2; i < line.length; i++) {
        const cue = line[i];
        if (cue.startsWith('label:')) {
          const [, who, st] = cue.split(':');
          sc.labels[who] = st;
        } else if (cue.startsWith('music:')) sc.music = cue.slice(6);
        else if (cue.startsWith('cam:')) sc.cam = cue.slice(4);
        else if (cue.startsWith('sfx:')) {
          // Les sons continus (voix derrière la porte, enfant, battement) doivent reprendre après une interruption.
          const name = cue.slice(4);
          const base = name.endsWith('Stop') ? name.slice(0, -4) : name;
          if (LOOPS.includes(base)) {
            sc.loops = sc.loops || {};
            if (base === name) sc.loops[base] = true;
            else delete sc.loops[base];
          }
        }
      }
    }
  }

  ctx() {
    return { tu: this.named, labels: this.s.scene.labels, act: this.s.act };
  }

  async say(key) {
    const lines = this.lines(key);
    this.track(lines);
    this.s.heard = (this.s.heard || 0) + 1;
    if (this.replaying) return;
    await this.ui.passage(lines, { ...this.ctx(), key });
  }

  /** Variante en « tu » si le Veilleur est nommé et qu'elle existe. */
  async sayT(key) {
    await this.say(this.named && this.has(key + '.tu') ? key + '.tu' : key);
  }

  /** Une réplique de jeu dite comme un passage (bloquante). */
  async sayBark(key, i = 0) {
    const v = this.text.barks[key];
    if (!v) throw new Error(`réplique manquante : ${key}`);
    const lines = [v[Math.min(i, v.length - 1)]];
    this.track(lines);
    if (this.replaying) return;
    await this.ui.passage(lines, { ...this.ctx(), key: 'bark.' + key });
  }

  /** Réplique d'ambiance, non bloquante, sans effet sur la partie. */
  bark(key) {
    if (this.replaying) return;
    const v = (this.named && this.text.barks[key + '.tu']) || this.text.barks[key];
    if (!v || !this.ui.bark) return;
    this.ui.bark(v[this.crng.int(v.length)], this.ctx());
  }

  /** Indication immédiate hors passage (un son, une lumière). */
  fx(cue) {
    this.track([['@', '', cue]]);
    if (this.replaying || !this.ui.fx) return;
    this.ui.fx(cue);
  }

  /** Toute décision du joueur passe par ici : elle est journalisée, ou relue du journal. */
  async input(fn) {
    if (this.queue.length) {
      const v = this.queue.shift();
      if (!this.queue.length) {
        this.replaying = false;
        await this.resync();
      }
      return v;
    }
    const v = await fn();
    this.snap.inputs.push(v);
    this.persist();
    return v;
  }

  async choice(options, opts = {}) {
    const id = await this.input(() => this.ui.choice({ options, ...opts, ...this.ctx() }));
    if (!options.some((o) => o.id === id)) throw new Error(`choix inconnu : ${id}`);
    return id;
  }

  /** Choix dont certaines réponses ne peuvent pas être dites : on réessaie jusqu'à une réponse possible. */
  async truthfulChoice(options, opts, onStruck) {
    const struck = new Set();
    for (;;) {
      const view = options.map((o) => ({ id: o.id, text: o.text, struck: struck.has(o.id) }));
      const id = await this.choice(view, opts);
      const o = options.find((x) => x.id === id);
      if (!o.lie) return id;
      struck.add(id);
      this.s.flags.lies = (this.s.flags.lies || 0) + 1;
      await onStruck(id);
    }
  }

  view() {
    const s = this.s;
    return {
      scene: s.scene,
      tu: this.named,
      act: s.act,
      donne: s.donne,
      candles: candleView(s),
      table: this.table,
      finalist: s.finalist,
      flags: s.flags,
    };
  }

  async resync() {
    if (this.ui.sync) await this.ui.sync(this.view());
  }

  async tableEvent(ev) {
    if (this.replaying) return;
    await this.ui.table(ev, this.table);
  }

  async candles(change) {
    if (this.replaying) return;
    if (this.ui.candles) await this.ui.candles(candleView(this.s), change);
  }
}
