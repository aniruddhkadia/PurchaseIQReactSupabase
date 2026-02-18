import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { topProductsData } from "../../data/mockData";
import { formatCompactCurrency } from "../../utils/formatters";
import "./ChartCard.css";

interface TooltipPayloadEntry {
  color: string;
  payload: { name: string; units: number; growth: number };
  value: number;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
}) {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0];
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{data.payload.name}</p>
      <p className="chart-tooltip__value" style={{ color: data.color }}>
        Revenue: {formatCompactCurrency(data.value)}
      </p>
      {data.payload.units !== undefined && (
        <p className="chart-tooltip__value" style={{ color: "#94a3b8" }}>
          Units Sold: {data.payload.units.toLocaleString()}
        </p>
      )}
      {data.payload.growth !== undefined && (
        <p className="chart-tooltip__value" style={{ color: "#10b981" }}>
          Growth: +{data.payload.growth}%
        </p>
      )}
    </div>
  );
}

export default function TopProducts({ data }: { data?: any[] }) {
  const colors = [
    "#8b5cf6",
    "#10b981",
    "#f59e0b",
    "#ec4899",
    "#06b6d4",
    "#f43f5e",
    "#a78bfa",
    "#3b82f6",
    "#6366f1",
    "#7c5ce7",
  ];
  const displayData =
    data?.map((item, index) => ({
      ...item,
      color: colors[index % colors.length],
    })) || topProductsData;

  return (
    <div className="chart-card" style={{ animationDelay: "500ms" }}>
      <div className="chart-card__header">
        <div>
          <h3 className="chart-card__title">Top Products</h3>
          <p className="chart-card__subtitle">
            Best-selling products by revenue
          </p>
        </div>
      </div>
      <div className="chart-card__body" style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={displayData}
            layout="vertical"
            margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-chart-grid)"
              horizontal={false}
            />
            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(v) => formatCompactCurrency(v)}
            />
            <YAxis
              type="category"
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              width={120}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "var(--color-surface-hover)" }}
              wrapperStyle={{ outline: "none" }}
            />
            <Bar dataKey="revenue" radius={[0, 6, 6, 0]} barSize={20}>
              {displayData.map((entry: any, index: number) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  fillOpacity={1}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
