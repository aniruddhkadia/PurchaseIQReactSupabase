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
    <div className="analytics-page">
      <header className="page-header">
        <div className="page-header__content">
          <h1 className="page-title">Advanced Analytics</h1>
          <p className="page-subtitle">
            Deep dive into sales trends, customer behavior, and regional
            performance
          </p>
        </div>
      </header>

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
