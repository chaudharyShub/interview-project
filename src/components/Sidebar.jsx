import {
  Clock,
  Image as ImageIcon,
  Grid,
  Calendar,
  MessageCircle,
  MapPin,
  Settings,
  BarChart3,
  Briefcase,
  PieChart,
} from "lucide-react";
import "./Sidebar.css";

const NAV_ITEMS = [
  { icon: PieChart, label: "Dashboard", active: true },
  { icon: Clock, label: "History" },
  { icon: ImageIcon, label: "Media" },
  { icon: Grid, label: "Widgets" },
  { icon: Calendar, label: "Calendar" },
  { icon: MessageCircle, label: "Messages" },
  { icon: MapPin, label: "Locations" },
  { icon: Settings, label: "Settings" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Briefcase, label: "Projects" },
];

export default function Sidebar({ collapsed }) {
  return (
    <aside
      className={`sidebar ${
        collapsed ? "sidebar--collapsed" : "sidebar--expanded"
      }`}
    >
      <div className="sidebar__brand">
        <span className="sidebar__brand-mark">
          <p style={{ fontSize: "18px", fontWeight: "bold", color: "#2bc1a3" }}>SC</p>
        </span>
      </div>
      <div className="sidebar__divider" />

      <nav className="sidebar__nav">
        {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`sidebar__item ${active ? "sidebar__item--active" : ""}`}
            title={label}
          >
            <span className="sidebar__dot" aria-hidden="true" />
            <span className="sidebar__icon">
              <Icon size={18} strokeWidth={2.25} />
            </span>
            <span className="sidebar__label">{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
