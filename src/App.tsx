import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import SalesOrdersPage from "./pages/SalesOrdersPage";
import ProductsPage from "./pages/ProductsPage";
import CustomersPage from "./pages/CustomersPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import SettingsPage from "./pages/SettingsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import { AuthProvider } from "./contexts/AuthContext";
import { ToastProvider } from "./contexts/ToastContext";
import { RequireAuth } from "./components/auth/RequireAuth";
import { RequireRole } from "./components/auth/RequireRole";
import "./App.css";

// Roles defined in roles-access.md
const ADMIN_ROLES = ["super_admin", "purchase_manager", "admin"];
const SUPER_ADMIN_ONLY = ["super_admin"];

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes inside Layout */}
            <Route
              path="/*"
              element={
                <RequireAuth>
                  <DashboardLayout>
                    <Routes>
                      <Route path="/" element={<DashboardPage />} />
                      <Route path="/orders" element={<SalesOrdersPage />} />
                      <Route
                        path="/products"
                        element={
                          <RequireRole allowedRoles={ADMIN_ROLES}>
                            <ProductsPage />
                          </RequireRole>
                        }
                      />
                      <Route path="/customers" element={<CustomersPage />} />
                      <Route path="/analytics" element={<AnalyticsPage />} />
                      <Route
                        path="/admin"
                        element={
                          <RequireRole allowedRoles={SUPER_ADMIN_ONLY}>
                            <AdminDashboardPage />
                          </RequireRole>
                        }
                      />
                      <Route path="/settings" element={<SettingsPage />} />
                      {/* Fallback */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </DashboardLayout>
                </RequireAuth>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
