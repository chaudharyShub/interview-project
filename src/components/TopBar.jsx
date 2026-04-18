import { Menu, Search, Sun, Moon } from "lucide-react";
import { useTheme } from "../theme/ThemeContext";
import "./TopBar.css";

export default function TopBar({ onToggleSidebar, onOpenSearch }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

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
        <button
          className="topbar__icon-btn"
          aria-label="Search"
          onClick={onOpenSearch}
        >
          <Search size={18} />
        </button>
        <button
          className="topbar__icon-btn"
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          title={isDark ? "Switch to light theme" : "Switch to dark theme"}
          onClick={toggleTheme}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="topbar__avatar">
          <img src="https://i.pravatar.cc/64?img=12" alt="user avatar" />
        </div>
      </div>
    </header>
  );
}
