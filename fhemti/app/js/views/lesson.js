import { h, put, ib, btn, icon, toast, errText, confirmBox } from '../ui.js';
import { t, getLang, LANG_NAMES } from '../i18n.js';
import { L } from '../format.js';
import { S, save, gain, addCards } from '../store.js';
import { native, caps, openVideos, videoUrl, beep, hush, dictate, voiceInfo } from '../platform.js';
import { Player } from '../player.js';
import { mountSim } from '../sims.js';
import * as ai from '../ai.js';
import { quizView } from './quiz.js';

export function lessonView(host, lesson, { app, step = 0, tab = 'board', pop = false } = {}) {
  let cur = null, cleanup = () => {}, player = null, asking = false, busy = null, sheetStop = null;
  const lang = getLang, title = h('h1'), tabs = h('div.tabs', { role: 'tablist' }), stage = h('div.stage');
  put(host, h('div.lesson', h('div.lhead', !pop && ib('prev', '', { onclick: () => app.go('home'), 'aria-label': t('back'), title: t('back') }, 'btn.quiet'), title, tabs), stage));
  const xp = n => { const up = gain(n); if (up) { toast(`${t('lvl')} ${up.i} · ${up.name}`); beep('end'); } };

  function head() {
    put(title, L(lesson.title, lang()));
    const list = [['board', 'l.board'], lesson.play && ['sim', 'l.sim'], lesson.quiz.length && ['quiz', 'l.quiz'], lesson.keys.length && ['teach', 'l.teach'], lesson.keys.length && ['sheet', 'l.sheet']].filter(Boolean);
    put(tabs, ...list.map(([k, s]) => h('button', { role: 'tab', type: 'button', 'aria-selected': String(cur === k), onclick: () => show(k) }, t(s))));
  }
  function show(k) { if (k === cur) return; cleanup(); cleanup = () => {}; hush(); cur = k; head(); ({ board, sim, quiz, teach, sheet })[k](); }

  // --- the board ---
  function board() {
    const frame = h('div.frame'), capsEl = h('div.caps', { 'aria-live': 'polite' }), dots = h('div.dots'), ctl = h('div.ctl'), extra = h('div');
    put(stage, h('div.play', h('div.slot', frame), capsEl, h('div', { style: 'display:grid;gap:12px' }, extra, ctl)));
    const p = player = new Player(frame, capsEl, { lang: lang(), onChange: draw, onEnd: () => { beep('ok'); ending(); } });
    p.onStepDone = i => { const s = lesson.steps[i], d = (S.done[lesson.id] ??= { steps: {} }); if (!s.extra && !d.steps[i]) { d.steps[i] = 1; xp(5); } };
    let rate = S.rate;
    function draw() {
      const n = p.count;
      put(dots, ...lesson.steps.slice(0, n).map((_, i) => h('button', { type: 'button', 'aria-label': t('l.step', { n: i + 1 }), class: i === p.i ? 'now' : i < p.i ? 'on' : '', onclick: () => p.go(i) }, h('i'))));
      const video = lesson.video && L(lesson.video, lang());
      put(ctl, 
        ib('prev', '', { onclick: () => p.go(Math.max(0, p.i - 1)), 'aria-label': t('l.prev'), title: t('l.prev') }, 'btn.round'),
        ib(p.playing ? 'pause' : 'play', '', { onclick: () => p.toggle(), 'aria-label': t(p.playing ? 'l.pause' : 'l.play'), title: t(p.playing ? 'l.pause' : 'l.play') + ' (Espace)' }, 'btn.round.main'),
        ib('next', '', { onclick: () => (p.i + 1 < n ? p.go(p.i + 1) : p.onEnd()), 'aria-label': t('l.next'), title: t('l.next') }, 'btn.round'), dots,
        btn(t('l.lost'), lost, 'btn.red', { title: '?' }),
        caps.ai && ib('chat', t('l.ask'), { 'aria-pressed': String(asking), onclick: () => { asking = !asking; draw(); if (asking) { p.toggle(false); extra.querySelector('input')?.focus(); } } }),
        ib('ear', '', { 'aria-pressed': String(S.voice), 'aria-label': t('l.voice'), title: voiceInfo().any ? t('l.voice') : t('g.novoice'), onclick: () => { S.voice = !S.voice; save(); if (p.playing) { p.vid++; p.voiceDone = true; hush(); p.voice(); } draw(); } }),
        btn(`${rate}×`, () => { rate = S.rate = { 1: 1.25, 1.25: 1.5, 1.5: 0.75, 0.75: 1 }[rate] || 1; save(); p.dur = p.dur; p.say(p.node, p.w); draw(); }, 'btn', { 'aria-label': t('l.speed'), title: t('l.speed') }),
        video && (native ? ib('video', t('l.video'), { onclick: () => { p.toggle(false); openVideos(video); } }) : h('a.btn', { href: videoUrl(video), target: '_blank', rel: 'noopener', html: icon('video') + `<span>${t('l.video')}</span>` })),
        native && !pop && !lesson.streaming && ib('window', '', { 'aria-label': t('l.pop'), title: t('l.pop'), onclick: () => { p.toggle(false); native.popout(`lesson:${lesson.id}:${p.i}`); } }),
        ib('full', '', { 'aria-label': t('l.full'), title: t('l.full'), onclick: app.fullscreen }));
      if (!asking) { if (!busy) extra.replaceChildren(); } else if (!extra.querySelector('form')) {
        const inp = h('input', { id: 'askstep', placeholder: t('l.askph'), 'aria-label': t('l.ask'), autocomplete: 'off' });
        put(extra, h('form.askline', { onsubmit: e => { e.preventDefault(); if (inp.value.trim()) { asking = false; insert(inp.value.trim()); } } }, inp, h('button.btn.main', t('l.send'))));
      }
      if (!ai.has(lesson, lang()) && caps.ai && !busy) put(extra, h('div.row', { style: 'justify-content:center' }, btn(t('l.addtr') + ' → ' + LANG_NAMES[lang()], tr)));
    }
    async function work(msg, f) { if (busy) return; busy = new AbortController(); put(extra, h('p.soft', { style: 'text-align:center' }, t(msg))); try { await f(busy.signal); } catch (e) { if (e.code !== 'abort') toast(errText(e), 5000); } busy = null; extra.replaceChildren(); if (cur === 'board') draw(); }
    const insert = q => { p.toggle(false); return work('l.think', async signal => { const i = p.i, st = await ai.moreSteps({ lesson, i, lang: lang(), question: q, signal }); lesson.steps.splice(i + 1, 0, ...st); if (lesson.steps[i + 1 + st.length]) { const nx = lesson.steps[i + 1 + st.length]; if (!nx.wipe) { let f = i; while (f > 0 && !lesson.steps[f].wipe) f--; nx.ops = [...lesson.steps.slice(f, i + 1).flatMap(s => s.ops), ...nx.ops]; nx.wipe = true; } } if (lesson.ai) save(); if (cur === 'board') p.go(i + 1); }); };
    const tr = () => work('l.trans', async signal => { await ai.translate({ lesson, to: lang(), signal }); save(); app.refresh(); });
    function lost() { beep('click'); if (p.confused()) return; if (caps.ai) insert(null); else { p.go(p.i); } }
    function ending() { put(extra, h('div.row', { style: 'justify-content:center' }, h('b', t('l.end')), btn(t('l.goquiz'), () => show('quiz'), 'btn.main'))); }
    app.keys = e => { const k = e.key; if (k === ' ') p.toggle(); else if (k === 'ArrowRight' || k === 'ArrowLeft') { const d = (k === 'ArrowRight') === (lang() !== 'ar') ? 1 : -1; if (p.i + d >= 0 && p.i + d < p.count) p.go(p.i + d); } else if (k === '?') lost(); else return false; return true; };
    app.onLang = l => { if (ai.has(lesson, l) || !caps.ai) { p.setLang(l); } else { p.setLang(l); } head(); draw(); };
    cleanup = () => { busy?.abort(); p.destroy(); player = null; app.keys = app.onLang = null; };
    p.lesson = lesson; p.open(lesson, Math.min(step, Math.max(0, p.count - 1))); step = 0;
  }
  // --- the other tabs ---
  const redrawOnLang = f => { app.onLang = () => { head(); cleanupTab(); f(); }; };
  let cleanupTab = () => {};
  function sim() { const run = () => { cleanupTab = mountSim(stage, lesson.play); }; run(); redrawOnLang(run); cleanup = () => { cleanupTab(); cleanupTab = () => {}; app.onLang = null; }; }
  function quiz() {
    cleanup = quizView(stage, { app, title: lesson.title, questions: lesson.quiz, onAnswer: ok => ok && xp(10),
      onDone: (good, all) => { const d = (S.done[lesson.id] ??= { steps: {} }); d.best = Math.max(d.best || 0, Math.round((good / all) * 100)); addCards(lesson); if (good === all) beep('end'); },
      after: restart => [h('p', { style: 'margin:14px 0' }, t('q.res')), h('div.row', btn(t('t.title'), () => show('teach'), 'btn.main'), btn(t('q.again'), restart), caps.ai && btn(t('q.more'), async e => { const b = e.target; b.disabled = true; b.textContent = '…'; try { lesson.quiz.push(...await ai.moreQuiz({ lesson, lang: lang() })); if (lesson.ai) save(); restart(); } catch (er) { toast(errText(er)); b.disabled = false; b.textContent = t('q.more'); } }))] });
  }
  function teach() {
    const ta = h('textarea', { id: 'teach', rows: 7, placeholder: t('t.ph') }), out = h('div', { style: 'margin-top:16px;white-space:pre-wrap;font-size:17px' }); let stop = null, ctrl = null;
    const check = async () => {
      const v = ta.value.trim(); if (v.length < 15) { ta.focus(); return; }
      if (caps.ai) { out.textContent = '…'; ctrl = new AbortController(); try { const r = await ai.gradeTeach({ lesson, lang: lang(), answer: v, signal: ctrl.signal, onText: x => { out.textContent = x; } }); out.textContent = r; xp(20); return; } catch (e) { if (e.code === 'abort') return; toast(errText(e)); } }
      const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), said = norm(v);
      put(out, h('b', t('t.key')), ...lesson.keys.map((k, i) => { const w = [...new Set(norm(L(k, lang())).match(/[\p{L}\d]{4,}/gu) || [])], hit = w.filter(x => said.includes(x.slice(0, 6))).length >= Math.max(1, w.length * 0.35); return h('label.chk', h('input', { type: 'checkbox', id: 'key' + i, checked: hit }), h('span', L(k, lang()))); })); xp(20);
    };
    const draw = () => { put(stage, h('div.panel', h('h2', t('t.title')), h('p.soft', { style: 'margin:6px 0 16px' }, t('t.sub')), ta, h('div.row', { style: 'margin-top:12px' }, btn(t('t.check'), check, 'btn.main'), caps.mic && ib('mic', t('t.mic'), { onclick: e => { const b = e.currentTarget, base = ta.value ? ta.value + ' ' : ''; if (stop) { stop(); stop = null; } else stop = dictate(x => { ta.value = base + x; }, on => { b.setAttribute('aria-pressed', String(on)); if (!on) stop = null; }); } })), out)); };
    draw(); app.onLang = () => { head(); ta.placeholder = t('t.ph'); draw(); }; cleanup = () => { stop?.(); ctrl?.abort(); app.onLang = null; };
  }
  function sheet() {
    const draw = () => {
      const l = lang(), txt = () => [L(lesson.title, l), '', ...lesson.keys.map(k => '• ' + L(k, l)), '', ...lesson.cards.map(c => `${L(c.f, l)}  →  ${L(c.b, l)}`)].join('\n');
      put(stage, h('div.row.noprint', { style: 'justify-content:center;padding:8px' }, native ? ib('notebook', t('f.pdf'), { onclick: () => native.pdf(L(lesson.title, l)) }) : null, btn(t('f.copy'), async () => { try { await navigator.clipboard.writeText(txt()); toast(t('f.copied')); } catch { toast(txt(), 8000); } })),
        h('article.fiche.seyes', h('h1', L(lesson.title, l)), h('h2', t('f.keys')), h('ul', lesson.keys.map(k => h('li', L(k, l)))), h('h2', t('l.board')), h('ul', lesson.steps.filter(s => !s.extra).map(s => h('li', L(s.say, l)))), h('h2', t('f.cards')), h('ul', lesson.cards.map(c => h('li', h('b', L(c.f, l)), '  ', L(c.b, l))))));
    };
    draw(); app.onLang = () => { head(); draw(); }; cleanup = () => { app.onLang = null; };
  }
  show(tab);
  return { destroy: () => cleanup(), refresh: () => { const k = cur, i = player?.i || 0; cleanup(); cur = null; step = i; show(k); }, stepReady: () => { head(); if (player) { player.onChange(); } }, get player() { return player; } };
}
