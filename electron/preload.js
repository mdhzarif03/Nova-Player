const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("nova", {
  openFile: () => ipcRenderer.invoke("open-file"),

  openFolder: () => ipcRenderer.invoke("open-folder"),

  readFolder: (folderPath) => ipcRenderer.invoke("read-folder", folderPath),
});
