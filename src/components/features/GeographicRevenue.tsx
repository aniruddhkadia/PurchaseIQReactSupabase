import { TrendingUp } from "lucide-react";
import { regionData } from "../../data/mockData";
import { formatCompactCurrency } from "../../utils/formatters";
import "./GeographicRevenue.css";

export default function GeographicRevenue({ data }: { data?: any[] }) {
  const displayData =
    data?.map((item) => ({
      region: item.name,
      orders: item.orders,
      revenue: item.value,
      growth: item.trend.replace("+", "").replace("%", ""),
    })) || regionData;

  const maxRevenue = displayData.length > 0 ? displayData[0].revenue : 1;

  return (
    <div className="geo-card" style={{ animationDelay: "800ms" }}>
      <div className="geo-card__header">
        <div>
          <h3 className="geo-card__title">Revenue by Region</h3>
          <p className="geo-card__subtitle">Geographic distribution of sales</p>
        </div>
      </div>
      <div className="geo-card__list">
        {displayData.map((region: any, index: number) => (
          <div
            key={region.region}
            className="geo-card__item"
            style={{ animationDelay: `${800 + index * 60}ms` }}
          >
            <div className="geo-card__item-header">
              <div className="geo-card__item-rank">{index + 1}</div>
              <div className="geo-card__item-info">
                <span className="geo-card__item-name">{region.region}</span>
                <span className="geo-card__item-orders">
                  {region.orders.toLocaleString()} orders
                </span>
              </div>
              <div className="geo-card__item-stats">
                <span className="geo-card__item-revenue tabular-nums">
                  {formatCompactCurrency(region.revenue)}
                </span>
                <span className="geo-card__item-growth">
                  <TrendingUp size={12} />+{region.growth}%
                </span>
              </div>
            </div>
            <div className="geo-card__item-bar-track">
              <div
                className="geo-card__item-bar-fill"
                style={{ width: `${(region.revenue / maxRevenue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
