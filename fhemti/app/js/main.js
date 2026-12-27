import { h, put, ib, btn, icon, toast, dialog, errText } from './ui.js';
import { t, setLang, getLang, LANG_NAMES } from './i18n.js';
import { LANGS, L } from './format.js';
import { S, load, save, due, todayTasks, gain, dropLesson, onOtherWindow } from './store.js';
import { startSync } from './sync.js';
import { native, caps, initPlatform, onCaps, beep, ambience, install } from './platform.js';
import { LESSONS } from './lessons/index.js';
import { Board } from './board.js';
import { makeLesson } from './ai.js';
import { homeView, setDraft, getDraft } from './views/home.js';
import { lessonView } from './views/lesson.js';
import { cardsView } from './views/cards.js';
import { taxiView } from './views/taxi.js';
import { tipsView } from './views/tips.js';
import { planView } from './views/plan.js';
import { slateView } from './views/slate.js';
import { settingsView } from './views/settings.js';

load();
for (const f of ['20px KaTeX_Main', 'italic 20px KaTeX_Math', '20px KaTeX_Size1', '20px KaTeX_Size2', '600 20px Playpen', '20px Ecole']) document.fonts.load(f).catch(() => {}); // ready before the pen needs them
const pop = new URLSearchParams(location.search).get('pop') === '1';
if (pop) document.body.classList.add('pop');
const $ = id => document.getElementById(id), view = $('view');
const guess = (navigator.language || 'fr').slice(0, 2); setLang(S.lang || ({ en: 'en', ar: 'ar' }[guess] ?? 'fr'));
let route = '', leave = () => {}, live = null;

const app = {
  keys: null, onLang: null, onCaps: null,
  go(r, opts) { if (r.startsWith('lesson:')) { const id = r.split(':')[1]; if (![...LESSONS, ...S.lessons].some(l => l.id === id) && live?.id !== id) r = 'home'; } const hash = '#' + r.replaceAll(':', '-'); route = r; render(opts); if (location.hash !== hash) history.replaceState(null, '', hash); },
  refresh() { app.onLang?.(getLang()); },
  badge: nav, theme, install,
  fullscreen() { if (native) native.fullscreen(); else if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); },
  tunnel: tunnelDialog,
  async ask(topic, files) {
    const ctrl = new AbortController(), lang = getLang(); leave(); app.keys = app.onLang = app.onCaps = null; route = 'ask'; $('note').hidden = true; nav();
    const box = h('div.board'), anim = new Board(box, { lang }), t0 = performance.now(); let raf, last = 0, k = 0, view1 = null; const pics = ['bulb', 'atom', 'teapot', 'brain', 'rocket', 'taxi', 'dna', 'book', 'earth'];
    const spin = n => { if (!anim.busy) { anim.reset(); anim.play([{ op: 'doodle', name: pics[k++ % pics.length], x: 500, y: 270, size: 380, ink: ['blue', 'red', 'green'][k % 3] }, { op: 'wait', s: 0.7 }], 0.8); } anim.update(Math.min(0.1, (n - (last || n)) / 1000)); last = n; raf = requestAnimationFrame(spin); }; raf = requestAnimationFrame(spin);
    put(view, h('div.wait', box, h('h1', t('a.prep')), h('p.soft', t('a.prepsub')), btn(t('no'), () => { ctrl.abort(); app.go('home'); })));
    leave = () => { cancelAnimationFrame(raf); if (!view1) ctrl.abort(); };
    try {
      const les = await makeLesson({ topic, files, lang, signal: ctrl.signal, onStep: (l, i) => { l.streaming = true; l.ready = i + 1; if (route !== 'ask' && live !== l) return; if (i === 0) { live = l; cancelAnimationFrame(raf); route = 'lesson:' + l.id; view1 = lessonView(view, l, { app }); leave = () => view1.destroy(); nav(); } else if (route === 'lesson:' + l.id) view1.stepReady(); } });
      les.streaming = false; S.lessons.push(les); if (S.lessons.length > 60) dropLesson(S.lessons[0].id); save(); if (route === 'lesson:' + les.id) view1?.stepReady(); console.info('lesson ready', Math.round(performance.now() - t0) + ' ms');
    } catch (e) { if (live) live.streaming = false; if (e.code === 'abort' || ctrl.signal.aborted) return; toast(errText(e), 6000); if (!view1) { setDraft(topic, files); app.go('home'); } }
  },
};

