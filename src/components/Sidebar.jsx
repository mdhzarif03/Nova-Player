import {
  Home,
  Library,
  FolderOpen,
  Heart,
  History,
  Settings,
  Plus,
} from "lucide-react";

export default function Sidebar({ view, setView, openFile }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">N</div>

        <span>Nova</span>
      </div>

      <button className="open-button" onClick={openFile}>
        <Plus size={18} />
        Open Media
      </button>

      <nav>
        <NavItem
          icon={<Home />}
          label="Home"
          active={view === "home"}
          onClick={() => setView("home")}
        />

        <NavItem icon={<Library />} label="Library" onClick={() => {}} />

        <NavItem icon={<FolderOpen />} label="Folders" onClick={() => {}} />

        <NavItem icon={<History />} label="History" onClick={() => {}} />

        <NavItem icon={<Heart />} label="Favorites" onClick={() => {}} />
      </nav>

      <div className="sidebar-bottom">
        <NavItem icon={<Settings />} label="Settings" onClick={() => {}} />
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
