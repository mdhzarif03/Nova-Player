import { Search, FolderOpen } from "lucide-react";

export default function TopBar({ openFile, setView }) {
  return (
    <header className="topbar">
      <div className="search">
        <Search size={19} />

        <input placeholder="Search your media..." />

        <span className="shortcut">Ctrl K</span>
      </div>

      <div className="top-actions">
        <button className="icon-button" onClick={openFile} title="Open file">
          <FolderOpen size={20} />
        </button>
      </div>
    </header>
  );
}
