import {
  Home,
  Library,
  FolderOpen,
  History,
  Heart,
  Settings,
  Plus,
} from "lucide-react";

export default function Sidebar({ view, setView, openFile, openFolder }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">N</div>

        <span>Nova</span>
      </div>

      <button className="new-media" onClick={openFile}>
        <Plus size={18} />

        <span>Open Media</span>
      </button>

      <div className="nav-section">
        <div className="nav-label">LIBRARY</div>

        <NavItem
          icon={<Home size={19} />}
          label="Home"
          active={view === "home"}
          onClick={() => setView("home")}
        />

        <NavItem
          icon={<Library size={19} />}
          label="Library"
          onClick={() => {}}
        />

        <NavItem
          icon={<FolderOpen size={19} />}
          label="Folders"
          onClick={openFolder}
        />
      </div>

      <div className="nav-section">
        <div className="nav-label">PERSONAL</div>

        <NavItem
          icon={<History size={19} />}
          label="History"
          onClick={() => {}}
        />

        <NavItem
          icon={<Heart size={19} />}
          label="Favorites"
          onClick={() => {}}
        />
      </div>

      <div className="sidebar-bottom">
        <NavItem
          icon={<Settings size={19} />}
          label="Settings"
          onClick={() => {}}
        />

        <div className="version">Nova 0.1.0</div>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active, onClick }) {
  return (
    <button className={`nav-item ${active ? "active" : ""}`} onClick={onClick}>
      {icon}

      <span>{label}</span>
    </button>
  );
}
