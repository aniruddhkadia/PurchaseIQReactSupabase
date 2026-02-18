import { useState, useMemo } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { recentOrders } from "../../data/mockData";
import { formatCurrencyExact, formatDate } from "../../utils/formatters";
import type { OrderStatus } from "../../types/dashboard";
import "./RecentOrders.css";

const statusConfig: Record<OrderStatus, { label: string; className: string }> =
  {
    completed: { label: "Completed", className: "badge--completed" },
    processing: { label: "Processing", className: "badge--processing" },
    shipped: { label: "Shipped", className: "badge--shipped" },
    cancelled: { label: "Cancelled", className: "badge--cancelled" },
    refunded: { label: "Refunded", className: "badge--refunded" },
  };

const PAGE_SIZE = 6;

export default function RecentOrders({ data }: { data?: any[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const orders =
    data?.map((row) => ({
      id: row.Order_ID,
      customer: row.Customer_Name,
      email: row.Email,
      product: row.Product_Name,
      amount: parseFloat(row.Total_Amount_INR || 0),
      status: (row.Order_Status?.toLowerCase() || "completed") as OrderStatus,
      date: row.Order_Date,
    })) || recentOrders;

  const filteredOrders = useMemo(() => {
    if (!searchQuery) return orders;
    const q = searchQuery.toLowerCase();
    return orders.filter(
      (o: any) =>
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q),
    );
  }, [searchQuery, orders]);

  const totalPages = Math.ceil(filteredOrders.length / PAGE_SIZE);
  const paginatedOrders = filteredOrders.slice(
    currentPage * PAGE_SIZE,
    (currentPage + 1) * PAGE_SIZE,
  );

  return (
    <div className="orders-card" style={{ animationDelay: "900ms" }}>
      <div className="orders-card__header">
        <div>
          <h3 className="orders-card__title">Recent Orders</h3>
          <p className="orders-card__subtitle">Latest purchase transactions</p>
        </div>
        <div className="orders-card__search">
          <Search size={14} className="orders-card__search-icon" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(0);
            }}
            className="orders-card__search-input"
          />
        </div>
      </div>

      <div className="orders-card__table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.map((order) => {
              const status = statusConfig[order.status] || {
                label: order.status || "Unknown",
                className: "badge--completed", // Default fallback style
              };
              const avatar = (order.customer || "User")
                .split(" ")
                .filter(Boolean)
                .map((n: string) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);

              return (
                <tr key={order.id}>
                  <td>
                    <span className="orders-table__id">{order.id}</span>
                  </td>
                  <td>
                    <div className="orders-table__customer">
                      <div className="orders-table__avatar">{avatar}</div>
                      <div>
                        <p className="orders-table__name">
                          {order.customer || "Unknown Customer"}
                        </p>
                        <p className="orders-table__email">
                          {order.email || "No email provided"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>{order.product || "Unknown Product"}</td>
                  <td className="tabular-nums">
                    {formatCurrencyExact(order.amount)}
                  </td>
                  <td>
                    <span className={`orders-table__badge ${status.className}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="orders-table__date">
                    {formatDate(order.date)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="orders-card__footer">
        <span className="orders-card__count">
          Showing {currentPage * PAGE_SIZE + 1}–
          {Math.min((currentPage + 1) * PAGE_SIZE, filteredOrders.length)} of{" "}
          {filteredOrders.length}
        </span>
        <div className="orders-card__pagination">
          <button
            className="orders-card__page-btn"
            disabled={currentPage === 0}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="orders-card__page-btn"
            disabled={currentPage >= totalPages - 1}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
