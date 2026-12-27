// Two devices of one student: nothing finished is lost, and they stop writing once they agree.
import test from 'node:test';
import assert from 'node:assert/strict';
const load = async tag => { const box = new Map(); globalThis.localStorage = { getItem: k => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) }; globalThis.addEventListener ??= () => {}; return import(`../app/js/store.js?${tag}`); };
const { merge, canon } = await load('pure');
const card = (due, at) => ({ due, at, ease: 2.5, ivl: 1, reps: 1 });
const base = { v: 1, epoch: 0, xp: 10, best: 2, streak: { n: 1, last: '2026-12-26' }, cards: {}, done: {}, lessons: [], exams: [], gone: [], lang: 'fr', prefsAt: 5 };
const A = { ...base, xp: 40, lang: 'da', prefsAt: 9, streak: { n: 3, last: '2026-12-27' }, cards: { 'ohm:0': card(5, 100), 'ohm:1': card(6) }, done: { ohm: { steps: { 0: 1, 1: 1 }, best: 3 }, limit: { steps: { 0: 1 } } }, lessons: [{ id: 'ai-b', steps: [1] }], exams: [{ id: 'ex2', name: 'M', date: '2027-01-09', tasks: [{ c: 'x', ok: true, at: 50 }, { c: 'y' }] }] };
const B = { ...base, xp: 25, lang: 'en', best: 7, cards: { 'ohm:1': card(9), 'ohm:0': card(3, 200) }, done: { limit: { steps: { 2: 1 }, best: 5 }, ohm: { steps: { 3: 1 }, best: 1 } }, lessons: [{ id: 'ai-a', steps: [1] }, { id: 'ai-b', steps: [1, 2] }], exams: [{ id: 'ex2', name: 'M', date: '2027-01-09', tasks: [{ c: 'x' }, { c: 'y', ok: true, at: 60 }] }, { id: 'ex1', name: 'P', date: '2027-02-01', tasks: [] }] };

test('merge keeps what each side finished, and does not depend on the side', () => {
  const m = merge(A, B); assert.equal(canon(m), canon(merge(B, A))); assert.equal(canon(merge(m, A)), canon(m)); assert.equal(canon(merge(m, m)), canon(m));
  assert.equal(m.xp, 40); assert.equal(m.best, 7); assert.equal(m.lang, 'da'); assert.equal(m.streak.n, 3);
  assert.deepEqual(Object.keys(m.done.ohm.steps), ['0', '1', '3']); assert.equal(m.done.ohm.best, 3); assert.equal(m.done.limit.best, 5);
  assert.equal(m.cards['ohm:0'].at, 200); assert.deepEqual(m.lessons.map(l => l.id + l.steps.length), ['ai-a1', 'ai-b2']);
  assert.deepEqual(m.exams.find(e => e.id === 'ex2').tasks.map(t => t.ok), [true, true]);
});
test('a deleted lesson stays deleted, a reset wins over old progress', () => {
  const m = merge({ ...A, gone: ['ai-b'], lessons: [], cards: {} }, { ...B, cards: { 'ai-b:0': card(1, 1) } });
  assert.deepEqual(m.lessons.map(l => l.id), ['ai-a']); assert.ok(!m.cards['ai-b:0']);
  assert.equal(merge({ ...base, epoch: 99, xp: 0 }, B).xp, 0); assert.equal(merge(B, { ...base, epoch: 99, xp: 0 }).xp, 0);
});

/** A small stand-in for the shared rows: every write reaches every listener a moment later. */
function table() {
  const data = new Map(), subs = []; let writes = 0;
  const snap = () => ({ metadata: { fromCache: false, hasPendingWrites: false }, docs: [...data].map(([id, d]) => ({ id, data: () => d })) });
  const tell = () => { const s = snap(); subs.forEach(f => setTimeout(f, 2, s)); };
  return { data, get writes() { return writes; }, doc: id => ({ set: async d => { await null; writes++; data.set(id, d); tell(); }, delete: async () => { data.delete(id); tell(); } }), onSnapshot: f => { subs.push(f); setTimeout(f, 2, snap()); return () => {}; } };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
test('two devices end up with the same progress and then go quiet', async () => {
  const s1 = await load('one'), s2 = await load('two'), { startSync } = await import('../app/js/sync.js'); assert.notEqual(s1.S, s2.S);
  const rows = table(), src = (await import('node:fs')).readFileSync(new URL('../app/js/sync.js', import.meta.url), 'utf8');
  const run = async tag => { const code = src.replace("'./store.js'", `'${new URL('../app/js/store.js?' + tag, import.meta.url)}'`); return (await import('data:text/javascript,' + encodeURIComponent(code))).startSync; };
  Object.assign(s1.S, structuredClone(A)); Object.assign(s2.S, structuredClone(B)); assert.equal(typeof startSync, 'function');
  (await run('one'))(rows, null, 10); (await run('two'))(rows, null, 10); await wait(400);
  assert.equal(s1.canon(s1.S), s2.canon(s2.S)); assert.equal(s1.canon(s1.S), canon(merge(A, B)));
  let n = rows.writes; await wait(300); assert.equal(rows.writes, n, 'no more writes once both agree'); assert.ok(n < 15, `${n} writes`);
  s1.dropLesson('ai-b'); await wait(300); assert.deepEqual(s2.S.lessons.map(l => l.id), ['ai-a']); assert.ok(!rows.data.has('lesson-ai-b'));
  s2.gain(5); await wait(300); assert.equal(s1.S.xp, s2.S.xp); s1.reset(); await wait(300); assert.equal(s2.S.xp, 0); assert.equal(s2.S.lessons.length, 0);
  n = rows.writes; await wait(200); assert.equal(rows.writes, n);
});
