// Every built-in lesson must be complete in all four variants, drawable, and have one right answer per question.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS } from '../app/js/lessons/index.js';
import { L, LANGS, textNodes, CourseParser, parseOp } from '../app/js/format.js';
import { DOODLES } from '../app/js/doodles.js';
import { compile } from '../app/js/mathx.js';

for (const l of LESSONS) test(l.id, () => {
  assert.deepEqual(l.skipped, [], 'every drawing line parses');
  assert.ok(l.steps.length >= 4);
  assert.ok(l.keys.length >= 3 && l.quiz.length >= 3 && l.cards.length >= 3);
  for (const o of [l.title, l.hook, l.video, ...l.keys, ...l.steps.flatMap(s => [s.say, s.alt]), ...l.quiz.map(q => q.why)])
    for (const k of LANGS) assert.ok(o[k]?.length > 1, `missing ${k}: ${JSON.stringify(o).slice(0, 90)}`);
  for (const s of l.steps) assert.match(s.say.ar, /[\u0600-\u06ff]/);
  for (const q of l.quiz) { assert.equal(q.opts.filter(o => o.ok).length, 1, L(q.q, 'en')); assert.ok(q.opts.length >= 2); }
  for (const o of textNodes(l)) if (!o._) assert.deepEqual(Object.keys(o), LANGS); else assert.ok(!/ ~/.test(o._), 'bad split: ' + o._);
  let ids = new Set();
  for (const s of l.steps) { if (s.wipe) ids = new Set(); for (const op of s.ops) {
    if (op.name) assert.ok(DOODLES[op.name], 'doodle ' + op.name);
    if (op.expr) assert.ok(Number.isFinite(compile(op.expr)({ x: 1.5 })));
    if (op.target) assert.ok(ids.has(op.target), `#${op.target} not on the board`);
    if (['plot', 'point', 'tangent'].includes(op.op)) assert.ok(ids.has('axes'), 'needs axes first');
    if (op.op === 'axes') ids.add('axes');
    if (op.id) ids.add(op.id);
  } }
});

test('math parser', () => {
  const at = (s, v) => compile(s)(v);
  assert.equal(at('2x^2 - 3x + 1', { x: 2 }), 3);
  assert.equal(at('-x^2', { x: 3 }), -9);
  assert.equal(at('a*x+b', { a: 2, x: 3, b: 1 }), 7);
  assert.ok(Math.abs(at('sin(pi/2)+sqrt(4)', {}) - 3) < 1e-12);
  assert.throws(() => compile('alert(1);x')({ x: 1 }));
});

test('streamed course: steps are released only when complete, bad lines are dropped', () => {
  const got = [], src = 'TITLE: Test ~5\nSTEP\nSAY: Un.\ntext 1 2 30 blue Salut\nnonsense 4\nSTEP WIPE\nSAY: Deux.\nQUIZ: q?\n+ a\n- b\n';
  const p = new CourseParser({ onStep: i => got.push(i) });
  for (const c of src.slice(0, src.indexOf('STEP WIPE'))) p.feed(c);
  assert.deepEqual(got, []);
  for (const c of src.slice(src.indexOf('STEP WIPE'))) p.feed(c);
  assert.deepEqual(got, [0, 1]);
  const l = p.end();
  assert.equal(l.title._, 'Test ~5'); assert.equal(l.steps[0].ops.length, 1); assert.equal(l.quiz[0].opts.length, 2); assert.equal(p.skipped.length, 1);
  assert.throws(() => parseOp('text a b 3 blue x'));
});
