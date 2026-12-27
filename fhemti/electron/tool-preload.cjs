const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('tool', { done: d => ipcRenderer.send('tool:done', d), onShot: f => ipcRenderer.on('shot', (_, u) => f(u)) });
