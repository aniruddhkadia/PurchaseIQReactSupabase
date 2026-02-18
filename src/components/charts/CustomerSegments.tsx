import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";

import { customerSegmentData } from "../../data/mockData";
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
          {entry.name}: {entry.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export default function CustomerSegments({ data }: { data?: any[] }) {
  const displayData = data || customerSegmentData;

  return (
    <div className="chart-card" style={{ animationDelay: "700ms" }}>
      <div className="chart-card__header">
        <div>
          <h3 className="chart-card__title">Customer Segments</h3>
          <p className="chart-card__subtitle">
            New vs returning customers over time
          </p>
        </div>
      </div>
      <div className="chart-card__body" style={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={displayData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-chart-grid)"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "var(--color-surface-hover)" }}
              wrapperStyle={{ outline: "none" }}
            />
            <Legend
              wrapperStyle={{ fontSize: 12, color: "#94a3b8" }}
              iconType="circle"
              iconSize={8}
            />
            <Bar
              dataKey="value"
              name="Count"
              fill="#7c5ce7"
              radius={[4, 4, 0, 0]}
              opacity={0.85}
            >
              {displayData.map((entry: any, index: number) => (
                <Cell key={`cell-${index}`} fill={entry.color || "#7c5ce7"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
