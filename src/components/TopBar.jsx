import { Menu, Search, Sparkles } from "lucide-react";
import "./TopBar.css";

export default function TopBar({ onToggleSidebar }) {
  return (
    <header className="topbar">
      <button
        className="topbar__menu-btn"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        <Menu size={20} strokeWidth={2.25} />
        <span className="topbar__title">DASHBOARD</span>
      </button>

      <div className="topbar__actions">
        <button className="topbar__icon-btn" aria-label="Search">
          <Search size={18} />
        </button>
        <button className="topbar__icon-btn" aria-label="Assistant">
          <Sparkles size={18} />
        </button>
        <div className="topbar__avatar">
          <img
            src="https://i.pravatar.cc/64?img=12"
            alt="user avatar"
          />
        </div>
      </div>
    </header>
  );
}
