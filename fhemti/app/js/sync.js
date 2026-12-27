// Web edition: progress follows the student to their other devices. Rows are private to them:
// "progress" holds everything except the AI lessons, and each AI lesson has its own row ("lesson-<id>").
// Rows carry the "epoch": the time of the student's last reset. Lessons from before it are removed, not brought back.
import { S, absorb, canon, setMirror } from './store.js';
const core = () => { const { lessons, ...rest } = S; return canon(rest); };
const MAX = 240000; // a row holds 256 KB
export function startSync(rows, onChange, wait = 1500) {
  const seen = new Map(), era = new Map(); let ready = false, off = false, timer = 0, busy = null;
  const mine = () => new Map([['progress', core()], ...S.lessons.filter(l => !l.streaming).map(l => ['lesson-' + l.id, canon(l)])]);
  async function push() {
    if (busy) return busy;
    busy = (async () => {
      const now = mine();
      for (const [id, json] of now) if (json !== seen.get(id) && json.length < MAX) { await rows.doc(id).set({ json, epoch: S.epoch || 0 }); seen.set(id, json); era.set(id, S.epoch || 0); }
      for (const id of [...seen.keys()]) if (id.startsWith('lesson-') && !now.has(id) && (S.gone.includes(id.slice(7)) || (era.get(id) || 0) < (S.epoch || 0))) { await rows.doc(id).delete(); seen.delete(id); }
    })().catch(e => { if (!['resource_exhausted', 'unavailable'].includes(e?.code)) off = true; }).finally(() => { busy = null; }); // not allowed to save here: stay on this device
    await busy; if (!off && [...mine()].some(([id, json]) => json !== seen.get(id) && json.length < MAX)) later(wait * 6);
  }
  const later = ms => { if (off || !ready) return; clearTimeout(timer); timer = setTimeout(push, ms); };
  setMirror(() => later(wait));
  return rows.onSnapshot(snap => {
    if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return; // wait for what is really stored
    const o = { lessons: [] }, got = []; let fresh = false;
    for (const d of snap.docs) { const { json, epoch = 0 } = d.data() || {}; if (typeof json !== 'string') continue; if (json !== seen.get(d.id)) { fresh = true; seen.set(d.id, json); } era.set(d.id, epoch); try { const v = JSON.parse(json); d.id === 'progress' ? Object.assign(o, v) : got.push([epoch, v]); } catch { /* unreadable row */ } }
    if (!('epoch' in o)) o.epoch = S.epoch; o.lessons = got.filter(([e]) => e === (o.epoch || 0)).map(([, v]) => v);
    ready = true; if (fresh && absorb(o) && onChange) onChange(); later(wait);
  }, () => { off = true; });
}
