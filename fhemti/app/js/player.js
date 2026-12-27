// Plays one lesson: keeps drawing, voice and captions together.
import { Board } from './board.js';
import { L, iso } from './format.js';
import { S } from './store.js';
import { speak, hush, voiceInfo } from './platform.js';
import { h, put } from './ui.js';
import { t } from './i18n.js';
import katex from '../vendor/katex/katex.mjs';

const words = s => s.split(/\s+/).filter(Boolean);
export class Player {
  constructor(frame, caps, { lang, onChange, onEnd, silent = false, loop = false }) {
    Object.assign(this, { frame, caps, lang, onChange, onEnd, silent, loop, i: 0, alt: false, playing: false, clock: 0, dur: 1, voiceDone: true, gap: 0, last: 0 });
    this.box = h('div.board'); put(frame, this.box);
    this.board = new Board(this.box, { lang, katex });
    this.raf = requestAnimationFrame(t => this.tick(t));
  }
  destroy() { cancelAnimationFrame(this.raf); this.dead = true; hush(); }
  get step() { return this.lesson?.steps[this.i]; }
  open(lesson, i = 0, play = true) { this.lesson = lesson; this.go(i, play); }
  /** Jump to step i: earlier strokes appear at once, this step is drawn live. */
  go(i, play = true, animate = true) {
    if (!this.lesson.steps[i]) return;
    const fwd = i === this.i + 1; this.i = i; this.waiting = false; this.alt = false;
    let from = i; while (from > 0 && !this.lesson.steps[from].wipe) from--;
    this.board.lang = this.lang; this.board.reset();
    for (let k = from; k < i; k++) this.board.stamp(this.lesson.steps[k].ops);
    if (fwd && this.step.wipe && !this.silent) { const s = h('div.sponge'); this.box.append(s); s.onanimationend = () => s.remove(); }
    if (animate) this.board.play(this.step.ops); else this.board.stamp(this.step.ops);
    this.playing = play; this.say(this.step.say); this.onChange?.();
  }
  say(node, from = 0) {
    const txt = L(node, this.lang); this.node = node; this.words = words(txt); this.w = from; this.gap = 0;
    this.dur = Math.max(2.2, this.words.length / ((this.lang === 'ar' ? 2.1 : 2.5) * S.rate) + 0.6); this.clock = this.dur * (from / Math.max(1, this.words.length));
    this.drawCaps(txt);
    const natural = Board.duration(this.step.ops, this.lang); this.board.speed = Math.min(2.2, Math.max(0.7, natural / (this.dur * 0.88)));
    this.voiceDone = true; if (this.playing) this.voice();
  }
  voice() {
    if (this.silent || !S.voice || !voiceInfo().any) { hush(); return; }
    let node = this.node, txt = L(node, this.lang), lang = this.lang;
    if (lang === 'da' && node.ar && voiceInfo().ar) { txt = node.ar; lang = 'ar'; } // a real Arabic voice beats a French one reading Darija
    const all = words(txt), f = this.w / Math.max(1, this.words.length), rest = all.slice(Math.floor(f * all.length)).join(' ');
    this.voiceDone = false; const id = (this.vid = (this.vid || 0) + 1);
    speak(rest, lang, { rate: S.rate, onProgress: p => { if (id === this.vid) { this.synced = true; this.w = Math.floor((f + (1 - f) * p) * this.words.length); } } }).then(ok => { if (id !== this.vid) return; this.voiceDone = true; if (ok) { this.clock = this.dur; } });
  }
  drawCaps(txt) {
    if (!this.caps) return; const s2 = S.sub && S.sub !== this.lang ? S.sub : null, second = s2 && this.node[s2];
    this.spans = (this.lang === 'ar' ? words(iso(txt)) : this.words).map(w => { const n = document.createElement('w'); n.textContent = w + ' '; return n; });
    put(this.caps, ...[this.alt && h('div.tag', t('l.other')), h('div.c1', this.spans), second && h('div.c2', { dir: s2 === 'ar' ? 'rtl' : 'ltr', lang: s2 }, second)].filter(Boolean));
  }
  confused() { if (!this.step.alt || this.alt) return false; this.alt = true; this.playing = true; this.board.finish(); this.say(this.step.alt); this.onChange?.(); return true; }
  toggle(v = !this.playing) { this.playing = v; if (v) { if (this.clock >= this.dur) this.go(this.i); else this.voice(); } else { this.vid++; this.voiceDone = true; hush(); } this.onChange?.(); }
  setLang(l) { if (l === this.lang) return; this.lang = l; const p = this.playing; hush(); this.board.lang = l; if (this.lesson) this.go(this.i, p, false); }
  tick(now) {
    if (this.dead) return; const dt = Math.min(0.1, (now - (this.last || now)) / 1000); this.last = now;
    if (this.playing && this.step) {
      this.board.update(dt); this.clock += dt;
      if (this.voiceDone || !this.synced) this.w = Math.min(this.words.length, Math.floor((this.clock / this.dur) * (this.words.length + 1)));
      this.spans?.forEach((s, i) => s.classList.toggle('on', i <= this.w));
      if (this.clock >= this.dur && this.voiceDone && !this.board.busy) { this.gap += dt; if (this.gap > 1.1 || this.waiting) this.advance(); }
    } else if (this.lesson && !this.board.busy) this.board.update(0);
    this.raf = requestAnimationFrame(t => this.tick(t));
  }
  get count() { return this.lesson.streaming ? this.lesson.ready || 0 : this.lesson.steps.length; }
  advance() {
    if (!this.waiting) this.onStepDone?.(this.i);
    this.synced = false; this.waiting = false;
    if (this.i + 1 < this.count) this.go(this.i + 1);
    else if (this.loop) this.go(0);
    else if (this.lesson.streaming) this.waiting = true; // the next step is still being written: try again next frame
    else { this.playing = false; this.onChange?.(); this.onEnd?.(); }
  }
}
