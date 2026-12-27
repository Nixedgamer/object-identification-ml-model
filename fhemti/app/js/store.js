// Everything the student builds up, kept on the device (and mirrored to a private online row in the web edition).
const KEY = 'fhemti.v1';
const PREFS = ['lang', 'sub', 'name', 'level', 'theme', 'voice', 'rate', 'model', 'bg', 'penNote'];
const fresh = () => ({ v: 1, lang: null, sub: 'fr', name: '', level: 'lycee', theme: '', voice: true, rate: 1, model: 'claude-opus-5-6', bg: false, penNote: true, prefsAt: 0,
  xp: 0, streak: { n: 0, last: '' }, cards: {}, done: {}, lessons: [], exams: [], best: 0, gone: [], epoch: 0 });
export const S = fresh();
let mirror = null, prefs = '';
const prefsOf = o => JSON.stringify(PREFS.map(k => o[k]));
const write = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage blocked: the session still works */ } };
export function load() { try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* first run or storage blocked */ } prefs = prefsOf(S); }
export function save() { const p = prefsOf(S); if (p !== prefs) { prefs = p; S.prefsAt = Date.now(); } write(); mirror?.(); }
export const setMirror = f => { mirror = f; };
export function reset() { const keep = { lang: S.lang, theme: S.theme }; for (const k in S) delete S[k]; Object.assign(S, fresh(), keep, { epoch: Date.now(), prefsAt: Date.now() }); save(); }
/** Remember what was deleted, so another window or device does not bring it back. */
const forget = id => { S.gone = [...S.gone, id].slice(-300); };
export function dropLesson(id) { S.lessons = S.lessons.filter(l => l.id !== id); for (const k in S.cards) if (k.startsWith(id + ':')) delete S.cards[k]; delete S.done[id]; forget(id); save(); }
export function dropExam(id) { S.exams = S.exams.filter(e => e.id !== id); forget(id); save(); }

/** One fixed spelling per value, whatever order the keys were added in: two devices must agree that they hold the same thing. */
export const canon = v => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(q => [q, x[q]])) : x));
/** The better of two versions. Ties are settled by spelling, never by which side asked, or two devices would swap for ever. */
const pick = (x, y, score) => { if (!x || !y) return x || y; const d = score(x) - score(y); return d ? (d > 0 ? x : y) : canon(x) >= canon(y) ? x : y; };
const keys = (a, b) => [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])];

/** Join two saves of the same student: finished steps, cards, lessons and plans from both sides stay. Same result whichever side runs it. */
export function merge(a, b) {
  if ((a.epoch || 0) !== (b.epoch || 0)) return structuredClone((a.epoch || 0) > (b.epoch || 0) ? a : b); // one side was reset on purpose
  const o = { ...fresh(), epoch: a.epoch || 0 }, set = q => Object.fromEntries([...PREFS, 'prefsAt'].map(k => [k, q[k] ?? o[k]])), sa = set(a), sb = set(b), nw = pick(sa, sb, q => q.prefsAt), old = nw === sa ? sb : sa;
  Object.assign(o, nw, { lang: nw.lang || old.lang, name: nw.name || old.name, xp: Math.max(a.xp || 0, b.xp || 0), best: Math.max(a.best || 0, b.best || 0), gone: [...new Set([...(a.gone || []), ...(b.gone || [])])].sort().slice(-300) });
  o.streak = { ...pick(a.streak, b.streak, q => (q.last ? Date.parse(q.last) + Math.min(q.n, 9999) : 0)) };
  const gone = new Set(o.gone);
  for (const id of keys(a.done, b.done)) { if (gone.has(id)) continue; const x = a.done?.[id] || {}, y = b.done?.[id] || {}, best = Math.max(x.best ?? -1, y.best ?? -1); o.done[id] = { steps: { ...x.steps, ...y.steps }, ...(best >= 0 ? { best } : {}) }; }
  for (const id of keys(a.cards, b.cards)) if (!gone.has(id.split(':')[0])) o.cards[id] = pick(a.cards?.[id], b.cards?.[id], q => q.at || 0);
  const both = (k, join) => { const m = new Map(); for (const x of [...(a[k] || []), ...(b[k] || [])]) if (!gone.has(x.id)) m.set(x.id, m.has(x.id) ? join(m.get(x.id), x) : x); return [...m.values()].sort((x, y) => (x.id < y.id ? -1 : 1)); };
  o.exams = both('exams', (x, y) => ({ ...x, tasks: x.tasks.map((q, i) => pick(q, y.tasks[i], z => z.at || 0)) }));
  o.lessons = both('lessons', (x, y) => pick(x, y, z => canon(z).length)); // lessons only ever gain steps, questions and languages
  return o;
}
/** Take in another save. Lesson objects already on screen stay the same objects. Returns true if something changed. */
export function absorb(o) {
  const before = canon(S), m = merge(S, o), mine = new Map(S.lessons.map(l => [l.id, l]));
  m.lessons = m.lessons.map(l => { const own = mine.get(l.id); return own && own !== l ? Object.assign(own, l) : l; });
  for (const k in S) delete S[k]; Object.assign(S, m); prefs = prefsOf(S); const changed = canon(S) !== before; if (changed) write(); return changed;
}
/** The pop-out window and the main window share one save: take over what the other one just wrote. */
export const onOtherWindow = f => addEventListener('storage', e => { try { if (e.key === KEY && e.newValue && absorb(JSON.parse(e.newValue))) f(); } catch { /* half-written */ } });

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

