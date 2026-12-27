// Everything the student builds up, kept on the device (and mirrored to a private online row in the web edition).
const KEY = 'fhemti.v1';
const fresh = () => ({ v: 1, t: 0, lang: null, sub: 'fr', name: '', level: 'lycee', theme: '', voice: true, rate: 1, model: 'claude-opus-5-6', bg: false, penNote: true,
  xp: 0, streak: { n: 0, last: '' }, cards: {}, done: {}, lessons: [], exams: [], best: 0 });
export const S = fresh();
let mirror = null, timer = 0;
export function load() { try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* first run or storage blocked */ } }
export function save() {
  S.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage blocked: the session still works */ }
  if (mirror) { clearTimeout(timer); timer = setTimeout(() => mirror(JSON.parse(JSON.stringify(S))), 1500); }
}
export const setMirror = f => { mirror = f; };
export function adopt(o) { if (o && (o.t || 0) > (S.t || 0)) { Object.assign(S, o); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* ok */ } return true; } return false; }
/** The pop-out window and the main window share one save: take over what the other one just wrote. */
export const onOtherWindow = f => addEventListener('storage', e => { try { if (e.key === KEY && e.newValue && adopt(JSON.parse(e.newValue))) f(); } catch { /* half-written */ } });
export function reset() { const keep = { lang: S.lang, theme: S.theme }; for (const k in S) delete S[k]; Object.assign(S, fresh(), keep); save(); }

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
  c.reps = g === 0 ? 0 : c.reps + 1; c.ivl = d; c.due = now + (d ? d * DAY : 5 * 6e4);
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
