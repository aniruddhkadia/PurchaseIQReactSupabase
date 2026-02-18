import { useState, useEffect } from "react";
import { Search, MapPin } from "lucide-react";
import { fetchCustomers, Customer } from "../services/customerService";
import { formatCurrency } from "../utils/formatters";
import "./CustomersPage.css";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [stateFilter, setStateFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchTerm, stateFilter, customers]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchCustomers();
      setCustomers(data);
    } catch (err) {
      console.error("Failed to load customers:", err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...customers];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(term) ||
          c.email.toLowerCase().includes(term) ||
          c.phone.toLowerCase().includes(term),
      );
    }

    if (stateFilter !== "All") {
      result = result.filter((c) => c.state === stateFilter);
    }

    setFilteredCustomers(result);
    setPage(1);
  };

  const paginatedCustomers = filteredCustomers.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );
  const totalCount = filteredCustomers.length;

  const states = [
    "All",
    ...Array.from(new Set(customers.map((c) => c.state)))
      .filter(Boolean)
      .sort(),
  ];

  return (
    <div className="customers-page">
      <header className="page-header">
        <div className="page-header__content">
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">
            Manage customer relationships and lifetime value
          </p>
        </div>
      </header>

      <div className="customers-filters">
        <div className="search-box">
          <Search size={18} className="search-box__icon" />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-box__input"
          />
        </div>
        <div className="filter-group">
          <div className="filter-item">
            <MapPin size={16} />
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="filter-select"
            >
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="customers-grid">
        {loading ? (
          <div className="loading-state">Loading customers...</div>
        ) : (
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer Details</th>
                <th>Location</th>
                <th>Orders</th>
                <th>Last Order</th>
                <th>Total Spend</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCustomers.map((customer) => (
                <tr key={customer.email}>
                  <td>
                    <div className="customer-info">
                      <span className="customer-name">{customer.name}</span>
                      <span className="customer-email">{customer.email}</span>
                    </div>
                  </td>
                  <td>
                    <div className="customer-location">
                      <span className="location-city">{customer.city}</span>
                      <span className="location-state">{customer.state}</span>
                    </div>
                  </td>
                  <td>
                    <span className="customer-badge">
                      {customer.orderCount} Orders
                    </span>
                  </td>
                  <td>
                    <div className="text-sm">
                      {customer.lastOrderDate
                        ? new Date(customer.lastOrderDate).toLocaleDateString()
                        : "N/A"}
                    </div>
                  </td>
                  <td>
                    <div className="ltv-value">
                      {formatCurrency(customer.totalSpend)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="pagination">
          <div className="pagination__left">
            <p className="pagination__info">
              Showing {Math.min((page - 1) * pageSize + 1, totalCount)} to{" "}
              {Math.min(page * pageSize, totalCount)} of {totalCount} customers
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
                <option value={250}>250</option>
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
    </div>
  );
}
