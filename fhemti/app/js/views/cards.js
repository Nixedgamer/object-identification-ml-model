import { h, put, btn, toast } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { L } from '../format.js';
import { S, due, grade, nextInterval, gain } from '../store.js';
import { beep } from '../platform.js';
export function cardsView(host, app) {
  let queue = due(), shown = false, did = 0;
  const K = ['var(--red)', 'var(--ink)', 'var(--blue)', 'var(--green)'];
  const rate = g => { if (!shown || !queue.length) return; const id = queue.shift(), d = grade(id, g); if (!d) queue.splice(Math.min(3, queue.length), 0, id); did++; gain(3); beep(g ? 'click' : 'ko'); shown = false; draw(); app.badge(); };
  function draw() {
    const l = getLang(), id = queue[0], c = id && S.cards[id];
    if (!c) { put(host, h('div.wrap', h('div.flash', h('div.panel', h('h2', t(did ? 'c.done' : 'c.empty')), h('p', { style: 'margin:10px 0 18px' }, did ? '' : t('c.emptysub')), h('div.row', { style: 'justify-content:center' }, btn(t('nav.home'), () => app.go('home'), 'btn.main'), Object.keys(S.cards).length > 0 && btn(t('c.all'), () => { queue = Object.keys(S.cards).sort(() => Math.random() - 0.5); did = 0; draw(); })))))); return; }
    put(host, h('div.wrap', h('div.flash', h('p.soft', t('c.left', { n: queue.length })),
      h('button.card', { type: 'button', onclick: flip, 'aria-expanded': String(shown) }, h('div', { dir: 'auto' }, L(c.f, l)), shown && h('div.back', { dir: 'auto' }, L(c.b, l))),
      shown ? h('div.grades', [0, 1, 2, 3].map(g => { const d = nextInterval(c, g); return h('button', { type: 'button', style: `--k:${K[g]}`, onclick: () => rate(g) }, t('c.g' + g), h('small', d ? t('c.day', { n: d }) : t('c.min'))); })) : h('div', { style: 'margin-top:16px' }, btn(t('c.show'), flip, 'btn.main')))));
  }
  const flip = () => { shown = true; draw(); };
  app.keys = e => { if (e.key === ' ' && !shown && queue.length) { flip(); return true; } if (shown && /^[1-4]$/.test(e.key)) { rate(+e.key - 1); return true; } return false; };
  app.onLang = draw; draw(); return () => { app.keys = app.onLang = null; };
}
