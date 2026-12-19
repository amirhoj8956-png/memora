const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('memoraAPI', {
  isElectron: true,
  platform: process.platform,
  notify: (title, body) => ipcRenderer.invoke('memora:notify', { title, body })
});
