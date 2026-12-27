// The parts that decide what a student sees tomorrow: review dates, exam plans, translations.
import test from 'node:test';
import assert from 'node:assert/strict';
const box = new Map();
globalThis.localStorage = { getItem: k => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) };
globalThis.window = globalThis; globalThis.document ??= { documentElement: {}, addEventListener() {} };
const store = await import('../app/js/store.js');
const { iso, LANGS, L } = await import('../app/js/format.js');
const { STRINGS } = await import('../app/js/i18n.js');
const { frenchify } = await import('../app/js/platform.js');
const { TIPS } = await import('../app/js/views/tips.js');
const { DOODLES } = await import('../app/js/doodles.js');
const { LESSONS } = await import('../app/js/lessons/index.js');

test('cards: good answers space out, a miss comes back at once', () => {
  store.addCards(LESSONS[0]); const id = LESSONS[0].id + ':0', gaps = []; let now = Date.now() + 864e5;
  assert.ok(store.due(now).includes(id)); assert.ok(!store.due().includes(id), 'new cards wait until tomorrow');
  for (let i = 0; i < 6; i++) { const d = store.grade(id, 2, now); gaps.push(d); now += d * 864e5; }
  for (let i = 1; i < gaps.length; i++) assert.ok(gaps[i] > gaps[i - 1], gaps.join());
  assert.equal(store.grade(id, 0, now), 0); assert.ok(store.due(now + 6 * 6e4).includes(id));
  for (const g of [1, 2, 3]) assert.ok(store.nextInterval(store.S.cards[id], g) >= store.nextInterval(store.S.cards[id], g - 1));
  for (let i = 0; i < 30; i++) store.grade(id, 0, now); assert.ok(store.S.cards[id].ease >= 1.3);
});

test('exam plan: every chapter is learned, then reviewed, all before the exam', () => {
  const t0 = new Date(2026, 11, 27), ch = ['a', 'b', 'c', 'd', 'e'];
  for (const n of [1, 2, 3, 5, 12, 40]) for (const c of [ch.slice(0, 1), ch]) {
    const e = store.dayKey(store.addDays(t0, n)), p = store.makePlan('Bac', e, c, t0);
    for (const x of c) assert.equal(p.tasks.filter(t => t.k === 'learn' && t.c === x).length, 1, `${n} days`);
    for (const t of p.tasks) assert.ok(t.d >= store.dayKey(t0) && t.d < e, `${n} days: ${t.d}`);
    for (const x of c) { const d = p.tasks.filter(t => t.c === x).map(t => t.d); assert.deepEqual(d, [...d].sort()); assert.equal(p.tasks.find(t => t.c === x).k, 'learn'); }
    if (n === 12) for (const x of c) assert.ok(p.tasks.some(t => t.k === 'rev' && t.c === x), 'reviewed: ' + x);
  }
  assert.equal(store.makePlan('x', store.dayKey(t0), ch, t0), null);
});

test('streak and levels', () => {
  store.S.streak = { n: 4, last: store.dayKey(store.addDays(new Date(), -1)) }; store.gain(1); assert.equal(store.streak(), 5); store.gain(1); assert.equal(store.streak(), 5);
  store.S.streak = { n: 4, last: store.dayKey(store.addDays(new Date(), -2)) }; assert.equal(store.streak(), 0); store.gain(1); assert.equal(store.streak(), 1);
  assert.equal(store.level(0).i, 1); assert.equal(store.level(99999).next, null);
});

test('every interface text exists in four languages with the same blanks', () => {
  for (const [k, v] of Object.entries(STRINGS)) { const holes = s => (s.match(/\{\w\}/g) || []).sort().join(); for (const l of LANGS) { assert.ok(v[l]?.length, `${k}.${l}`); assert.equal(holes(v[l]), holes(v.fr), k); } }
});

test('every text key used in the code exists', async () => {
  const fs = await import('node:fs'), dir = new URL('../app/js/', import.meta.url), files = [...fs.readdirSync(dir).map(f => f), ...fs.readdirSync(new URL('views/', dir)).map(f => 'views/' + f)].filter(f => f.endsWith('.js'));
  for (const f of files) for (const m of fs.readFileSync(new URL(f, dir), 'utf8').matchAll(/\bt\('([a-z]+\.?[\w.]*)'(?!\s*\+)/g)) assert.ok(STRINGS[m[1]], `${f}: ${m[1]}`);
});

test('study tips are complete and only point at things that were drawn', () => {
  assert.equal(TIPS.length, 8);
  for (const tip of TIPS) { for (const o of [tip.title, tip.lead, ...tip.steps]) for (const l of LANGS) assert.ok(o[l]?.length > 3, JSON.stringify(o)); assert.ok(DOODLES[tip.ic], tip.ic); const ids = new Set(); for (const op of tip.ops) { if (op.name) assert.ok(DOODLES[op.name], op.name); if (op.target) assert.ok(ids.has(op.target), L(tip.title, 'en') + ' #' + op.target); if (op.id) ids.add(op.id); } }
});

test('formulas keep their order inside Arabic text', () => {
  const v = s => iso(s, true).replace(/\u2066/g, '[').replace(/\u2069/g, ']');
  assert.equal(v('بصيغة وحدة: U = R × I.'), 'بصيغة وحدة: [U = R × I].');
  assert.equal(v('قبل (20 mA = 0,02 A).'), 'قبل [(20 mA = 0,02 A)].');
  assert.equal(v('شنو هي U = ? دابا'), 'شنو هي [U = ?] دابا');
  assert.equal(v('U = 24 V. I = ?'), '[U = 24 V. I = ?]'); assert.equal(v('مرحبا'), 'مرحبا'); assert.equal(iso('U = 3'), 'U = 3');
});

test('Darija in Latin letters becomes readable for a French voice, numbers stay numbers', () => {
  assert.equal(frenchify('3lach'), 'alach'); assert.equal(frenchify('l-9raya'), 'l-kraya'); assert.equal(frenchify('12 = 3 × 4'), '12 = 3 × 4');
  assert.ok(!/[379]/.test(frenchify('wa7ed l-3adad mo9areb'))); assert.equal(frenchify('9 w 7'), '9 w 7');
});
