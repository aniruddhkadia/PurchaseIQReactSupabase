import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { categoryData } from "../../data/mockData";
import { formatCompactCurrency, formatNumber } from "../../utils/formatters";

import "./ChartCard.css";
import "./CategoryBreakdown.css";

interface TooltipPayloadEntry {
  name: string;
  value: number;
  payload: { color: string; percentage: number };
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
      <p className="chart-tooltip__label">{data.name}</p>
      <p className="chart-tooltip__value" style={{ color: data.payload.color }}>
        {formatCompactCurrency(data.value)} ({data.payload.percentage}%)
      </p>
    </div>
  );
}

export default function CategoryBreakdown({
  data,
}: {
  data?: { name: string; value: number }[];
}) {
  const colors = [
    "#7c5ce7",
    "#10b981",
    "#3b82f6",
    "#f59e0b",
    "#ef4444",
    "#ec4899",
    "#8b5cf6",
  ];

  const displayData =
    data?.map((item, index) => ({
      ...item,
      color: colors[index % colors.length],
      percentage: Math.round(
        (item.value / (data.reduce((sum, i) => sum + i.value, 0) || 1)) * 100,
      ),
    })) || categoryData;

  const totalValue = displayData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="chart-card" style={{ animationDelay: "400ms" }}>
      <div className="chart-card__header">
        <div>
          <h3 className="chart-card__title">Revenue by Category</h3>
          <p className="chart-card__subtitle">Product category distribution</p>
        </div>
      </div>
      <div className="category-breakdown">
        <div className="category-breakdown__chart">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={displayData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {displayData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip
                content={<CustomTooltip />}
                wrapperStyle={{ outline: "none" }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="category-breakdown__center">
            <p className="category-breakdown__total">
              ₹{formatNumber(totalValue)}
            </p>
            <p className="category-breakdown__total-label">Total</p>
          </div>
        </div>
        <div className="category-breakdown__legend">
          {displayData.map((cat: any) => (
            <div key={cat.name} className="category-breakdown__legend-item">
              <div
                className="category-breakdown__legend-color"
                style={{ background: cat.color }}
              />
              <span className="category-breakdown__legend-name">
                {cat.name}
              </span>
              <span className="category-breakdown__legend-value">
                {cat.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
