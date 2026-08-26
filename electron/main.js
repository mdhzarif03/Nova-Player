const { app, BrowserWindow, dialog, ipcMain } = require("electron");

const path = require("path");
const fs = require("fs");

let mainWindow;

const isDev = !app.isPackaged;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,

    minWidth: 1050,
    minHeight: 650,

    backgroundColor: "#09090b",

    title: "Nova",

    titleBarStyle: "hidden",

    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev) {
    mainWindow.loadURL("http://localhost:5173");
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

/*
|--------------------------------------------------------------------------
| File picker
|--------------------------------------------------------------------------
*/

ipcMain.handle("dialog:openFile", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: "Open Media",

    properties: ["openFile"],

    filters: [
      {
        name: "Media Files",

        extensions: [
          "mp4",
          "mkv",
          "webm",
          "avi",
          "mov",
          "m4v",
          "wmv",
          "flv",

          "mp3",
          "wav",
          "flac",
          "aac",
          "ogg",
          "m4a",
        ],
      },

      {
        name: "All Files",
        extensions: ["*"],
      },
    ],
  });

  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }

  return result.filePaths[0];
});

/*
|--------------------------------------------------------------------------
| Folder picker
|--------------------------------------------------------------------------
*/

ipcMain.handle("dialog:openFolder", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: "Open Media Folder",

    properties: ["openDirectory"],
  });

  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }

  return result.filePaths[0];
});

/*
|--------------------------------------------------------------------------
| Read media folder
|--------------------------------------------------------------------------
*/

ipcMain.handle("media:readFolder", async (_, folderPath) => {
  const supportedExtensions = new Set([
    ".mp4",
    ".mkv",
    ".webm",
    ".avi",
    ".mov",
    ".m4v",
    ".wmv",
    ".flv",

    ".mp3",
    ".wav",
    ".flac",
    ".aac",
    ".ogg",
    ".m4a",
  ]);

  try {
    const entries = fs.readdirSync(folderPath, {
      withFileTypes: true,
    });

    return entries
      .filter((entry) => entry.isFile())
      .filter((entry) =>
        supportedExtensions.has(path.extname(entry.name).toLowerCase()),
      )
      .map((entry) => {
        const fullPath = path.join(folderPath, entry.name);

        return {
          name: entry.name,
          path: fullPath,
          extension: path.extname(entry.name).toLowerCase(),
        };
      });
  } catch (error) {
    console.error("Failed to read folder:", error);

    return [];
  }
});

/*
|--------------------------------------------------------------------------
| Window controls
|--------------------------------------------------------------------------
*/

ipcMain.handle("window:minimize", () => {
  mainWindow?.minimize();
});

ipcMain.handle("window:maximize", () => {
  if (!mainWindow) {
    return;
  }

  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow.maximize();
  }
});

ipcMain.handle("window:close", () => {
  mainWindow?.close();
});