const NAV = [['home', 'notebook'], ['cards', 'brain'], ['taxi', 'taxi'], ['tips', 'bulb'], ['plan', 'calendar'], ['slate', 'pen'], ['set', 'gear']];
function nav() {
  const counts = { cards: due().length, plan: todayTasks().length }, cur = route.startsWith('lesson') || route === 'ask' ? 'home' : route;
  put($('nav'), ...NAV.map(([k, ic]) => { const b = h('button', { type: 'button', 'aria-current': cur === k ? 'page' : null, onclick: () => app.go(k) }); b.innerHTML = icon(ic); b.append(h('span', t('nav.' + k)), counts[k] ? h('span.n', String(counts[k])) : ''); return b; }));
  const on = $('nav').querySelector('[aria-current]'), n = $('nav'); if (on && n.scrollWidth > n.clientWidth) n.scrollLeft = on.offsetLeft - n.offsetLeft - (n.clientWidth - on.offsetWidth) / 2;
}
function pen() {
  const K = { fr: ['FR', '#1c3fa8'], en: ['EN', '#d02338'], da: ['DAR', '#0b7a4b'], ar: ['دار', '#1c2030'] }, cur = getLang();
  put($('pen'), h('div.bic', { role: 'radiogroup', 'aria-label': t('pen.label'), style: `--c:${K[cur][1]}` }, h('i.tip'), h('i.cone'), h('i.grip'), h('div.top', LANGS.map(l => h('button', { type: 'button', role: 'radio', 'aria-checked': String(l === cur), 'aria-label': LANG_NAMES[l], title: LANG_NAMES[l], style: `--k:${K[l][1]}`, onclick: () => changeLang(l) }, h('span', K[l][0]))))));
}
function changeLang(l) { beep('click'); setLang(l); S.lang = l; S.penNote = false; save(); $('note').hidden = true; nav(); pen(); tunnelBar(); app.onLang?.(l); }
function theme() { if (S.theme) document.documentElement.dataset.theme = S.theme; else if (native || !window.claude) delete document.documentElement.dataset.theme; }

function render(opts = {}) {
  leave(); app.keys = app.onLang = app.onCaps = null; leave = () => {}; view.scrollTop = 0; $('note').hidden = !(S.penNote && route === 'home');
  const [r, id, step] = route.split(':');
  if (r === 'lesson') { const l = [...LESSONS, ...S.lessons].find(x => x.id === id) || live, v = lessonView(view, l, { app, step: +step || 0, pop, ...opts }); leave = () => v.destroy(); }
  else leave = ({ home: homeView, cards: cardsView, taxi: taxiView, tips: tipsView, plan: planView, slate: slateView, set: settingsView }[r] || homeView)(view, app);
  nav();
}

