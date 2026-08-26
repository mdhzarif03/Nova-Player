import { Search, FolderOpen } from "lucide-react";

export default function TopBar({ openFile, openFolder }) {
  return (
    <header className="topbar">
      <div className="search-box">
        <Search size={18} />

        <input type="text" placeholder="Search your media..." />

        <kbd>Ctrl K</kbd>
      </div>

      <div className="top-actions">
        <button className="top-button" onClick={openFolder} title="Open folder">
          <FolderOpen size={19} />
        </button>
      </div>
    </header>
  );
}
