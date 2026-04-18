import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { PERFORMANCE_DATA } from "../data/mockData";
import "./PerformanceChart.css";

const TABS = ["Accounts", "Purchases", "Sessions"];

export default function PerformanceChart() {
  const [active, setActive] = useState("Accounts");
  const data = PERFORMANCE_DATA[active];

  return (
    <section className="perf-card">
      <div className="perf-card__header">
        <div>
          <div className="perf-card__eyebrow">Total Shipments</div>
          <h2 className="perf-card__title">Performance</h2>
        </div>
        <div className="perf-card__tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`perf-card__tab ${
                active === tab ? "perf-card__tab--active" : ""
              }`}
              onClick={() => setActive(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="perf-card__chart">
        <ResponsiveContainer width="100%" height={230} debounce={200}>
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="perfLineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2bc1a3" />
                <stop offset="100%" stopColor="#4cd9bd" />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              stroke="#6b7499"
              tick={{ fontSize: 11, fill: "#6b7499" }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
            />
            <YAxis
              stroke="#6b7499"
              tick={{ fontSize: 11, fill: "#6b7499" }}
              axisLine={false}
              tickLine={false}
              width={36}
              domain={[50, 130]}
              ticks={[60, 70, 80, 90, 100, 110, 120]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1b2559",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 8,
                color: "#fff",
                fontSize: 12,
              }}
              cursor={{ stroke: "rgba(255,255,255,0.15)", strokeWidth: 1 }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="url(#perfLineGradient)"
              strokeWidth={3}
              dot={{ r: 4, fill: "#2bc1a3", strokeWidth: 0 }}
              activeDot={{ r: 6, fill: "#2bc1a3" }}
              isAnimationActive
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
