// Renders build/icon.html into the icon formats each system wants. Needs Playwright; run only when the drawing changes.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch(), out = path.join(__dirname, '..', 'electron'), png = {};
  for (const s of [256, 512, 1024]) { const p = await b.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 }); await p.goto('file://' + path.join(__dirname, 'icon.html')); await p.evaluate(async s => { await document.fonts.load('40px E'); const v = document.querySelector('svg'); v.setAttribute('width', s); v.setAttribute('height', s); }, s); png[s] = await p.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: s, height: s } }); }
  await b.close(); fs.writeFileSync(path.join(out, 'icon.png'), png[512]);
  const h = Buffer.alloc(22); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png[256].length, 14); h.writeUInt32LE(22, 18); fs.writeFileSync(path.join(out, 'icon.ico'), Buffer.concat([h, png[256]]));
  const chunk = (t, d) => { const c = Buffer.alloc(8); c.write(t, 0, 'latin1'); c.writeUInt32BE(d.length + 8, 4); return Buffer.concat([c, d]); }; fs.writeFileSync(path.join(out, 'icon.icns'), chunk('icns', Buffer.concat([chunk('ic08', png[256]), chunk('ic09', png[512]), chunk('ic10', png[1024])])));
})();
