import {
  MessageCircle,
  Star,
  User,
  ShoppingCart,
  RefreshCw,
  Search,
  UserCheck,
  Clock,
} from "lucide-react";
import "./StatCard.css";

const ICON_MAP = {
  message: MessageCircle,
  star: Star,
  user: User,
  cart: ShoppingCart,
};

const FOOTER_ICON_MAP = {
  "Upstate Now": RefreshCw,
  "Lead Research": Search,
  "Customer feedback": UserCheck,
  "In the last hours": Clock,
};

const COLOR_MAP = {
  pink: "linear-gradient(135deg, #ff5c8a 0%, #ff7ba1 100%)",
  purple: "linear-gradient(135deg, #a55dff 0%, #c48bff 100%)",
  blue: "linear-gradient(135deg, #4c8dff 0%, #7aa9ff 100%)",
  red: "linear-gradient(135deg, #ff5c5c 0%, #ff8080 100%)",
};

export default function StatCard({ icon, label, value, footer, color }) {
  const Icon = ICON_MAP[icon];
  const FooterIcon = FOOTER_ICON_MAP[footer];

  return (
    <div className="stat-card">
      <div className="stat-card__top">
        <div
          className="stat-card__icon"
          style={{ background: COLOR_MAP[color] }}
        >
          {Icon ? <Icon size={20} color="#fff" strokeWidth={2.25} /> : null}
        </div>
        <div className="stat-card__meta">
          <div className="stat-card__label">{label}</div>
          <div className="stat-card__value">{value}</div>
        </div>
      </div>
      <div className="stat-card__divider" />
      <div className="stat-card__footer">
        {FooterIcon ? (
          <FooterIcon size={13} className="stat-card__footer-icon" />
        ) : null}
        <span>{footer}</span>
      </div>
    </div>
  );
}
