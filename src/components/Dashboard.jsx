import PerformanceChart from "./PerformanceChart";
import StatCard from "./StatCard";
import MiniCard from "./MiniCard";
import {
  STAT_CARDS,
  SHIPMENTS_DATA,
  DAILY_SALES_DATA,
  COMPLETED_TASKS_DATA,
} from "../data/mockData";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <main className="dashboard">
      <PerformanceChart />

      <section className="dashboard__stats">
        {STAT_CARDS.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </section>

      <section className="dashboard__mini-charts">
        <MiniCard
          icon="bell"
          iconColor="#2bc1a3"
          eyebrow="Total Shipments"
          title="783,215"
          type="line"
          data={SHIPMENTS_DATA}
          stroke="#2bc1a3"
          xKey="month"
          yDomain={[40, 150]}
          yTicks={[50, 70, 90, 110, 130, 150]}
        />
        <MiniCard
          icon="tag"
          iconColor="#4c8dff"
          eyebrow="Daily Sales"
          title="3,500€"
          type="bar"
          data={DAILY_SALES_DATA}
          stroke="#4c8dff"
          xKey="country"
          yDomain={[0, 120]}
          yTicks={[20, 40, 60, 80, 100]}
        />
        <MiniCard
          icon="trend"
          iconColor="#ff5c8a"
          eyebrow="Completed Tasks"
          title="12,100K"
          type="line"
          data={COMPLETED_TASKS_DATA}
          stroke="#ff5c8a"
          xKey="month"
          yDomain={[20, 140]}
          yTicks={[40, 60, 80, 100, 120, 140]}
        />
      </section>
    </main>
  );
}
