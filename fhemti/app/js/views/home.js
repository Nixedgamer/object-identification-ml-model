import { h, put, ib, btn, icon, toast, subj, COVER, SUBJ_ICON, confirmBox } from '../ui.js';
import { t, getLang, dateStr } from '../i18n.js';
import { L } from '../format.js';
import { S, save, due, level, streak, todayTasks } from '../store.js';
import { native, caps } from '../platform.js';
import { LESSONS } from '../lessons/index.js';
import { Player } from '../player.js';

const IDEAS = { fr: ['La mitose', 'Les suites géométriques', 'La Première Guerre mondiale', 'Le conditionnel en anglais'], en: ['Mitosis', 'Geometric sequences', 'World War I', 'Conditionals in English'], da: ['La mitose', 'Les suites géométriques', 'L-7erb l-3alamiya l-lewla', 'Le conditionnel f l\'anglais'], ar: ['الانقسام الخلوي', 'المتتاليات الهندسية', 'الحرب العالمية الأولى', 'الشرط فالإنجليزية'] };
let draft = '', files = [];
export const setDraft = (d, f) => { draft = d; files = f; };
export const getDraft = () => draft;

export function homeView(host, app) {
  let player = null; const pick = LESSONS[new Date().getDate() % 3];
  const readFile = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
  async function shrink(url) { const im = new Image(); im.src = url; await im.decode(); const k = Math.min(1, 1800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.88); }
  async function add(list) {
    for (const f of [...list].slice(0, 4)) { try {
      if (f.type.startsWith('image/')) files.push({ type: 'image/jpeg', name: f.name, dataUrl: await shrink(await readFile(f)) });
      else if (f.type === 'application/pdf') { if (!caps.pdf) { toast(t('a.pdfweb'), 5000); continue; } if (f.size > 20e6) { toast('PDF > 20 Mo'); continue; } files.push({ type: f.type, name: f.name, dataUrl: await readFile(f) }); }
      else if (f.type.startsWith('text/')) draft = (draft ? draft + '\n' : '') + (await f.text()).slice(0, 30000);
    } catch { toast(f.name + ' ?'); } }
    draw();
  }
  function draw() {
    const l = getLang(), lv = level(), n = due().length, tk = todayTasks().length, st = streak();
    const ta = h('textarea', { id: 'topic', 'aria-label': t('home.q'), placeholder: t('home.ph'), oninput: e => { draft = e.target.value; }, onkeydown: e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } }, onpaste: e => { if (e.clipboardData.files.length) { e.preventDefault(); add(e.clipboardData.files); } } }); ta.value = draft;
    const file = h('input', { type: 'file', id: 'file', accept: caps.pdf || !caps.ai ? 'image/*,.pdf,.txt,.md' : 'image/*,.txt,.md', multiple: true, hidden: true, onchange: e => add(e.target.files) });
    const go = () => { const topic = draft.trim() || (files.length ? t('a.shot') : ''); if (!topic) { ta.focus(); return; } if (!caps.ai) { toast(t(native ? 'a.need' : 'a.needweb'), 6000); if (native) app.go('set'); return; } const f = files; files = []; draft = ''; app.ask(topic, f); };
    const frame = h('div'), cap = h('div.cap');
    const prev = h('button.preview', { type: 'button', onclick: () => app.go('lesson:' + pick.id) }, frame, cap);
    const book = x => { const d = S.done[x.id], total = x.steps.filter(s => !s.extra).length, seen = Object.keys(d?.steps || {}).length; const b = h('button.book', { type: 'button', style: `--k:${COVER[x.subject] || COVER.autre}`, onclick: () => app.go('lesson:' + x.id) }, h('div.lab', h('small', subj(x.subject, l)), h('b', L(x.title, l))));
      b.insertAdjacentHTML('beforeend', icon(SUBJ_ICON[x.subject] || 'star')); b.append(h('div.done', d?.best != null ? t('home.done', { s: d.best + ' %' }) : seen ? `${Math.min(seen, total)} / ${total}` : t('home.none')));
      if (!x.ai) return b; return h('div', { style: 'position:relative' }, b, ib('trash', '', { 'aria-label': t('p.del'), onclick: () => confirmBox(L(x.title, l) + ' ?', () => { S.lessons = S.lessons.filter(q => q !== x); for (const k in S.cards) if (k.startsWith(x.id + ':')) delete S.cards[k]; save(); draw(); app.badge(); }) }, 'del')); };
    player?.destroy();
    put(host, 
      h('section.hero.seyes', { ondragover: e => e.preventDefault(), ondrop: e => { e.preventDefault(); add(e.dataTransfer.files); } },
        h('div', h('span.date.cursive', dateStr()), h('h1', S.name ? t('home.hi', { n: S.name }) : t('home.q')),
          h('div.ask', ta, files.map((f, i) => h('span.att', f.type.startsWith('image') ? h('img', { src: f.dataUrl, alt: '' }) : null, h('span', f.name || 'image'), ib('cross', '', { 'aria-label': t('close'), onclick: () => { files.splice(i, 1); draw(); } }, ''))),
            h('div.row', btn(t('home.go'), go, 'btn.red'), file, (!caps.ai || caps.images) && ib('clip', t(native ? 'home.file' : 'home.fileweb'), { onclick: () => file.click() }), native && ib('camera', t('home.snip'), { onclick: () => native.snip() })),
            h('div.chips', IDEAS[l].map(x => h('button', { type: 'button', onclick: () => { draft = x; draw(); host.querySelector('#topic').focus(); } }, x))))),
        prev),
      h('section.today', h('div', h('div', h('b', String(n)), t('home.due')), h('div', h('b', String(st)), t('home.streak')), h('div', h('b', lv.name), `${S.xp}${lv.next ? ' / ' + lv.next : ''} XP`), h('div.row', n > 0 ? btn(t('home.go2'), () => app.go('cards')) : tk > 0 ? btn(`${tk} ${t('home.tasks')}`, () => app.go('plan')) : null, ib('tunnel', t('home.tunnel'), { onclick: () => app.tunnel() })))),
      h('div.wrap', { style: 'padding-top:0' },
        S.lessons.length > 0 && [h('div.sec', h('h2', t('home.mine'))), h('div.shelf', [...S.lessons].reverse().map(book))],
        h('div.sec', h('h2', t('home.shelf')), h('span.soft', t('home.shelfsub'))), h('div.shelf', LESSONS.map(book)),
        caps.install === 'available' && h('div', { style: 'margin-top:36px' }, ib('computer', t('g.install'), { onclick: app.install }, 'btn.main'))));
    put(cap, h('span', L(pick.title, l)), h('b', { style: 'color:var(--red)' }, t('home.preview')));
    player = new Player(frame, null, { lang: l, silent: true, loop: true }); player.open(pick, 2);
  }
  app.onLang = draw; app.onCaps = () => { if (document.activeElement?.id !== 'topic') draw(); };
  draw(); return () => { player?.destroy(); app.onLang = app.onCaps = null; };
}
