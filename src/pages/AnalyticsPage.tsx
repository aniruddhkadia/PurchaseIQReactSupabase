import { useState, useEffect } from "react";
import RevenueTrend from "../components/charts/RevenueTrend";
import CategoryBreakdown from "../components/charts/CategoryBreakdown";
import TopProducts from "../components/charts/TopProducts";
import PurchaseFunnel from "../components/charts/PurchaseFunnel";
import GeographicRevenue from "../components/features/GeographicRevenue";
import {
  fetchDashboardData,
  DashboardMetrics,
} from "../services/dashboardService";
import DashboardSkeleton from "../components/ui/DashboardSkeleton";
import "./AnalyticsPage.css";

export default function AnalyticsPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchDashboardData();
      setMetrics(data);
    } catch (err) {
      console.error("Failed to load analytics data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !metrics) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="analytics-page page-container">
      <header className="page-header">
        <div className="page-header__content">
          <h1 className="page-title">Advanced Analytics</h1>
          <p className="page-subtitle">
            Deep dive into sales trends, customer behavior, and regional
            performance
          </p>
        </div>
      </header>

      <div className="analytics-growth-row">
        <div
          className={`growth-card glass-card glass-card--hover ${metrics.growthMetrics.revenueGrowth >= 0 ? "positive" : "negative"}`}
        >
          <div className="growth-card__label">Revenue Growth (MoM)</div>
          <div className="growth-card__value">
            {metrics.growthMetrics.revenueGrowth >= 0 ? "+" : ""}
            {metrics.growthMetrics.revenueGrowth.toFixed(1)}%
          </div>
          <div className="growth-card__desc">vs Previous Month</div>
        </div>
        <div
          className={`growth-card glass-card glass-card--hover ${metrics.growthMetrics.orderGrowth >= 0 ? "positive" : "negative"}`}
        >
          <div className="growth-card__label">Order Volume Growth</div>
          <div className="growth-card__value">
            {metrics.growthMetrics.orderGrowth >= 0 ? "+" : ""}
            {metrics.growthMetrics.orderGrowth.toFixed(1)}%
          </div>
          <div className="growth-card__desc">Transaction Velocity</div>
        </div>
        <div
          className={`growth-card glass-card glass-card--hover ${metrics.growthMetrics.customerGrowth >= 0 ? "positive" : "negative"}`}
        >
          <div className="growth-card__label">Customer Base Expansion</div>
          <div className="growth-card__value">
            {metrics.growthMetrics.customerGrowth >= 0 ? "+" : ""}
            {metrics.growthMetrics.customerGrowth.toFixed(1)}%
          </div>
          <div className="growth-card__desc">Acquisition Rate</div>
        </div>
        <div className="growth-card glass-card glass-card--hover positive highlight">
          <div className="growth-card__label">Rising Star Category</div>
          <div className="growth-card__value">
            {metrics.growthMetrics.topGrowingCategory.name}
          </div>
          <div className="growth-card__desc">
            {metrics.growthMetrics.topGrowingCategory.growth.toFixed(1)}% Growth
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        <section className="analytics-section analytics-section--full">
          <RevenueTrend data={metrics.dailySales} />
        </section>

        <section className="analytics-section">
          <CategoryBreakdown data={metrics.categoryData} />
        </section>

        <section className="analytics-section">
          <TopProducts data={metrics.topProducts} />
        </section>

        <section className="analytics-section">
          <GeographicRevenue data={metrics.geographicData} />
        </section>

        <section className="analytics-section">
          <PurchaseFunnel />
        </section>
      </div>
    </div>
  );
}
