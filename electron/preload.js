const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("nova", {
  openFile: () => ipcRenderer.invoke("dialog:openFile"),

  openFolder: () => ipcRenderer.invoke("dialog:openFolder"),

  readFolder: (folderPath) =>
    ipcRenderer.invoke("media:readFolder", folderPath),

  getMediaInfo: (filePath) => ipcRenderer.invoke("media:getInfo", filePath),

  minimize: () => ipcRenderer.invoke("window:minimize"),

  maximize: () => ipcRenderer.invoke("window:maximize"),

  close: () => ipcRenderer.invoke("window:close"),
});
