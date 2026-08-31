import { Search, FolderOpen, Minus, Square, X } from "lucide-react";

export default function TopBar({ openFolder }) {
  return (
    <header className="topbar">
      <div className="search-box">
        <Search size={18} />

        <input type="text" placeholder="Search your media..." />

        <kbd>Ctrl K</kbd>
      </div>

      <div className="top-actions">
        <button className="top-button" onClick={openFolder} title="Open folder">
          <FolderOpen size={18} />
        </button>

        <div className="window-controls">
          <button onClick={() => window.nova.minimize()}>
            <Minus size={16} />
          </button>

          <button onClick={() => window.nova.maximize()}>
            <Square size={14} />
          </button>

          <button className="close-button" onClick={() => window.nova.close()}>
            <X size={17} />
          </button>
        </div>
      </div>
    </header>
  );
}
