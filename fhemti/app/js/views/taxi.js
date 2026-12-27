import { h, put, btn } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { L } from '../format.js';
import { S, save, gain } from '../store.js';
import { beep } from '../platform.js';
import { shuffle } from './quiz.js';
import { LESSONS } from '../lessons/index.js';
const CITY = [[0, 'Casablanca', 'كازا'], [87, 'Rabat', 'الرباط'], [227, 'Meknès', 'مكناس'], [290, 'Fès', 'فاس'], [410, 'Taza', 'تازة'], [630, 'Oujda', 'وجدة']];
const cityAt = d => [...CITY].reverse().find(c => d >= c[0]);
const nm = c => c[getLang() === 'ar' ? 2 : 1];
const palm = x => `<g transform="translate(${x} 0)"><path d="M0 250C-3 215 3 190 0 165" stroke="#7a4e2d" stroke-width="7" fill="none"/><path d="M0 165C-20 145-38 150-46 166M0 165C-14 138-30 128-46 134M0 165C20 145 38 150 46 166M0 165C14 138 30 128 46 134M0 165C-4 140 4 130 2 122" stroke="#1f7a4a" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
const SCENE = `<svg viewBox="0 0 1000 330" role="img" aria-label="Taxi"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb0e8"/><stop offset="1" stop-color="#ffe2b0"/></linearGradient></defs><rect width="1000" height="330" fill="url(#sky)"/><circle cx="780" cy="80" r="42" fill="#fff3c4"/>
<g id="far">${[0, 1000].map(o => `<path transform="translate(${o})" d="M0 220L90 150L170 200L280 120L390 205L500 160L620 215L720 135L840 210L920 170L1000 220V260H0Z" fill="#a9b8c9"/>`).join('')}</g>
<g id="mid">${[0, 1000].map(o => `<g transform="translate(${o})"><path d="M0 250V210H70V190H130V215H180V175H250V205H300V250Z" fill="#f3e6d2"/><path d="M196 175V95H234V175ZM203 95V78H227V95ZM215 78V60" fill="#e3cfae" stroke="#cbb28a" stroke-width="3"/><path d="M20 222h14v14H20zM88 202h14v14H88zM106 226h14v14h-14zM150 226h14v14h-14z" fill="#5b87ad"/>${palm(380)}${palm(560)}<path d="M640 250V200H720V180H800V250Z" fill="#e9d3b4"/><path d="M735 250V222a20 20 0 0 1 40 0V250Z" fill="#b5764a"/>${palm(900)}</g>`).join('')}</g>
<rect y="250" width="1000" height="80" fill="#4a4d57"/><rect y="250" width="1000" height="6" fill="#d8c9ad"/><g id="lane">${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 100}" y="288" width="54" height="7" fill="#fff"/>`).join('')}</g>
<g id="sign" transform="translate(1200 0)"><path d="M0 250V170" stroke="#777" stroke-width="7"/><rect x="-82" y="118" width="164" height="54" rx="6" fill="#1c5fb8" stroke="#fff" stroke-width="4"/><text id="signt" y="153" text-anchor="middle" fill="#fff" font-size="25" font-weight="600"></text></g>
<g id="cab"><ellipse cx="300" cy="306" rx="140" ry="9" fill="#0004"/><path d="M172 288V262C174 248 196 244 226 241L262 208C268 203 276 201 286 201H342C354 201 362 204 370 212L394 240C424 243 440 250 442 266V288Z" fill="#f2e3bd" stroke="#7d6b42" stroke-width="3"/><path d="M240 241L268 214C272 211 277 210 284 210H302V241ZM310 210H340C350 210 355 212 361 218L381 241H310Z" fill="#9fd0e8" stroke="#7d6b42" stroke-width="2.5"/><path d="M306 241V286M172 266H442" stroke="#7d6b42" stroke-width="2.5"/><path d="M262 200V192H362V200M282 192V184H342V192" stroke="#7d6b42" stroke-width="5" fill="none"/><rect x="284" y="172" width="58" height="19" rx="3" fill="#fff" stroke="#7d6b42" stroke-width="2"/><text x="313" y="187" text-anchor="middle" font-size="14" font-weight="700" fill="#1c2030">TAXI</text><rect x="432" y="254" width="11" height="13" rx="3" fill="#fff6c9"/><rect x="171" y="254" width="8" height="13" rx="2" fill="#d02338"/><g id="w1" transform="translate(224 288)"><circle r="21" fill="#222"/><circle r="10" fill="#ddd"/><path d="M-10 0H10M0-10V10" stroke="#888" stroke-width="3"/></g><g id="w2" transform="translate(392 288)"><circle r="21" fill="#222"/><circle r="10" fill="#ddd"/><path d="M-10 0H10M0-10V10" stroke="#888" stroke-width="3"/></g></g></svg>`;

export function taxiView(host, app) {
  let raf = 0, st = null;
  const pool = () => { const known = Object.keys(S.done), all = [...LESSONS, ...S.lessons], k = all.filter(l => known.includes(l.id)); return (k.length >= 3 ? k : all).flatMap(l => l.quiz).filter(q => q.opts.length > 1 && q.opts.some(o => o.ok)); };
  const road = h('div.road', { html: SCENE }), meter = h('div.meter'), under = h('div'); road.append(meter);
  const $ = s => road.querySelector(s);
  put(host, h('div.wrap', road, under));
  const intro = () => { put(meter, `0,0 km`, h('small', '60 s')); put(under, h('div.panel', { style: 'text-align:center' }, h('h2', t('x.title')), h('p', { style: 'margin:8px 0 16px' }, t('x.sub')), h('div.row', { style: 'justify-content:center' }, btn(t('x.go'), start, 'btn.main'), S.best > 0 && h('span.soft', t('x.best', { n: S.best }))))); };
  function start() { st = { t: 60, d: 0, v: 2, combo: 0, a: 0, b: 0, qs: shuffle(pool()), x: 0, last: 0, lock: 0 }; beep('horn'); ask(); raf = requestAnimationFrame(loop); }
  function ask() { if (!st.qs.length) st.qs = shuffle(pool()); st.q = st.qs.pop(); st.o = shuffle(st.q.opts); st.pick = null; card(); }
  function card() { const l = getLang(); put(under, h('div.panel', h('p.q', { style: 'margin-top:0' }, L(st.q.q, l)), h('div.opts', st.o.map((o, k) => h('button', { type: 'button', disabled: st.pick !== null, class: st.pick !== null && o.ok ? 'ok' : st.pick === k ? 'ko' : '', onclick: () => pick(k) }, h('kbd', String(k + 1)), h('span', { dir: 'auto' }, L(o.t, l))))))); }
  function pick(k) { if (!st || st.over || st.pick !== null || !st.o[k]) return; st.pick = k; st.b++; const ok = st.o[k].ok; if (ok) { st.a++; st.combo++; st.v = Math.min(14, st.v + 2.2 + st.combo * 0.4); beep(st.combo % 3 ? 'ok' : 'horn'); } else { st.combo = 0; st.v = 0.8; beep('ko'); } card(); st.lock = ok ? 0.35 : 1.5; }
  function loop(now) {
    if (!st || st.over) return; const dt = Math.min(0.05, (now - (st.last || now)) / 1000); st.last = now; st.t -= dt;
    if (st.lock > 0 && (st.lock -= dt) <= 0) ask();
    st.v += (2 - st.v) * dt * 0.09; st.d += st.v * dt; st.x += st.v * dt * 62;
    $('#far').setAttribute('transform', `translate(${-(st.x * 0.08) % 1000} 0)`); $('#mid').setAttribute('transform', `translate(${-(st.x * 0.45) % 1000} 0)`); $('#lane').setAttribute('transform', `translate(${-st.x % 100} 0)`);
    for (const [w, x] of [['#w1', 224], ['#w2', 392]]) $(w).setAttribute('transform', `translate(${x} 288) rotate(${(st.x * 2.4) % 360})`);
    $('#cab').setAttribute('transform', `translate(${(st.v - 2) * 14} ${Math.sin(st.x / 9) * Math.min(2, st.v / 4)})`);
    const nx = CITY.find(c => c[0] > st.d - 3 && c[0] > 0) || CITY.at(-1); $('#sign').setAttribute('transform', `translate(${Math.min(1300, 420 + (nx[0] - st.d) * 62 * 0.9)} 0)`); $('#signt').textContent = nm(nx);
    put(meter, `${st.d.toFixed(1).replace('.', ',')} km`, h('small', `${Math.max(0, Math.ceil(st.t))} s${st.combo > 1 ? `   ×${st.combo}` : ''}`));
    if (st.t <= 0) return over(); raf = requestAnimationFrame(loop);
  }
  function over() { st.over = true; const d = Math.round(st.d), rec = d > S.best; if (rec) S.best = d; gain(st.a * 4); save(); beep('end'); receipt(); }
  function receipt() { const d = Math.round(st.d); put(under, h('div.ticket', h('div', t('x.ticket')), h('div', '- - - - - - - - - -'), h('b', `${d} km`), h('div', t('x.ans', { a: st.a, b: st.b })), h('div', t('x.reach', { c: nm(cityAt(d)) })), h('div', '- - - - - - - - - -'), h('div', t('x.best', { n: S.best }))), h('div.row', { style: 'justify-content:center' }, btn(t('q.again'), start, 'btn.main'))); }
  app.keys = e => { if (/^[1-4]$/.test(e.key) && st && !st.over) { pick(+e.key - 1); return true; } return false; };
  app.onLang = () => { if (!st) intro(); else if (st.over) receipt(); else card(); };
  intro(); return () => { cancelAnimationFrame(raf); app.keys = app.onLang = null; };
}
