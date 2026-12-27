const { contextBridge, ipcRenderer } = require('electron');
const on = ch => f => { const h = (_, ...a) => f(...a); ipcRenderer.on(ch, h); return () => ipcRenderer.off(ch, h); };
contextBridge.exposeInMainWorld('fhemti', {
  platform: process.platform,
  ai: {
    status: () => ipcRenderer.invoke('ai:status'), setKey: k => ipcRenderer.invoke('ai:key', k),
    ask: o => ipcRenderer.invoke('ai:ask', o), cancel: id => ipcRenderer.send('ai:cancel', id), onText: on('ai:text'),
  },
  tunnel: v => ipcRenderer.invoke('tunnel', v), onTunnel: on('tunnel'),
  fullscreen: () => ipcRenderer.invoke('fullscreen'),
  popout: (hash, state) => ipcRenderer.invoke('popout', hash, state), pin: v => ipcRenderer.invoke('pin', v),
  videos: q => ipcRenderer.invoke('videos', q),
  snip: () => ipcRenderer.invoke('snip'), onSnip: on('snip'),
  overlay: () => ipcRenderer.invoke('overlay'),
  pdf: name => ipcRenderer.invoke('pdf', name),
  background: v => ipcRenderer.invoke('background', v), shortcuts: () => ipcRenderer.invoke('shortcuts'),
});
