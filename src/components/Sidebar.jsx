import { useState } from "react";
import {
  Heart,
  Clock,
  Image as ImageIcon,
  Grid,
  Calendar,
  MessageCircle,
  MapPin,
  Settings,
  BarChart3,
  Briefcase,
} from "lucide-react";
import "./Sidebar.css";

const NAV_ITEMS = [
  { icon: Heart, label: "Dashboard", active: true },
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
  const [hovered, setHovered] = useState(false);
  const expanded = !collapsed || hovered;

  return (
    <aside
      className={`sidebar ${expanded ? "sidebar--expanded" : "sidebar--collapsed"}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <nav className="sidebar__nav">
        {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`sidebar__item ${active ? "sidebar__item--active" : ""}`}
            title={label}
          >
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