const LEVELS = [[0, 'Mbtadi'], [150, 'Mjtahed'], [500, '9afez'], [1200, 'Moukh'], [2500, 'Ostad'], [5000, 'Professeur']];
export function level(xp = S.xp) { let i = 0; while (i < LEVELS.length - 1 && xp >= LEVELS[i + 1][0]) i++; return { i: i + 1, name: LEVELS[i][1], next: LEVELS[i + 1]?.[0] ?? null, from: LEVELS[i][0] }; }
export function gain(n) {
  const before = level().i, today = dayKey();
  if (S.streak.last !== today) { S.streak = { n: S.streak.last === dayKey(addDays(new Date(), -1)) ? S.streak.n + 1 : 1, last: today }; }
  S.xp += n; save();
  return level().i > before ? level() : null;
}
export const streak = () => (S.streak.last === dayKey() || S.streak.last === dayKey(addDays(new Date(), -1)) ? S.streak.n : 0);

// --- spaced repetition (SM-2 with four grades) ---
const DAY = 864e5;
export function addCards(lesson) {
  lesson.cards.forEach((c, i) => { const id = lesson.id + ':' + i; if (!S.cards[id]) S.cards[id] = { f: c.f, b: c.b, sub: lesson.subject, due: Date.now() + DAY * 0.7, ivl: 0, ease: 2.5, reps: 0 }; });
  save();
}
export function nextInterval(c, g) { // days; 0 = again within this session
  if (g === 0) return 0;
  if (!c.reps) return [0, 1, 2, 4][g];
  const base = Math.max(1, c.ivl);
  return Math.min(365, Math.max(base + (g > 1 ? 1 : 0), Math.round(base * (g === 1 ? 1.2 : g === 2 ? c.ease : c.ease * 1.35))));
}
export function grade(id, g, now = Date.now()) {
  const c = S.cards[id], d = nextInterval(c, g);
  c.ease = Math.max(1.3, c.ease + [-0.2, -0.15, 0, 0.12][g]);
  c.reps = g === 0 ? 0 : c.reps + 1; c.at = now; c.ivl = d; c.due = now + (d ? d * DAY : 5 * 6e4);
  save(); return d;
}
export const due = (now = Date.now()) => Object.entries(S.cards).filter(([, c]) => c.due <= now).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);

// --- exam plan ---
export function makePlan(name, dateKey, chapters, today = new Date()) {
  const [y, m, d] = dateKey.split('-').map(Number), exam = new Date(y, m - 1, d), t0 = addDays(today, 0);
  const n = Math.round((exam - t0) / DAY); if (n < 1) return null;
  const tasks = [], learnSpan = Math.max(1, Math.min(n - (n > 4 ? 2 : n > 1 ? 1 : 0), Math.ceil(n * 0.62)));
  chapters.forEach((c, i) => {
    const day = Math.min(learnSpan - 1, Math.floor((i * learnSpan) / chapters.length));
    tasks.push({ d: dayKey(addDays(t0, day)), k: 'learn', c });
    for (const g of [1, 3, 7, 14, 30]) if (day + g < n - (n > 4 ? 1 : 0)) tasks.push({ d: dayKey(addDays(t0, day + g)), k: 'rev', c });
  });
  if (n > 4) tasks.push({ d: dayKey(addDays(exam, -2)), k: 'mock', c: '' });
  tasks.push({ d: dayKey(addDays(exam, -1)), k: 'rest', c: '' });
  const order = { learn: 0, rev: 1, mock: 2, rest: 3 };
  tasks.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : order[a.k] - order[b.k]));
  return { id: 'e' + Date.now().toString(36), name, date: dateKey, tasks };
}
export const todayTasks = () => S.exams.flatMap(e => e.tasks.filter(x => x.d === dayKey() && !x.ok));
