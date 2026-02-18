import { Eye, Edit2, Trash2, FileText } from "lucide-react";
import { Order } from "../../../services/orderService";
import "./OrdersTable.css";

interface OrdersTableProps {
  orders: Order[];
  loading: boolean;
  onView: (order: Order) => void;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

export default function OrdersTable({
  orders,
  loading,
  onView,
  onEdit,
  onDelete,
}: OrdersTableProps) {
  if (loading && orders.length === 0) {
    return (
      <div className="orders-table-skeleton">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton-row"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="orders-table-container">
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Date</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Total Price</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="order-row">
              <td className="order-id">
                <span className="id-badge">#{order.id.slice(0, 8)}</span>
              </td>
              <td className="order-date">{order.orderDate}</td>
              <td className="customer-name">{order.customerName}</td>
              <td className="product-name">{order.productName}</td>
              <td className="quantity">{order.quantity}</td>
              <td className="total-price">
                ₹{order.totalPrice.toLocaleString()}
              </td>
              <td className="status">
                <span
                  className={`status-badge status-badge--${order.orderStatus.toLowerCase()}`}
                >
                  {order.orderStatus}
                </span>
              </td>
              <td className="payment">
                <span
                  className={`payment-badge payment-badge--${order.paymentStatus.toLowerCase()}`}
                >
                  {order.paymentStatus}
                </span>
              </td>
              <td className="actions">
                <div className="actions-group">
                  <button
                    className="icon-btn icon-btn--view"
                    title="View Details"
                    onClick={() => onView(order)}
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    className="icon-btn icon-btn--edit"
                    title="Edit Order"
                    onClick={() => onEdit(order)}
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    className="icon-btn icon-btn--delete"
                    title="Delete Order"
                    onClick={() => onDelete(order)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 && !loading && (
        <div className="no-data">
          <FileText size={48} />
          <p>No orders found matching your criteria.</p>
        </div>
      )}
      {loading && <div className="table-loader-overlay"></div>}
    </div>
  );
}
