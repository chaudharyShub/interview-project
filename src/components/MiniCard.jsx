import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Bell, Tag, TrendingUp } from "lucide-react";
import { useTheme } from "../theme/ThemeContext";
import "./MiniCard.css";

const HEADER_ICONS = {
  bell: Bell,
  tag: Tag,
  trend: TrendingUp,
};

export default function MiniCard({
  icon,
  iconColor,
  eyebrow,
  title,
  type,
  data,
  stroke,
  xKey,
  yDomain,
  yTicks,
}) {
  const HeaderIcon = HEADER_ICONS[icon];
  const { chartTokens } = useTheme();

  const tooltipStyle = {
    backgroundColor: chartTokens.tooltipBg,
    border: `1px solid ${chartTokens.tooltipBorder}`,
    borderRadius: 4,
    color: chartTokens.tooltipText,
    fontSize: 12,
  };

  const axisProps = {
    stroke: chartTokens.axisText,
    tick: { fontSize: 10, fill: chartTokens.axisText },
    axisLine: false,
    tickLine: false,
  };

  return (
    <div className="mini-card">
      <div className="mini-card__header">
        <div className="mini-card__eyebrow">{eyebrow}</div>
        <div className="mini-card__title-row">
          {HeaderIcon ? (
            <HeaderIcon size={18} color={iconColor} strokeWidth={2.25} />
          ) : null}
          <span className="mini-card__title" style={{ color: iconColor }}>
            {title}
          </span>
        </div>
      </div>

      <div className="mini-card__chart">
        <ResponsiveContainer width="100%" height={170} debounce={200}>
          {type === "line" ? (
            <LineChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                stroke={chartTokens.gridLine}
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey={xKey} {...axisProps} tickMargin={8} />
              <YAxis
                {...axisProps}
                width={30}
                domain={yDomain}
                ticks={yTicks}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                cursor={{ stroke: chartTokens.cursorStroke, strokeWidth: 1 }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={stroke}
                strokeWidth={3}
                dot={{ r: 3, fill: stroke, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: stroke }}
              />
            </LineChart>
          ) : (
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              barCategoryGap="30%"
            >
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={stroke} stopOpacity={1} />
                  <stop offset="100%" stopColor={stroke} stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke={chartTokens.gridLine}
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey={xKey} {...axisProps} tickMargin={8} />
              <YAxis
                {...axisProps}
                width={30}
                domain={yDomain}
                ticks={yTicks}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                cursor={{ fill: chartTokens.cursorFill }}
              />
              <Bar
                dataKey="value"
                fill="url(#barGradient)"
                stroke={stroke}
                strokeWidth={1.5}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
