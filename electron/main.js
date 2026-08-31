const { app, BrowserWindow, dialog, ipcMain } = require("electron");

const path = require("path");
const fs = require("fs");

let mainWindow = null;

const isDev = !app.isPackaged;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,

    minWidth: 1050,
    minHeight: 650,

    backgroundColor: "#09090b",

    title: "Nova",

    frame: false,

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

/* ============================================================
   FILE DIALOG
============================================================ */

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

  if (result.canceled || !result.filePaths.length) {
    return null;
  }

  return result.filePaths[0];
});

/* ============================================================
   FOLDER DIALOG
============================================================ */

ipcMain.handle("dialog:openFolder", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: "Open Media Folder",

    properties: ["openDirectory"],
  });

  if (result.canceled || !result.filePaths.length) {
    return null;
  }

  return result.filePaths[0];
});

/* ============================================================
   READ FOLDER
============================================================ */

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

        const stats = fs.statSync(fullPath);

        return {
          name: entry.name,

          path: fullPath,

          extension: path.extname(entry.name).toLowerCase(),

          size: stats.size,

          modified: stats.mtimeMs,
        };
      })

      .sort((a, b) =>
        a.name.localeCompare(b.name, undefined, {
          numeric: true,
          sensitivity: "base",
        }),
      );
  } catch (error) {
    console.error("Folder read failed:", error);

    return [];
  }
});

/* ============================================================
   FILE INFORMATION
============================================================ */

ipcMain.handle("media:getInfo", async (_, filePath) => {
  try {
    const stats = fs.statSync(filePath);

    return {
      name: path.basename(filePath),

      path: filePath,

      extension: path.extname(filePath).toLowerCase(),

      size: stats.size,

      created: stats.birthtimeMs,

      modified: stats.mtimeMs,
    };
  } catch {
    return null;
  }
});

/* ============================================================
   WINDOW CONTROLS
============================================================ */

ipcMain.handle("window:minimize", () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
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
  if (mainWindow) {
    mainWindow.close();
  }
});
