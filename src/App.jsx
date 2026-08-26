import { useCallback, useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Home from "./components/Home";
import Player from "./components/Player";

export default function App() {
  const [view, setView] = useState("home");

  const [currentMedia, setCurrentMedia] = useState(null);

  const [queue, setQueue] = useState([]);

  const [recent, setRecent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nova-recent")) || [];
    } catch {
      return [];
    }
  });

  /*
  |--------------------------------------------------------------------------
  | Save recent media
  |--------------------------------------------------------------------------
  */

  const addToRecent = useCallback((media) => {
    if (!media) {
      return;
    }

    setRecent((previous) => {
      const filtered = previous.filter((item) => item.path !== media.path);

      const updated = [media, ...filtered].slice(0, 20);

      localStorage.setItem("nova-recent", JSON.stringify(updated));

      return updated;
    });
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Play media
  |--------------------------------------------------------------------------
  */

  const playMedia = useCallback(
    (media) => {
      if (!media) {
        return;
      }

      setCurrentMedia(media);

      setView("player");

      addToRecent(media);
    },
    [addToRecent],
  );

  /*
  |--------------------------------------------------------------------------
  | Open file
  |--------------------------------------------------------------------------
  */

  const openFile = useCallback(async () => {
    const file = await window.nova.openFile();

    if (!file) {
      return;
    }

    const media = {
      name: file.split(/[\\/]/).pop(),

      path: file,
    };

    setQueue([media]);

    playMedia(media);
  }, [playMedia]);

  /*
  |--------------------------------------------------------------------------
  | Open folder
  |--------------------------------------------------------------------------
  */

  const openFolder = useCallback(async () => {
    const folder = await window.nova.openFolder();

    if (!folder) {
      return;
    }

    const files = await window.nova.readFolder(folder);

    if (!files.length) {
      return;
    }

    setQueue(files);

    playMedia(files[0]);
  }, [playMedia]);

  /*
  |--------------------------------------------------------------------------
  | Drag & Drop
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    function handleDrop(event) {
      event.preventDefault();

      const files = Array.from(event.dataTransfer.files);

      if (!files.length) {
        return;
      }

      const mediaFiles = files.map((file) => ({
        name: file.name,
        path: file.path,
      }));

      setQueue(mediaFiles);

      playMedia(mediaFiles[0]);
    }

    function preventDefault(event) {
      event.preventDefault();
    }

    window.addEventListener("drop", handleDrop);

    window.addEventListener("dragover", preventDefault);

    return () => {
      window.removeEventListener("drop", handleDrop);

      window.removeEventListener("dragover", preventDefault);
    };
  }, [playMedia]);

  return (
    <div className="app">
      <Sidebar
        view={view}
        setView={setView}
        openFile={openFile}
        openFolder={openFolder}
      />

      <main className="main">
        <TopBar openFile={openFile} openFolder={openFolder} />

        {view === "home" && (
          <Home
            openFile={openFile}
            openFolder={openFolder}
            recent={recent}
            playMedia={playMedia}
          />
        )}

        {view === "player" && currentMedia && (
          <Player
            media={currentMedia}
            queue={queue}
            playMedia={playMedia}
            setView={setView}
          />
        )}
      </main>
    </div>
  );
}
