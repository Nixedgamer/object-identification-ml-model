// Fhemti desktop shell: windows, tunnel mode, screen capture, screen pen, and the AI connection.
const { app, BrowserWindow, protocol, net, ipcMain, globalShortcut, desktopCapturer, screen, shell, safeStorage, powerSaveBlocker, dialog, Tray, Menu, nativeImage, session } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const Anthropic = require('@anthropic-ai/sdk').default;

const APP = path.join(__dirname, '..', 'app'), ICON = path.join(__dirname, 'icon.png');
protocol.registerSchemesAsPrivileged([{ scheme: 'fhemti', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
let win = null, tool = null, tray = null, background = false, quitting = false, tunnel = null;
const ours = e => { const u = e.senderFrame?.url || ''; return u.startsWith('fhemti://app/'); };
const handle = (ch, f) => ipcMain.handle(ch, (e, ...a) => { if (!ours(e)) throw new Error('denied'); return f(e, ...a); });

function harden(w) {
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('fhemti://app/')) e.preventDefault(); });
}
const prefs = { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false };
function createWindow() {
  win = new BrowserWindow({ width: 1320, height: 860, minWidth: 420, minHeight: 560, backgroundColor: '#1c3fa8', icon: ICON, autoHideMenuBar: true, title: 'Fhemti', webPreferences: { ...prefs, backgroundThrottling: false } });
  harden(win); win.loadURL('fhemti://app/index.html');
  win.on('close', e => { if (tunnel && !quitting) { e.preventDefault(); return; } if (background && !quitting) { e.preventDefault(); win.hide(); makeTray(); } });
  win.on('closed', () => { win = null; });
  win.on('blur', () => { if (tunnel && !tool) setTimeout(() => { if (tunnel && win && !win.isFocused() && !BrowserWindow.getFocusedWindow()) { win.moveTop(); win.focus(); } }, 250); });
}
function show() { if (!win) createWindow(); if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
function makeTray() {
  if (tray) return; tray = new Tray(nativeImage.createFromPath(ICON).resize({ width: 22, height: 22 })); tray.setToolTip('Fhemti');
  tray.setContextMenu(Menu.buildFromTemplate([{ label: 'Fhemti', click: show }, { label: 'Expliquer mon écran', click: snip }, { label: "Dessiner sur l'écran", click: overlay }, { type: 'separator' }, { label: 'Quitter', click: () => { quitting = true; app.quit(); } }]));
  tray.on('click', show);
}

// --- tunnel mode: one full-screen window in front of everything, always possible to leave ---
handle('tunnel', (_, on) => setTunnel(on));
function setTunnel(on) {
  if (!win) return false;
  if (on && !tunnel) { tunnel = { blocker: powerSaveBlocker.start('prevent-display-sleep') }; win.setAlwaysOnTop(true, 'screen-saver'); win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true }); win.setKiosk(true); win.focus(); }
  else if (!on && tunnel) { powerSaveBlocker.stop(tunnel.blocker); tunnel = null; win.setKiosk(false); win.setAlwaysOnTop(false); win.setVisibleOnAllWorkspaces(false); }
  win.webContents.send('tunnel', !!tunnel); return !!tunnel;
}
handle('fullscreen', e => { const w = BrowserWindow.fromWebContents(e.sender); if (!tunnel) w.setFullScreen(!w.isFullScreen()); });

// --- extra windows ---
handle('popout', (_, hash) => {
  const w = new BrowserWindow({ width: 980, height: 760, minWidth: 420, minHeight: 420, backgroundColor: '#fdfdfc', icon: ICON, autoHideMenuBar: true, title: 'Fhemti', webPreferences: prefs });
  harden(w); w.setAlwaysOnTop(true, 'floating'); w.loadURL('fhemti://app/index.html?pop=1#' + String(hash).replace(/[^\w:.-]/g, ''));
});
handle('pin', (e, v) => BrowserWindow.fromWebContents(e.sender).setAlwaysOnTop(!!v, 'floating'));
handle('videos', (_, q) => {
  const w = new BrowserWindow({ width: 1100, height: 760, backgroundColor: '#fff', icon: ICON, autoHideMenuBar: true, title: 'Fhemti · vidéos', webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, partition: 'persist:videos' } });
  const okHost = u => { try { return /(^|\.)(youtube\.com|youtu\.be|google\.com|google\.co\.ma)$/.test(new URL(u).hostname); } catch { return false; } };
  w.webContents.setWindowOpenHandler(({ url }) => { if (okHost(url)) w.loadURL(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!okHost(url)) e.preventDefault(); });
  w.loadURL('https://www.youtube.com/results?search_query=' + encodeURIComponent(String(q).slice(0, 200))).catch(() => {});
});

