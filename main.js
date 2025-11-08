const { app, BrowserWindow } = require("electron");

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js");
}

function createWindow() {
  const win = new BrowserWindow({
    width: 300,
    height: 400,
    transparent: true, // прозрачное окно ✨
    frame: false, // без рамки
    alwaysOnTop: true, // поверх всех окон 💫
    hasShadow: false,
    resizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile("index.html");

  // Игнорировать клики мыши — если нужно, можно отключить
  win.setIgnoreMouseEvents(false);
}

app.whenReady().then(createWindow);
