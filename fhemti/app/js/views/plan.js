import { h, put, btn, toast, confirmBox } from '../ui.js';
import { t, getLang, dateStr } from '../i18n.js';
import { S, save, dropExam, makePlan, dayKey, gain } from '../store.js';
import { beep } from '../platform.js';
const parse = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
export function planView(host, app) {
  const keep = { n: '', d: '', c: '' };
  function draw() {
    const today = dayKey(), nm = h('input', { id: 'ex-name', value: keep.n, placeholder: t('p.nameph'), oninput: e => { keep.n = e.target.value; } }), dt = h('input', { id: 'ex-date', type: 'date', value: keep.d, min: today, oninput: e => { keep.d = e.target.value; } }), ch = h('textarea', { id: 'ex-ch', rows: 6, placeholder: 'Les suites\nLa dérivée\nL\'exponentielle', oninput: e => { keep.c = e.target.value; } }); ch.value = keep.c;
    const form = h('form', { onsubmit: e => { e.preventDefault(); const list = ch.value.split('\n').map(x => x.trim()).filter(Boolean), p = dt.value && list.length ? makePlan(nm.value.trim() || t('p.name'), dt.value, list) : null; if (!p) { toast(t('p.bad')); return; } S.exams.push(p); save(); keep.n = keep.d = keep.c = ''; beep('ok'); draw(); app.badge(); } },
      h('label.f', t('p.name'), nm), h('label.f', t('p.date'), dt), h('label.f', t('p.ch'), ch), h('button.btn.main', t('p.make')));
    const plans = [...S.exams].sort((a, b) => (a.date < b.date ? -1 : 1)).map(e => {
      const left = Math.round((parse(e.date) - parse(today)) / 864e5), days = [...new Set(e.tasks.map(x => x.d))].filter(d => d >= today || e.tasks.some(x => x.d === d && !x.ok));
      return h('section', { style: 'margin-bottom:36px' }, h('div.row', { style: 'justify-content:space-between' }, h('h2', { style: 'color:var(--blue);font-size:24px' }, e.name), h('b', { style: 'color:var(--red);font:600 28px Playpen' }, left > 0 ? t('p.days', { n: left }) : dateStr(parse(e.date)))),
        ...days.map(d => h('div.day' + (d === today ? '.now' : ''), h('b', d === today ? t('p.today') : dateStr(parse(d))), h('div', e.tasks.filter(x => x.d === d).map((x, i) => h('label', h('input', { type: 'checkbox', id: `${e.id}-${d}-${i}`, checked: !!x.ok, onchange: ev => { const q = S.exams.find(z => z.id === e.id)?.tasks[e.tasks.indexOf(x)]; if (!q) return; q.ok = ev.target.checked; q.at = Date.now(); if (q.ok) { gain(8); beep('ok'); } save(); app.badge(); } }), h('span', x.k === 'mock' ? t('p.mock') : x.k === 'rest' ? t('p.rest') : [h('span.k', t(x.k === 'learn' ? 'p.learn' : 'p.rev') + '  '), x.c])))))),
        h('div', { style: 'margin-top:12px' }, btn(t('p.del'), () => confirmBox(t('p.del') + ' ?', () => { dropExam(e.id); draw(); app.badge(); }), 'btn.quiet')));
    });
    put(host, h('div.wrap', h('h1', { style: 'color:var(--blue);font-size:29px;margin-bottom:18px' }, t('p.title')), h('div.plan', form, h('div', plans.length ? plans : h('p.soft', { style: 'font-size:18px' }, t('p.empty'))))));
  }
  app.onLang = draw; draw(); return () => { app.onLang = null; };
}
