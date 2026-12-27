import { h, put, btn } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { L } from '../format.js';
import { beep } from '../platform.js';
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function quizView(host, { app, questions, onAnswer, onDone, after }) {
  let i = 0, good = 0, order, picked;
  const start = () => { i = 0; good = 0; next(); };
  const next = () => { if (i >= questions.length) { onDone(good, questions.length); return end(); } order = shuffle(questions[i].opts); picked = null; draw(); };
  const choose = k => { if (picked !== null || !order[k]) return; picked = k; const ok = order[k].ok; if (ok) good++; beep(ok ? 'ok' : 'ko'); onAnswer?.(ok); draw(); };
  function draw() {
    const q = questions[i], l = getLang();
    put(host, h('div.panel', h('p.soft', `${i + 1} / ${questions.length}`), h('p.q', L(q.q, l)),
      h('div.opts', order.map((o, k) => h('button', { type: 'button', disabled: picked !== null, class: picked !== null && o.ok ? 'ok' : picked === k ? 'ko' : '', onclick: () => choose(k) }, h('kbd', String(k + 1)), h('span', { dir: 'auto' }, L(o.t, l))))),
      picked !== null && h('div.why', h('b', t(order[picked].ok ? 'q.right' : 'q.wrong')), ' ', q.why ? L(q.why, l) : ''),
      picked !== null && h('div.row', { style: 'margin-top:16px' }, btn(t('q.next'), () => { i++; next(); }, 'btn.main', { id: 'qnext' }))));
    if (picked !== null) host.querySelector('#qnext').focus();
  }
  function end() { picked = 'end'; put(host, h('div.panel', h('div.score', `${good}/${questions.length}`), ...after(start))); }
  app.keys = e => { if (/^[1-4]$/.test(e.key)) { choose(+e.key - 1); return true; } return false; };
  app.onLang = () => { if (picked === 'end') end(); else draw(); app.head?.(); };
  start(); return () => { app.keys = app.onLang = null; };
}
