import { useState, useEffect } from "react";
import KPICards from "../components/features/KPICards";
import RevenueTrend from "../components/charts/RevenueTrend";
import CategoryBreakdown from "../components/charts/CategoryBreakdown";
import TopProducts from "../components/charts/TopProducts";
import PurchaseFunnel from "../components/charts/PurchaseFunnel";
import GeographicRevenue from "../components/features/GeographicRevenue";
import RecentOrders from "../components/features/RecentOrders";
import DateFilter from "../components/ui/DateFilter";
import DashboardSkeleton from "../components/ui/DashboardSkeleton";
import {
  fetchDashboardData,
  DashboardMetrics,
} from "../services/dashboardService";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rangeType, setRangeType] = useState("all");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  useEffect(() => {
    loadData();
  }, [dateRange]);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchDashboardData(dateRange.start, dateRange.end);
      setMetrics(data);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
      setError("Failed to load dashboard metrics. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (start: string, end: string) => {
    const today = new Date().toISOString().split("T")[0];
    if (start === "" && end === "") setRangeType("all");
    else if (start === today) setRangeType("today");
    else {
      setDateRange({ start, end });
    }
    setDateRange({ start, end });
  };

  if (loading && !metrics) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={loadData}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard-content">
      <div className="dashboard-header-actions">
        <DateFilter
          onFilterChange={handleFilterChange}
          currentRange={rangeType}
        />
        {metrics && (
          <div className="data-badge">
            <span className="pulse-dot"></span>
            Live: {metrics.rowCount.toLocaleString()} Rows
          </div>
        )}
      </div>

      <div className="dashboard-grid">
        {/* Row 1: KPI Summary Cards */}
        <section className="dashboard-section dashboard-section--full">
          <KPICards metrics={metrics} />
        </section>

        {/* Row 2: Revenue Trend (Full Width) */}
        <section className="dashboard-section dashboard-section--full">
          <RevenueTrend data={metrics?.dailySales} />
        </section>

        {/* Row 3: Category Breakdown + Top Products */}
        <section className="dashboard-section">
          <CategoryBreakdown data={metrics?.categoryData} />
        </section>
        <section className="dashboard-section">
          <TopProducts data={metrics?.topProducts} />
        </section>

        {/* Row 4: Purchase Funnel + Revenue by Region */}
        <section className="dashboard-section">
          <PurchaseFunnel />
        </section>
        <section className="dashboard-section">
          <GeographicRevenue data={metrics?.geographicData} />
        </section>

        {/* Row 5: Recent Orders Table */}
        <section className="dashboard-section dashboard-section--full">
          <RecentOrders data={metrics?.recentOrders} />
        </section>
      </div>
    </div>
  );
}
