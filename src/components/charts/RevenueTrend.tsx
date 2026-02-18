import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { revenueTrendData } from "../../data/mockData";
import { formatCompactCurrency } from "../../utils/formatters";
import "./ChartCard.css";

interface TooltipPayloadEntry {
  color: string;
  name: string;
  value: number;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
}) {
  if (!active || !payload) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((entry: TooltipPayloadEntry) => (
        <p
          key={entry.name}
          className="chart-tooltip__value"
          style={{ color: entry.color }}
        >
          {entry.name}: {formatCompactCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function RevenueTrend({
  data,
}: {
  data?: { date: string; amount: number }[];
}) {
  const [range, setRange] = useState<"12M" | "6M" | "3M">("12M");

  const fullData =
    data?.map((item) => ({
      month: item.date,
      revenue: item.amount,
      previousYear: item.amount * 0.8, // Dummy calculation for visual
    })) || revenueTrendData;

  const getFilteredData = () => {
    switch (range) {
      case "3M":
        return fullData.slice(-3);
      case "6M":
        return fullData.slice(-6);
      default:
        return fullData;
    }
  };

  const chartData = getFilteredData();

  return (
    <div
      className="chart-card chart-card--full"
      style={{ animationDelay: "300ms" }}
    >
      <div className="chart-card__header">
        <div>
          <h3 className="chart-card__title">Revenue Trend</h3>
          <p className="chart-card__subtitle">
            Monthly revenue comparison with previous year
          </p>
        </div>
        <div className="chart-card__actions">
          <button
            className={`chart-card__btn ${range === "12M" ? "chart-card__btn--active" : ""}`}
            onClick={() => setRange("12M")}
          >
            12M
          </button>
          <button
            className={`chart-card__btn ${range === "6M" ? "chart-card__btn--active" : ""}`}
            onClick={() => setRange("6M")}
          >
            6M
          </button>
          <button
            className={`chart-card__btn ${range === "3M" ? "chart-card__btn--active" : ""}`}
            onClick={() => setRange("3M")}
          >
            3M
          </button>
        </div>
      </div>
      <div className="chart-card__body" style={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c5ce7" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#7c5ce7" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="prevYearGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-chart-grid)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(val) => {
                // If it's a date string like YYYY-MM-DD, show MM-DD
                if (val && val.length >= 10 && val.includes("-")) {
                  const parts = val.split("-");
                  return `${parts[1]}/${parts[2]}`;
                }
                return val;
              }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(v) => formatCompactCurrency(v)}
            />
            <Tooltip
              content={<CustomTooltip />}
              wrapperStyle={{ outline: "none" }}
            />
            <Legend
              wrapperStyle={{ fontSize: 12, color: "#94a3b8" }}
              iconType="circle"
              iconSize={8}
            />
            <Area
              type="monotone"
              dataKey="previousYear"
              name="Previous Year"
              stroke="#8b5cf6"
              strokeWidth={2}
              fill="url(#prevYearGradient)"
              strokeDasharray="5 5"
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              name="This Year"
              stroke="#7c5ce7"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              dot={false}
              activeDot={{
                r: 6,
                fill: "#7c5ce7",
                stroke: "#1e293b",
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
