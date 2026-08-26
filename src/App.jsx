import { useState } from "react";

import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Home from "./components/Home";
import Player from "./components/Player";

export default function App() {
  const [currentFile, setCurrentFile] = useState(null);
  const [view, setView] = useState("home");

  async function openFile() {
    const file = await window.nova.openFile();

    if (file) {
      setCurrentFile(file);
      setView("player");
    }
  }

  return (
    <div className="app">
      <Sidebar view={view} setView={setView} openFile={openFile} />

      <main className="main">
        <TopBar openFile={openFile} setView={setView} />

        {view === "home" && <Home openFile={openFile} setView={setView} />}

        {view === "player" && currentFile && <Player file={currentFile} />}
      </main>
    </div>
  );
}
