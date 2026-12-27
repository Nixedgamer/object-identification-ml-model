// The Fhemti course format: plain lines, easy for people and for the AI teacher to write.
// Built-in lessons give four variants separated by " ~ " (French ~ English ~ Darija ~ الدارجة).
export const LANGS = ['fr', 'en', 'da', 'ar'];

/** Text in one or several languages -> {fr,en,da,ar} or {_:text}. */
export function l10n(raw, multi) {
  const s = raw.trim();
  if (!multi) return { _: s };
  const p = s.split(/\s+~\s+/);
  if (p.length < 4) return { _: s };
  return { fr: p[0], en: p[1], da: p[2], ar: p[3] };
}
export const L = (o, lang) => (o == null ? '' : typeof o === 'string' ? o : o[lang] ?? o._ ?? o.fr ?? '');

const AR = /[\u0600-\u06ff]/, RUN = /[(√−+±]*[A-Za-zÀ-ÿ\u0370-\u03ff0-9][^\u0600-\u06ff\n]*/g, count = (s, c) => s.split(c).length - 1;
/** Keeps formulas and Latin words in reading order inside Arabic text ("U = R × I" must not turn into "I × R = U"). */
export const iso = (s, rtl = false) => {
  if (!AR.test(s)) return rtl && /[A-Za-z0-9]/.test(s) ? `\u2066${s}\u2069` : s;
  return s.replace(RUN, r => {
    let a = '', z = '';
    for (;;) {
      const m = r.match(/(?:[\s.,:;!…]|(?<!=\s?)\?)+$/); if (m) { z = m[0] + z; r = r.slice(0, -m[0].length); continue; }
      const d = count(r, '(') - count(r, ')'); if (d > 0 && r[0] === '(') { a += '('; r = r.slice(1); continue; }
      if (d > 0 && r.endsWith('(')) { z = '(' + z; r = r.slice(0, -1); continue; }
      if (d < 0 && r.endsWith(')')) { z = ')' + z; r = r.slice(0, -1); continue; }
      return `${a}\u2066${r}\u2069${z}`;
    }
  });
};
export const bare = s => s.replace(/[\u2066\u2069]/g, '');

const INKS = { blue: 1, red: 1, green: 1, black: 1, yellow: 1 };
const num = v => { const n = parseFloat(v); if (!Number.isFinite(n)) throw new Error('number'); return n; };
const ink = v => (INKS[v] ? v : 'black');

/** One drawing line -> op object. Throws on nonsense; callers skip bad lines. */
export function parseOp(line, multi) {
  const parts = line.trim().split(/\s+/);
  const kind = parts.shift().toLowerCase();
  let id = null;
  const takesTarget = ['move', 'pulse', 'underline', 'ring', 'erase', 'flow'].includes(kind);
  if (parts[0]?.startsWith('#') && !takesTarget) id = parts.shift().slice(1);
  const rest = n => { // everything after n tokens, spacing kept
    let s = line.trim(); const skip = n + 1 + (id ? 1 : 0);
    for (let k = 0; k < skip; k++) s = s.replace(/^\S+\s*/, '');
    return s;
  };
  const p = parts, op = { op: kind, id };
  const tgt = () => { if (!p[0]?.startsWith('#')) throw new Error('target'); return p[0].slice(1); };
  switch (kind) {
    case 'text': return { ...op, x: num(p[0]), y: num(p[1]), size: num(p[2]), ink: ink(p[3]), label: l10n(rest(4), multi) };
    case 'formula': return { ...op, x: num(p[0]), y: num(p[1]), size: num(p[2]), ink: ink(p[3]), tex: rest(4) };
    case 'line': case 'arrow': return { ...op, a: p.slice(0, 4).map(num), ink: ink(p[4]), dashed: p[5] === 'dashed' };
    case 'curve': case 'carrow': return { ...op, a: p.slice(0, 6).map(num), ink: ink(p[6]), dashed: p[7] === 'dashed' };
    case 'rect': return { ...op, a: p.slice(0, 4).map(num), ink: ink(p[4]), fill: p[5] === 'fill' };
    case 'circle': { const [x, y, r] = p.slice(0, 3).map(num); return { ...op, op: 'ellipse', a: [x, y, r, r], ink: ink(p[3]), fill: p[4] === 'fill' }; }
    case 'ellipse': return { ...op, a: p.slice(0, 4).map(num), ink: ink(p[4]), fill: p[5] === 'fill' };
    case 'poly': {
      const pts = p.filter(t => /^-?[\d.]+,-?[\d.]+$/.test(t)).map(t => t.split(',').map(num));
      if (pts.length < 2) throw new Error('points');
      const words = p.filter(t => !t.includes(','));
      return { ...op, pts, ink: ink(words[0]), fill: words[1] === 'fill', open: words[1] === 'open' };
    }
    case 'doodle': return { ...op, name: p[0], x: num(p[1]), y: num(p[2]), size: num(p[3]), ink: ink(p[4]) };
    case 'axes': return { ...op, a: p.slice(0, 8).map(num), xl: p[8] || 'x', yl: p[9] || 'y' };
    case 'plot': return { ...op, ink: ink(p[0]), expr: rest(1) };
    case 'point': return { ...op, x: num(p[0]), y: num(p[1]), ink: ink(p[2]), label: l10n(rest(3), multi) };
    case 'tangent': return { ...op, ink: ink(p[0]), from: num(p[1]), to: num(p[2]), expr: rest(3) };
    case 'flow': return { ...op, target: tgt(), ink: ink(p[1]), n: Math.min(24, num(p[2] || 6)), speed: num(p[3] || 1) };
    case 'move': return { ...op, target: tgt(), dx: num(p[1]), dy: num(p[2]) };
    case 'pulse': case 'erase': return { ...op, target: tgt() };
    case 'underline': case 'ring': return { ...op, target: tgt(), ink: ink(p[1] || 'red') };
    case 'wait': return { ...op, s: Math.min(5, num(p[0] || 1)) };
    default: throw new Error('unknown ' + kind);
  }
}

/**
 * Incremental parser. feed() complete lines as they stream in; lesson fills up live.
 * onStep(i) fires once step i can no longer change (the next section started).
 */
export class CourseParser {
  constructor({ multi = false, onStep } = {}) {
    this.multi = multi; this.onStep = onStep; this.buf = ''; this.section = null; this.closed = 0; this.skipped = [];
    this.lesson = { id: null, subject: 'autre', title: { _: '' }, hook: { _: '' }, video: null, steps: [], keys: [], quiz: [], cards: [], play: null };
  }
  feed(chunk) {
    this.buf += chunk;
    let i;
    while ((i = this.buf.indexOf('\n')) >= 0) { this.line(this.buf.slice(0, i)); this.buf = this.buf.slice(i + 1); }
    return this;
  }
  end() { if (this.buf) this.line(this.buf); this.buf = ''; this.close(this.lesson.steps.length); return this.lesson; }
  close(n) { while (this.closed < n) { const i = this.closed++; if (this.onStep) this.onStep(i); } }
  line(raw) {
    const s = raw.trim(); if (!s || s.startsWith('```')) return;
    const L0 = this.lesson, t = v => l10n(v, this.multi), cur = L0.steps.at(-1);
    if (/^STEP\b/.test(s)) { this.close(L0.steps.length); L0.steps.push({ say: { _: '' }, alt: null, wipe: /WIPE/.test(s), ops: [] }); this.section = 'step'; return; }
    const m = s.match(/^([A-Z]+)\s*:\s*(.*)$/);
    if (m) {
      const [, k, v] = m;
      if (['QUIZ', 'KEY', 'CARD', 'PLAY'].includes(k)) this.close(L0.steps.length);
      switch (k) {
        case 'ID': L0.id = v; return;
        case 'SUBJECT': L0.subject = v.toLowerCase(); return;
        case 'TITLE': L0.title = t(v); return;
        case 'HOOK': L0.hook = t(v); return;
        case 'VIDEO': L0.video = t(v); return;
        case 'SAY': if (cur) cur.say = t(v); return;
        case 'ALT': if (cur) cur.alt = t(v); return;
        case 'KEY': L0.keys.push(t(v)); return;
        case 'PLAY': L0.play = v; return;
        case 'QUIZ': L0.quiz.push({ q: t(v), opts: [], why: null }); this.section = 'quiz'; return;
        case 'WHY': if (L0.quiz.length) L0.quiz.at(-1).why = t(v); return;
        case 'CARD': { const [f, b] = v.split(/\s*\|\|\s*/); if (f && b) L0.cards.push({ f: t(f), b: t(b) }); return; }
      }
    }
    if (this.section === 'quiz' && /^[+-]\s/.test(s)) { L0.quiz.at(-1).opts.push({ ok: s[0] === '+', t: t(s.slice(2)) }); return; }
    if (this.section === 'step' && cur) { try { cur.ops.push(parseOp(s, this.multi)); } catch (e) { this.skipped.push(s + '  (' + e.message + ')'); } }
  }
}

export function parseCourse(src, opts) { const p = new CourseParser(opts); p.feed(src); const l = p.end(); l.skipped = p.skipped; return l; }

/** Every translatable string object of a lesson, in a stable order. */
export function textNodes(lesson) {
  const out = [lesson.title, lesson.hook];
  for (const s of lesson.steps) { out.push(s.say); if (s.alt) out.push(s.alt); for (const o of s.ops) if (o.label && L(o.label)) out.push(o.label); }
  for (const k of lesson.keys) out.push(k);
  for (const q of lesson.quiz) { out.push(q.q); for (const o of q.opts) out.push(o.t); if (q.why) out.push(q.why); }
  for (const c of lesson.cards) out.push(c.f, c.b);
  return out.filter(Boolean);
}
