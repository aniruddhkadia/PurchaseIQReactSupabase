import { useState, useEffect } from "react";
import { X, Save } from "lucide-react";
import { Order } from "../../../services/orderService";
import { useAuth } from "../../../contexts/AuthContext";
import "./OrderForm.css";

interface OrderFormProps {
  order?: Order | null;
  onSave: (order: any) => void;
  onCancel: () => void;
  isOpen: boolean;
}

export default function OrderForm({
  order,
  onSave,
  onCancel,
  isOpen,
}: OrderFormProps) {
  const { role } = useAuth();

  const [formData, setFormData] = useState<Partial<Order>>({
    customerName: "",
    productName: "",
    orderDate: new Date().toISOString().split("T")[0],
    quantity: 1,
    unitPrice: 0,
    totalPrice: 0,
    orderStatus: "Pending",
    paymentStatus: "Pending",
    approvalStatus: "Draft",
  });

  // Role-based logic helper
  const isSuperAdmin = role === "super_admin";
  const isManager = role === "purchase_manager";
  const isExecutive = role === "purchase_executive";
  const isFinance = role === "finance";
  const isWarehouse = role === "warehouse";

  const canEditMainFields =
    isSuperAdmin ||
    isManager ||
    (isExecutive && (!order || order.approvalStatus === "Draft"));
  const canEditApproval = isSuperAdmin || isManager;
  const canEditPayment = isSuperAdmin || isFinance;
  const canEditStatus = isSuperAdmin || isManager || isWarehouse;

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (order) {
      setFormData(order);
    } else {
      setFormData({
        customerName: "",
        productName: "",
        orderDate: new Date().toISOString().split("T")[0],
        quantity: 1,
        unitPrice: 0,
        totalPrice: 0,
        orderStatus: "Pending",
        paymentStatus: "Pending",
      });
    }
  }, [order, isOpen]);

  useEffect(() => {
    // Recalculate total price when qty or unit price changes
    const total = (formData.quantity || 0) * (formData.unitPrice || 0);
    if (total !== formData.totalPrice) {
      setFormData((prev) => ({ ...prev, totalPrice: total }));
    }
  }, [formData.quantity, formData.unitPrice]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.customerName)
      newErrors.customerName = "Customer name is required";
    if (!formData.productName)
      newErrors.productName = "Product name is required";
    if (!formData.orderDate) newErrors.orderDate = "Order date is required";
    if ((formData.quantity || 0) <= 0)
      newErrors.quantity = "Quantity must be > 0";
    if ((formData.unitPrice || 0) < 0)
      newErrors.unitPrice = "Unit price must be >= 0";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container order-form-modal">
        <header className="modal-header">
          <h2 className="modal-title">
            {order ? "Edit Order" : "Create New Order"}
          </h2>
          <button className="modal-close" onClick={onCancel}>
            <X size={20} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="order-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text"
                disabled={!canEditMainFields}
                value={formData.customerName}
                onChange={(e) =>
                  setFormData({ ...formData, customerName: e.target.value })
                }
                placeholder="Enter customer name"
                className={errors.customerName ? "error" : ""}
              />
              {errors.customerName && (
                <span className="error-text">{errors.customerName}</span>
              )}
            </div>

            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                disabled={!canEditMainFields}
                value={formData.productName}
                onChange={(e) =>
                  setFormData({ ...formData, productName: e.target.value })
                }
                placeholder="Enter product name"
                className={errors.productName ? "error" : ""}
              />
              {errors.productName && (
                <span className="error-text">{errors.productName}</span>
              )}
            </div>

            <div className="form-group">
              <label>Order Date</label>
              <input
                type="date"
                disabled={!canEditMainFields}
                value={formData.orderDate}
                onChange={(e) =>
                  setFormData({ ...formData, orderDate: e.target.value })
                }
                className={errors.orderDate ? "error" : ""}
              />
            </div>

            <div className="form-group">
              <label>Delivery Status</label>
              <select
                disabled={!canEditStatus}
                value={formData.orderStatus}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    orderStatus: e.target.value as any,
                  })
                }
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>

            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                disabled={!canEditMainFields}
                value={formData.quantity}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    quantity: parseInt(e.target.value) || 0,
                  })
                }
                className={errors.quantity ? "error" : ""}
              />
            </div>

            <div className="form-group">
              <label>Unit Price (₹)</label>
              <input
                type="number"
                disabled={!canEditMainFields}
                step="0.01"
                value={formData.unitPrice}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    unitPrice: parseFloat(e.target.value) || 0,
                  })
                }
                className={errors.unitPrice ? "error" : ""}
              />
            </div>

            <div className="form-group">
              <label>Payment Status</label>
              <select
                disabled={!canEditPayment}
                value={formData.paymentStatus}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    paymentStatus: e.target.value as any,
                  })
                }
              >
                <option value="Unpaid">Unpaid</option>
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
              </select>
            </div>

            <div className="form-group">
              <label>Approval Status</label>
              <select
                disabled={!canEditApproval}
                value={formData.approvalStatus}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    approvalStatus: e.target.value as any,
                  })
                }
              >
                <option value="Draft">Draft</option>
                <option value="Pending Approval">Pending Approval</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="form-group total-group">
              <label>Total Price (Calculated)</label>
              <div className="total-display">
                ₹{formData.totalPrice?.toLocaleString()}
              </div>
            </div>
          </div>

          <footer className="form-footer">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              <Save size={18} />
              <span>{order ? "Update Order" : "Save Order"}</span>
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
