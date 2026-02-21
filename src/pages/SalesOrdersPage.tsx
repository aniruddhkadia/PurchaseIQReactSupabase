import { useState, useEffect } from "react";
import { Plus, Search, Filter, Download } from "lucide-react";
import OrdersTable from "../components/features/orders/OrdersTable";
import OrderForm from "../components/features/orders/OrderForm";
import OrderDetailView from "../components/features/orders/OrderDetailView";
import ConfirmationModal from "../components/ui/ConfirmationModal";
import {
  fetchOrders,
  createOrder,
  updateOrder,
  deleteOrder,
  Order,
} from "../services/orderService";
import { useToast } from "../contexts/ToastContext";
import { useAuth } from "../contexts/AuthContext";
import "./SalesOrdersPage.css";

export default function SalesOrdersPage() {
  const { role } = useAuth();
  const { showToast } = useToast();

  // Role-based visibility
  const canCreate =
    role === "super_admin" ||
    role === "purchase_manager" ||
    role === "purchase_executive";

  const [orders, setOrders] = useState<Order[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, [searchTerm, statusFilter, page, pageSize]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const { data, count } = await fetchOrders({
        searchTerm,
        status: statusFilter,
        limit: pageSize,
        offset: (page - 1) * pageSize,
      });
      setOrders(data);
      setTotalCount(count);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNew = () => {
    setSelectedOrder(null);
    setIsFormOpen(true);
  };

  const handleEdit = (order: Order) => {
    setSelectedOrder(order);
    setIsFormOpen(true);
  };

  const handleView = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  const handleDelete = (order: Order) => {
    setSelectedOrder(order);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedOrder) return;
    try {
      await deleteOrder(selectedOrder.id);
      setIsDeleteModalOpen(false);
      setSelectedOrder(null);
      showToast("Order deleted successfully", "success");
      loadOrders();
    } catch (err) {
      showToast("Failed to delete order", "error");
    }
  };

  const handleExport = () => {
    if (orders.length === 0) return;

    // Create CSV content
    const headers = [
      "Order ID",
      "Date",
      "Customer",
      "Product",
      "Quantity",
      "Total Price",
      "Status",
      "Payment",
    ];
    const rows = orders.map((order) => [
      order.id,
      order.orderDate,
      `"${order.customerName}"`,
      `"${order.productName}"`,
      order.quantity,
      order.totalPrice,
      order.orderStatus,
      order.paymentStatus,
    ]);

    const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `orders_export_${new Date().toISOString().split("T")[0]}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveOrder = async (orderData: any) => {
    try {
      if (selectedOrder) {
        await updateOrder(selectedOrder.id, orderData);
        showToast("Order updated successfully", "success");
      } else {
        await createOrder(orderData);
        showToast("Order created successfully", "success");
      }
      setIsFormOpen(false);
      loadOrders();
    } catch (err: any) {
      showToast(err.message || "Failed to save order", "error");
    }
  };

  return (
    <div className="orders-page">
      <header className="page-header">
        <div className="page-header__content">
          <h1 className="page-title">Sales Orders</h1>
          <p className="page-subtitle">View and manage your customer orders</p>
        </div>
        <div className="page-header__actions">
          <button className="btn btn--secondary" onClick={handleExport}>
            <Download size={18} />
            <span>Export</span>
          </button>
          {canCreate && (
            <button className="btn btn--primary" onClick={handleCreateNew}>
              <Plus size={18} />
              <span>New Order</span>
            </button>
          )}
        </div>
      </header>

      <div className="orders-filters">
        <div className="search-box">
          <Search size={18} className="search-box__icon" />
          <input
            type="text"
            placeholder="Search by ID, Customer, or Product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-box__input"
          />
        </div>
        <div className="filter-group">
          <div className="filter-item">
            <Filter size={16} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Status</option>
              <option value="Delivered">Delivered</option>
              <option value="In Transit">In Transit</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      <div className="orders-content">
        <OrdersTable
          orders={orders}
          loading={loading}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <div className="pagination">
          <div className="pagination__left">
            <p className="pagination__info">
              Showing {Math.min((page - 1) * pageSize + 1, totalCount)} to{" "}
              {Math.min(page * pageSize, totalCount)} of {totalCount} orders
            </p>
            <div className="per-page-selector">
              <span>Show</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
              >
                <option value={10}>10</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={500}>500</option>
              </select>
              <span>per page</span>
            </div>
          </div>
          <div className="pagination__controls">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="btn-page"
            >
              Previous
            </button>
            <span className="page-num">{page}</span>
            <button
              disabled={page * pageSize >= totalCount}
              onClick={() => setPage(page + 1)}
              className="btn-page"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <OrderForm
        isOpen={isFormOpen}
        order={selectedOrder}
        onSave={handleSaveOrder}
        onCancel={() => setIsFormOpen(false)}
      />

      <OrderDetailView
        isOpen={isDetailOpen}
        order={selectedOrder}
        onClose={() => setIsDetailOpen(false)}
      />

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        title="Delete Order"
        message={`Are you sure you want to delete order #${selectedOrder?.id?.slice(0, 8)}? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setSelectedOrder(null);
        }}
        variant="danger"
      />
    </div>
  );
}
