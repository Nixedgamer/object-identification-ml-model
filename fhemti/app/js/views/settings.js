import { h, put, btn, ib, toast, confirmBox } from '../ui.js';
import { t, getLang, LANG_NAMES } from '../i18n.js';
import { S, save, reset } from '../store.js';
import { native, caps, voiceInfo, refreshAI } from '../platform.js';
export function settingsView(host, app) {
  let keys = null;
  const seg = (opts, cur, set) => h('div.seg', opts.map(([v, s]) => btn(s, () => { set(v); save(); draw(); }, 'btn', { 'aria-pressed': String(v === cur) })));
  const chk = (id, label, v, set) => h('label.chk', h('input', { type: 'checkbox', id, checked: v, onchange: e => { set(e.target.checked); save(); } }), h('span', label));
  function draw() {
    const vi = voiceInfo(), inp = h('input', { type: 'password', id: 'apikey', autocomplete: 'off', placeholder: 'sk-ant-…', 'aria-label': 'API key' });
    const saveKey = async () => { const v = inp.value.trim(); if (!v) return; const r = await native.ai.setKey(v); await refreshAI(); toast(t(r.session ? 'g.keytmp' : 'g.haskey'), r.session ? 7000 : 3200); draw(); };
    put(host, h('div.wrap', h('div.set',
      h('section', h('label.f', t('g.name'), h('input', { id: 'name', value: S.name, autocomplete: 'given-name', style: 'max-width:320px', oninput: e => { S.name = e.target.value.trim(); save(); } })), h('b', t('g.level')), seg([['college', t('g.lv1')], ['lycee', t('g.lv2')], ['fac', t('g.lv3')]], S.level, v => { S.level = v; })),
      h('section', h('h2', t('g.ai')), native ? [h('p.soft', t('g.aihint')), caps.ai && h('p', h('b', { style: 'color:var(--green)' }, t('g.haskey')), '  ' + (caps.keyHint || '')), h('form.row', { onsubmit: e => { e.preventDefault(); saveKey(); } }, h('div', { style: 'flex:1 1 280px' }, inp), h('button.btn.main', t('g.save')), caps.ai && caps.keyHint !== 'ENV' && btn(t('g.delkey'), async () => { await native.ai.setKey(''); await refreshAI(); draw(); })),
        h('b', t('g.model')), seg([['claude-opus-5-6', t('g.m0')], ['claude-sonnet-5-6', t('g.m1')], ['claude-haiku-5-5', t('g.m2')]], S.model, v => { S.model = v; })] : h('p', caps.ai ? '✓ Claude' : t('a.needweb'))),
      h('section', h('h2', t('g.voice')), chk('voice', t('g.voiceon'), S.voice, v => { S.voice = v; }), !vi.any ? h('p.why', t('g.novoice')) : !vi.ar ? h('p.why', t('g.noar')) : null,
        h('b', t('g.sub')), h('p.soft', t('g.subhint')), seg([['', t('g.off')], ...Object.entries(LANG_NAMES)], S.sub, v => { S.sub = v; })),
      h('section', h('h2', t('g.theme')), seg([['', t('g.th0')], ['light', t('g.th1')], ['dark', t('g.th2')]], S.theme, v => { S.theme = v; app.theme(); })),
      native && h('section', h('h2', t('g.keys')), ...[['snip', 'g.k1'], ['overlay', 'g.k2'], ['open', 'g.k3']].map(([k, s]) => h('div.row', { style: 'flex-wrap:nowrap' }, h('kbd.k', keys?.[k] || '—'), h('span', t(s)))), chk('bg', t('g.bg'), S.bg, v => { S.bg = v; native.background(v); })),
      h('div', ib('trash', t('g.reset'), { onclick: () => confirmBox(t('g.sure'), () => { reset(); app.badge(); draw(); }) }, 'btn.quiet')))));
  }
  native?.shortcuts().then(k => { keys = k; draw(); }); draw(); app.onLang = app.onCaps = () => { if (document.activeElement?.id !== 'apikey') draw(); };
  return () => { app.onLang = app.onCaps = null; };
}