// --- tunnel mode ---
let tun = null;
function tunnelDialog() {
  let min = 25, snd = ''; const body = h('div');
  const d = dialog(body), draw = () => put(body, h('h2', t('u.title')), h('p.soft', t(native ? 'u.sub' : 'u.subweb')), h('div.seg', { style: 'margin:16px 0' }, [15, 25, 45, 60].map(m => btn(t('u.min', { n: m }), () => { min = m; draw(); }, 'btn', { 'aria-pressed': String(m === min) }))), h('b', t('u.snd')), h('div.seg', { style: 'margin:8px 0 20px' }, [['', 'u.s0'], ['rain', 'u.s1'], ['sea', 'u.s2'], ['brown', 'u.s3']].map(([k, s]) => btn(t(s), () => { snd = k; ambience(k); draw(); }, 'btn', { 'aria-pressed': String(k === snd) }))), h('div.row', btn(t('u.go'), () => { tun = { end: Date.now() + min * 6e4, min, snd }; d.close(); enter(); }, 'btn.red'), btn(t('no'), () => d.close())));
  d.addEventListener('close', () => { if (!tun) ambience(''); }); draw();
}
function enter() { ambience(tun.snd); if (native) native.tunnel(true); else document.documentElement.requestFullscreen?.().catch(() => {}); document.body.classList.add('tunnel'); tun.iv = setInterval(tunnelBar, 500); tunnelBar(); }
function exit(done) { if (!tun) return; clearInterval(tun.iv); ambience(''); if (done) { gain(tun.min); beep('end'); toast(t('u.done'), 9000); } tun = null; document.body.classList.remove('tunnel'); $('tunnel').hidden = true; if (native) native.tunnel(false); else if (document.fullscreenElement) document.exitFullscreen(); nav(); }
function tunnelBar() {
  if (!tun) return; const left = Math.max(0, tun.end - Date.now()), s = Math.ceil(left / 1000), bar = $('tunnel'); if (!left) return exit(true);
  if (bar.hidden || bar.dataset.l !== getLang()) { bar.hidden = false; bar.dataset.l = getLang(); put(bar, h('b'), h('progress', { max: 1, value: '0', 'aria-label': t('home.tunnel') }), ...NAV.slice(0, 6).map(([k, ic]) => ib(ic, '', { title: t('nav.' + k), 'aria-label': t('nav.' + k), onclick: () => app.go(k) }, 'btn')), btn(t('u.exit'), () => exit(false))); }
  bar.firstChild.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; bar.children[1].value = 1 - left / (tun.min * 6e4);
}
let esc = 0;
addEventListener('keyup', e => { if (e.key === 'Escape') { clearTimeout(esc); esc = 0; } });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && tun && !esc) esc = setTimeout(() => exit(false), 2000);
  if (document.querySelector('dialog[open]') || (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !['range', 'checkbox'].includes(e.target.type))) return;
  if (e.key === ' ' && e.target.tagName === 'BUTTON' && !e.target.closest('.play')) return;
  if (app.keys?.(e)) e.preventDefault();
});
native?.onTunnel(on => { if (!on && tun) exit(false); });
native?.onSnip(url => { if (route !== 'home') app.go('home'); setDraft('', [{ type: 'image/png', name: '', dataUrl: url }]); app.onLang?.(getLang()); $('topic')?.focus(); });
if (native) native.background(S.bg);

$('note').append(h('span', t('pen.note')), ib('cross', '', { 'aria-label': t('close'), onclick: () => { S.penNote = false; save(); $('note').hidden = true; } }, 'btn.quiet')); theme(); pen(); $('brand').onclick = () => app.go('home');
addEventListener('hashchange', () => { const r = fromHash(); if (r !== route) app.go(r); });
const fromHash = () => { const r = decodeURIComponent(location.hash.slice(1)); if (r.startsWith('lesson')) { const m = r.match(/^lesson[-:](ai-[a-z0-9]+|[a-z0-9]+)(?:[-:](\d+))?$/); return m ? `lesson:${m[1]}${m[2] ? ':' + m[2] : ''}` : 'home'; } return NAV.some(n => n[0] === r) ? r : 'home'; };
app.go(fromHash());
onCaps(() => app.onCaps?.());
const outside = () => { if (S.lang && S.lang !== getLang()) setLang(S.lang); theme(); pen(); nav(); if (route === 'home' ? document.activeElement?.id !== 'topic' : route === 'plan' && !/^ex-/.test(document.activeElement?.id || '')) render(); }; // progress arrived from another window or device
initPlatform({ onRows: rows => startSync(rows, outside) });
if (window.claude?.hot?.ready) { window.claude.hot.snapshot(() => ({ d: getDraft() })); window.claude.hot.ready(o => { if (o?.d) { setDraft(o.d, []); if (route === 'home') render(); } }); } // a half-typed question survives a page update
onOtherWindow(() => outside());
window.addEventListener('dragover', e => e.preventDefault()); window.addEventListener('drop', e => e.preventDefault());
