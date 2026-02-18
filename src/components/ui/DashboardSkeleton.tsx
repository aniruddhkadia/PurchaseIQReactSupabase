import "./DashboardSkeleton.css";

const Skeleton = ({ className }: { className?: string }) => (
  <div className={`skeleton ${className}`} />
);

export default function DashboardSkeleton() {
  return (
    <div className="dashboard-grid">
      {/* KPI Cards Skeleton */}
      <section className="dashboard-section dashboard-section--full">
        <div className="kpi-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="kpi-card-skeleton">
              <Skeleton className="kpi-icon-skeleton" />
              <div className="kpi-info-skeleton">
                <Skeleton className="kpi-label-skeleton" />
                <Skeleton className="kpi-value-skeleton" />
                <Skeleton className="kpi-trend-skeleton" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Revenue Trend Skeleton */}
      <section className="dashboard-section dashboard-section--full">
        <div className="chart-container-skeleton">
          <Skeleton className="chart-title-skeleton" />
          <Skeleton className="chart-body-skeleton" />
        </div>
      </section>

      {/* Category + Top Products Skeletons */}
      <section className="dashboard-section">
        <div className="chart-container-skeleton">
          <Skeleton className="chart-title-skeleton" />
          <Skeleton className="chart-body-skeleton circle" />
        </div>
      </section>
      <section className="dashboard-section">
        <div className="chart-container-skeleton">
          <Skeleton className="chart-title-skeleton" />
          <Skeleton className="chart-body-skeleton" />
        </div>
      </section>

      {/* Purchase Funnel + Customer Segments */}
      <section className="dashboard-section">
        <div className="chart-container-skeleton">
          <Skeleton className="chart-title-skeleton" />
          <Skeleton className="chart-body-skeleton" />
        </div>
      </section>
      <section className="dashboard-section">
        <div className="chart-container-skeleton">
          <Skeleton className="chart-title-skeleton" />
          <Skeleton className="chart-body-skeleton circle" />
        </div>
      </section>

      {/* Geographic Revenue */}
      <section className="dashboard-section dashboard-section--full">
        <div className="chart-container-skeleton">
          <Skeleton className="chart-title-skeleton" />
          <Skeleton className="chart-body-skeleton" />
        </div>
      </section>

      {/* Recent Orders */}
      <section className="dashboard-section dashboard-section--full">
        <div className="chart-container-skeleton">
          <Skeleton className="chart-title-skeleton" />
          <Skeleton className="table-row-skeleton" />
          <Skeleton className="table-row-skeleton" />
          <Skeleton className="table-row-skeleton" />
          <Skeleton className="table-row-skeleton" />
          <Skeleton className="table-row-skeleton" />
        </div>
      </section>
    </div>
  );
}
