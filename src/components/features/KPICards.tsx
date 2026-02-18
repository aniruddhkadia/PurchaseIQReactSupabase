import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ShoppingCart,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { kpiData } from "../../data/mockData";
import { DashboardMetrics } from "../../services/dashboardService";
import "./KPICards.css";

const iconMap: Record<string, React.ReactNode> = {
  "indian-rupee": <IndianRupee size={22} />,
  "shopping-cart": <ShoppingCart size={22} />,
  "trending-up": <ArrowUpRight size={22} />,
  "rotate-ccw": <RotateCcw size={22} />,
};

interface KPICardsProps {
  metrics: DashboardMetrics | null;
}

export default function KPICards({ metrics }: KPICardsProps) {
  const displayData = metrics
    ? [
        {
          title: "Total Revenue",
          value: `₹${metrics.totalSales.toLocaleString("en-IN")}`,
          change: 12.5,
          changeLabel: "vs last month",
          trend: "up" as const,
          color: "#7c5ce7",
          icon: "indian-rupee",
          sparklineData: [30, 45, 32, 50, 40, 60, 55],
        },
        {
          title: "Total Orders",
          value: metrics.totalOrders.toLocaleString("en-IN"),
          change: 8.2,
          changeLabel: "vs last month",
          trend: "up" as const,
          color: "#10b981",
          icon: "shopping-cart",
          sparklineData: [20, 35, 25, 40, 30, 50, 45],
        },
        {
          title: "Avg. Order Value",
          value: `₹${Math.round(metrics.averageOrderValue).toLocaleString("en-IN")}`,
          change: -2.4,
          changeLabel: "vs last month",
          trend: "down" as const,
          color: "#3b82f6",
          icon: "trending-up",
          sparklineData: [60, 50, 55, 45, 50, 40, 45],
        },
        {
          title: "Total Customers",
          value: metrics.totalCustomers.toLocaleString("en-IN"),
          change: 15.3,
          changeLabel: "vs last month",
          trend: "up" as const,
          color: "#f59e0b",
          icon: "rotate-ccw",
          sparklineData: [10, 20, 15, 30, 25, 40, 35],
        },
      ]
    : kpiData;

  return (
    <div className="kpi-grid">
      {displayData.map((kpi, index) => (
        <div
          key={kpi.title}
          className="kpi-card"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <div className="kpi-card__header">
            <div
              className="kpi-card__icon"
              style={{ background: `${kpi.color}15`, color: kpi.color }}
            >
              {iconMap[kpi.icon]}
            </div>
            <div className={`kpi-card__trend kpi-card__trend--${kpi.trend}`}>
              {kpi.trend === "up" ? (
                <TrendingUp size={14} />
              ) : (
                <TrendingDown size={14} />
              )}
              <span>
                {kpi.change > 0 ? "+" : ""}
                {kpi.change}%
              </span>
            </div>
          </div>

          <div className="kpi-card__body">
            <p className="kpi-card__label">{kpi.title}</p>
            <p className="kpi-card__value tabular-nums">{kpi.value}</p>
            <p className="kpi-card__change-label">{kpi.changeLabel}</p>
          </div>

          <div className="kpi-card__sparkline">
            <ResponsiveContainer width="100%" height={40}>
              <AreaChart data={kpi.sparklineData.map((v, i) => ({ v, i }))}>
                <defs>
                  <linearGradient
                    id={`spark-${index}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={kpi.color} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={kpi.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke={kpi.color}
                  strokeWidth={2}
                  fill={`url(#spark-${index})`}
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
}
