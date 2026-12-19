const { app, BrowserWindow, ipcMain, Notification, globalShortcut } = require('electron');
const path = require('path');

let mainWindow = null;

// Crisp rendering tweaks for sharp typography on Windows DPI displays
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
app.commandLine.appendSwitch('high-dpi-support', '1');

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 840,
    minWidth: 900,
    minHeight: 620,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#0e1015',
    title: 'MEMORA — هوشمندسازی یادگیری',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'app', 'index.html'));

  mainWindow.once('ready-to-show', () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Native Windows notification bridge
ipcMain.handle('memora:notify', (_event, payload) => {
  try {
    if (!Notification.isSupported()) {
      return { ok: false, reason: 'unsupported' };
    }
    const title = String((payload && payload.title) || 'MEMORA');
    const body = String((payload && payload.body) || '');
    const notif = new Notification({ title, body, silent: false });
    notif.on('click', () => {
      if (mainWindow) {
        if (mainWindow.isMinimized()) mainWindow.restore();
        mainWindow.show();
        mainWindow.focus();
      }
    });
    notif.show();
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err && err.message ? err.message : 'error' };
  }
});

// Safe single-instance lock
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    if (process.platform === 'win32') {
      app.setAppUserModelId('com.memora.desktop');
    }

    createMainWindow();

    // Quick-focus global shortcut: Ctrl+Alt+Space
    try {
      globalShortcut.register('CommandOrControl+Alt+Space', () => {
        if (!mainWindow) {
          createMainWindow();
          return;
        }
        if (mainWindow.isVisible() && mainWindow.isFocused()) {
          mainWindow.minimize();
        } else {
          if (mainWindow.isMinimized()) mainWindow.restore();
          mainWindow.show();
          mainWindow.focus();
        }
      });
    } catch (_err) {
      // Ignore shortcut conflict silently
    }

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
    });
  });

  app.on('will-quit', () => {
    globalShortcut.unregisterAll();
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