// --- screen capture and screen pen ---
function toolWindow(file, display, extra) {
  const b = display.bounds;
  const w = new BrowserWindow({ x: b.x, y: b.y, width: b.width, height: b.height, frame: false, resizable: false, movable: false, skipTaskbar: true, hasShadow: false, show: false, enableLargerThanScreen: true, ...extra, webPreferences: { preload: path.join(__dirname, 'tool-preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false } });
  w.setAlwaysOnTop(true, 'screen-saver'); w.loadFile(path.join(__dirname, file)); w.on('closed', () => { if (tool === w) tool = null; }); return w;
}
async function snip() {
  if (tool) return; const d = screen.getDisplayNearestPoint(screen.getCursorScreenPoint()), wasVisible = win?.isVisible() && !win.isMinimized() && !tunnel;
  if (wasVisible) { win.minimize(); await new Promise(r => setTimeout(r, 350)); }
  const srcs = await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: Math.round(d.size.width * d.scaleFactor), height: Math.round(d.size.height * d.scaleFactor) } }).catch(() => []);
  const src = srcs.find(s => s.display_id === String(d.id)) || srcs[0];
  if (!src || src.thumbnail.isEmpty()) { show(); return; }
  tool = toolWindow('snip.html', d); const w = tool, url = src.thumbnail.toDataURL();
  w.webContents.once('did-finish-load', () => { w.webContents.send('shot', url); w.show(); w.focus(); });
  ipcMain.removeAllListeners('tool:done');
  ipcMain.once('tool:done', (e, data) => { if (e.sender !== w.webContents) return; w.close(); tool = null; if (data || wasVisible) show(); if (typeof data === 'string' && data.startsWith('data:image/png;base64,')) { const send = () => win.webContents.send('snip', data); win.webContents.isLoading() ? win.webContents.once('did-finish-load', () => setTimeout(send, 600)) : send(); } });
}
function overlay() {
  if (tool) return; tool = toolWindow('overlay.html', screen.getDisplayNearestPoint(screen.getCursorScreenPoint()), { transparent: true, backgroundColor: '#00000000' });
  const w = tool; w.once('ready-to-show', () => { w.show(); w.focus(); });
  ipcMain.removeAllListeners('tool:done'); ipcMain.once('tool:done', e => { if (e.sender === w.webContents) w.close(); });
}
handle('snip', snip); handle('overlay', overlay);
const KEYS = { snip: 'Control+Alt+E', overlay: 'Control+Alt+D', open: 'Control+Alt+F' }, bound = {};
handle('shortcuts', () => Object.fromEntries(Object.entries(KEYS).map(([k, v]) => [k, bound[k] ? v.replace('Control', 'Ctrl').replaceAll('+', ' + ') : null])));
handle('background', (_, v) => { background = !!v; if (!v && tray) { tray.destroy(); tray = null; } });
handle('pdf', async (e, name) => {
  const w = BrowserWindow.fromWebContents(e.sender), r = await dialog.showSaveDialog(w, { defaultPath: String(name).replace(/[\\/:*?"<>|]/g, '-') + '.pdf', filters: [{ name: 'PDF', extensions: ['pdf'] }] });
  if (r.canceled || !r.filePath) return false;
  w.setBackgroundColor('#ffffff'); // otherwise the window colour prints as a frame
  fs.writeFileSync(r.filePath, await w.webContents.printToPDF({ printBackground: true, pageSize: 'A4', margins: { top: 0.4, bottom: 0.4, left: 0.4, right: 0.4 } })); shell.openPath(r.filePath); return true;
});

// --- AI teacher. The key never reaches the page: it is encrypted on disk and used only here. ---
const keyFile = () => path.join(app.getPath('userData'), 'key.bin');
let key = null;
function readKey() { try { const b = fs.readFileSync(keyFile()); key = safeStorage.decryptString(b); } catch { key = null; } return key; }
const envReady = () => !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE);
handle('ai:status', () => ({ ready: !!(key || envReady()), hint: key ? '…' + key.slice(-4) : envReady() ? 'ENV' : '' }));
handle('ai:key', (_, k) => {
  k = String(k || '').trim(); if (!k) { key = null; fs.rmSync(keyFile(), { force: true }); return { ok: true }; }
  key = k; if (!safeStorage.isEncryptionAvailable()) return { ok: true, session: true }; // no OS keychain: keep it for this session only
  fs.writeFileSync(keyFile(), safeStorage.encryptString(k), { mode: 0o600 }); return { ok: true };
});
const MODELS = ['claude-opus-5-6', 'claude-sonnet-5-6', 'claude-haiku-5-5'], running = new Map();
ipcMain.on('ai:cancel', (e, id) => { if (ours(e)) running.get(id)?.abort(); });
handle('ai:ask', async (e, o) => {
  const model = MODELS.includes(o.model) ? o.model : MODELS[0], effort = ['low', 'medium', 'high'].includes(o.effort) ? o.effort : 'medium';
  const content = (o.files || []).map(f => f.type === 'application/pdf'
    ? { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: f.data } }
    : { type: 'image', source: { type: 'base64', media_type: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(f.type) ? f.type : 'image/png', data: f.data } });
  content.push({ type: 'text', text: String(o.user) });
  let text = '', last = 0;
  try {
    const client = key ? new Anthropic({ apiKey: key }) : new Anthropic();
    const params = { model, max_tokens: 32000, thinking: { type: 'adaptive' }, output_config: { effort }, system: [{ type: 'text', text: String(o.system), cache_control: { type: 'ephemeral' } }], messages: [{ role: 'user', content }] };
    if (!model.includes('haiku')) Object.assign(params, { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
    const stream = client.beta.messages.stream(params); running.set(o.id, stream.controller);
    stream.on('text', d => { text += d; if (Date.now() - last > 60) { last = Date.now(); if (!e.sender.isDestroyed()) e.sender.send('ai:text', o.id, text); } });
    const msg = await stream.finalMessage();
    if (msg.stop_reason === 'refusal') return { error: 'refusal', code: 'refuse' };
    return { text: msg.content.filter(b => b.type === 'text').map(b => b.text).join('') };
  } catch (err) {
    if (err instanceof Anthropic.APIUserAbortError) return { error: 'aborted', code: 'abort' };
    if (err instanceof Anthropic.AuthenticationError) return { error: err.message, code: 'badkey' };
    if (err instanceof Anthropic.PermissionDeniedError) return { error: err.message, code: 'credit' };
    if (err instanceof Anthropic.RateLimitError) return { error: err.message, code: 'rate' };
    if (err instanceof Anthropic.APIConnectionError) return { error: err.message, code: 'net' };
    if (err instanceof Anthropic.APIError) return { error: err.message, code: err.status === 402 || err.type === 'billing_error' || /credit balance/i.test(err.message) ? 'credit' : 'error' };
    return { error: String(err.message || err), code: 'error' };
  } finally { running.delete(o.id); }
});

app.whenReady().then(() => {
  protocol.handle('fhemti', req => {
    const p = path.normalize(path.join(APP, decodeURIComponent(new URL(req.url).pathname)));
    return p.startsWith(APP + path.sep) ? net.fetch(pathToFileURL(p).toString()) : new Response('', { status: 404 });
  });
  session.defaultSession.setPermissionRequestHandler((_, perm, cb) => cb(perm === 'fullscreen'));
  Menu.setApplicationMenu(process.platform === 'darwin' ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { role: 'windowMenu' }]) : null);
  readKey(); createWindow();
  for (const [k, f] of [['snip', snip], ['overlay', overlay], ['open', show]]) bound[k] = globalShortcut.register(KEYS[k], f);
  app.on('activate', show);
});
app.on('second-instance', show);
app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('will-quit', () => globalShortcut.unregisterAll());
