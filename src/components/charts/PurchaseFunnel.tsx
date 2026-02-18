import { funnelData } from "../../data/mockData";
import { formatNumber } from "../../utils/formatters";
import "./ChartCard.css";
import "./PurchaseFunnel.css";

export default function PurchaseFunnel() {
  const maxValue = funnelData[0].value;

  return (
    <div className="chart-card" style={{ animationDelay: "600ms" }}>
      <div className="chart-card__header">
        <div>
          <h3 className="chart-card__title">Purchase Funnel</h3>
          <p className="chart-card__subtitle">Conversion at each stage</p>
        </div>
      </div>
      <div className="funnel">
        {funnelData.map((stage, index) => {
          const widthPercent = (stage.value / maxValue) * 100;
          const conversionFromPrev =
            index > 0
              ? ((stage.value / funnelData[index - 1].value) * 100).toFixed(1)
              : null;

          return (
            <div
              key={stage.stage}
              className="funnel__stage"
              style={{ animationDelay: `${600 + index * 100}ms` }}
            >
              <div className="funnel__info">
                <span className="funnel__stage-name">{stage.stage}</span>
                <span className="funnel__stage-value tabular-nums">
                  {formatNumber(stage.value)}
                </span>
              </div>
              <div className="funnel__bar-track">
                <div
                  className="funnel__bar-fill"
                  style={{
                    width: `${widthPercent}%`,
                    background: stage.color,
                  }}
                />
              </div>
              <div className="funnel__meta">
                <span className="funnel__percentage tabular-nums">
                  {stage.percentage}%
                </span>
                {conversionFromPrev && (
                  <span className="funnel__conversion">
                    ↓ {conversionFromPrev}% conversion
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
