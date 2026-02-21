import {
  X,
  Printer,
  Download,
  MapPin,
  User,
  Package,
  Calendar,
  CreditCard,
  Ban,
} from "lucide-react";
import { Order } from "../../../services/orderService";
import { useAuth } from "../../../contexts/AuthContext";
import "./OrderDetailView.css";

interface OrderDetailViewProps {
  order: Order | null;
  onClose: () => void;
  isOpen: boolean;
}

export default function OrderDetailView({
  order,
  onClose,
  isOpen,
}: OrderDetailViewProps) {
  const { role } = useAuth();
  if (!isOpen || !order) return null;

  const canEdit = role === "super_admin" || role === "purchase_manager";

  return (
    <div className="modal-overlay">
      <div className="modal-container order-detail-modal">
        <header className="modal-header">
          <div className="modal-header__left">
            <h2 className="modal-title">Order Details</h2>
            <span className="id-badge">#{order.id?.slice(0, 8)}</span>
            {order.approvalStatus && (
              <span
                className={`status-badge status-badge--${order.approvalStatus.toLowerCase().replace(" ", "-")}`}
              >
                {order.approvalStatus}
              </span>
            )}
          </div>
          <div className="modal-header__actions">
            <button className="icon-btn" title="Print Invoice">
              <Printer size={18} />
            </button>
            <button className="icon-btn" title="Download PDF">
              <Download size={18} />
            </button>
            {canEdit && (
              <button
                className="icon-btn icon-btn--danger"
                title="Cancel Order"
              >
                <Ban size={18} />
              </button>
            )}
            <button className="modal-close" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </header>

        <div className="order-detail-content">
          <div className="detail-section status-strip">
            <div className="status-item">
              <label>Order Status</label>
              <span
                className={`status-badge status-badge--${order.orderStatus.toLowerCase()}`}
              >
                {order.orderStatus}
              </span>
            </div>
            <div className="status-item">
              <label>Payment Status</label>
              <span
                className={`payment-badge payment-badge--${order.paymentStatus.toLowerCase()}`}
              >
                {order.paymentStatus}
              </span>
            </div>
            <div className="status-item">
              <label>Order Date</label>
              <div className="status-val">
                <Calendar size={14} />
                <span>{order.orderDate}</span>
              </div>
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-card">
              <div className="detail-card__header">
                <User size={18} />
                <h3>Customer Information</h3>
              </div>
              <div className="detail-card__body">
                <p className="primary-info">{order.customerName}</p>
                <div className="info-row">
                  <MapPin size={14} />
                  <span>
                    {order.city || "N/A"}, {order.state || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-card">
              <div className="detail-card__header">
                <CreditCard size={18} />
                <h3>Payment Details</h3>
              </div>
              <div className="detail-card__body">
                <div className="info-list">
                  <div className="info-list-item">
                    <span>Subtotal</span>
                    <span>₹{(order.totalPrice * 0.82).toFixed(2)}</span>
                  </div>
                  <div className="info-list-item">
                    <span>Tax (GST 18%)</span>
                    <span>₹{(order.totalPrice * 0.18).toFixed(2)}</span>
                  </div>
                  <div className="info-list-item grand-total">
                    <span>Grand Total</span>
                    <span>₹{order.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-card full-width">
            <div className="detail-card__header">
              <Package size={18} />
              <h3>Order Items</h3>
            </div>
            <div className="detail-card__body">
              <table className="items-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th className="text-right">Price</th>
                    <th className="text-right">Qty</th>
                    <th className="text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{order.productName}</td>
                    <td>{order.category || "General"}</td>
                    <td className="text-right">
                      ₹{order.unitPrice.toLocaleString()}
                    </td>
                    <td className="text-right">{order.quantity}</td>
                    <td className="text-right">
                      ₹{order.totalPrice.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <footer className="modal-footer">
          <button className="btn btn--secondary" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
