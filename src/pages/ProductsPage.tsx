import { useState, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import { fetchProducts, Product } from "../services/productService";
import { formatCurrency } from "../utils/formatters";
import "./ProductsPage.css";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [stats, setStats] = useState({
    totalProducts: 0,
    avgPrice: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchTerm, categoryFilter, products]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      setProducts(data);

      // Calculate stats
      const total = data.length;
      const totalRev = data.reduce((acc, p) => acc + p.totalRevenue, 0);
      const avgP =
        data.length > 0
          ? data.reduce((acc, p) => acc + p.unitPrice, 0) / data.length
          : 0;

      setStats({
        totalProducts: total,
        avgPrice: avgP,
        totalRevenue: totalRev,
      });
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...products];

    if (searchTerm) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.sku.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (categoryFilter !== "All") {
      result = result.filter((p) => p.category === categoryFilter);
    }

    setFilteredProducts(result);
    setPage(1);
  };

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );
  const totalCount = filteredProducts.length;

  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  return (
    <div className="products-page page-container">
      <header className="page-header">
        <div className="page-header__content">
          <h1 className="page-title">Product Inventory</h1>
          <p className="page-subtitle">
            Analyze product performance and stock insights
          </p>
        </div>
      </header>

      <div className="products-stats-row">
        <div className="stat-card glass-card glass-card--hover">
          <div className="stat-card__label">Total SKUs</div>
          <div className="stat-card__value">{stats.totalProducts}</div>
        </div>
        <div className="stat-card glass-card glass-card--hover">
          <div className="stat-card__label">Avg. Unit Price</div>
          <div className="stat-card__value">
            {formatCurrency(stats.avgPrice)}
          </div>
        </div>
        <div className="stat-card glass-card glass-card--hover">
          <div className="stat-card__label">Active Revenue</div>
          <div className="stat-card__value">
            {formatCurrency(stats.totalRevenue)}
          </div>
        </div>
      </div>

      <div className="products-filters">
        <div className="search-box">
          <Search size={18} className="search-box__icon" />
          <input
            type="text"
            placeholder="Search by name or SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-box__input"
          />
        </div>
        <div className="filter-group">
          <div className="filter-item">
            <Filter size={16} />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="filter-select"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="products-grid">
        {loading ? (
          <div className="loading-state">Loading products...</div>
        ) : (
          <table className="products-table">
            <thead>
              <tr>
                <th>Product Details</th>
                <th>Category</th>
                <th>Unit Price</th>
                <th>Units Sold</th>
                <th>Total Revenue</th>
              </tr>
            </thead>
            <tbody>
              {paginatedProducts.map((product) => (
                <tr key={product.sku}>
                  <td>
                    <div className="product-info">
                      <span className="product-name">{product.name}</span>
                      <span className="product-sku">{product.sku}</span>
                    </div>
                  </td>
                  <td>
                    <span className="product-category">{product.category}</span>
                  </td>
                  <td>{formatCurrency(product.unitPrice)}</td>
                  <td>
                    <div className="metric-neutral">
                      {product.totalSold.toLocaleString()}
                    </div>
                  </td>
                  <td>
                    <div className="metric-positive">
                      {formatCurrency(product.totalRevenue)}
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
              {Math.min(page * pageSize, totalCount)} of {totalCount} products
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
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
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
