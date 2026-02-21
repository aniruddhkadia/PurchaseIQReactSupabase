import { NavLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  Shield,
} from "lucide-react";
import "./Sidebar.css";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  id: string;
  path: string;
  badge?: number;
}

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { role } = useAuth();

  const navItems: NavItem[] = [
    {
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
      id: "dashboard",
      path: "/",
    },
    {
      icon: <ShoppingCart size={20} />,
      label: "Orders",
      id: "orders",
      path: "/orders",
    },
    {
      icon: <Package size={20} />,
      label: "Products",
      id: "products",
      path: "/products",
    },
    {
      icon: <Users size={20} />,
      label: "Customers",
      id: "customers",
      path: "/customers",
    },
    {
      icon: <BarChart3 size={20} />,
      label: "Analytics",
      id: "analytics",
      path: "/analytics",
    },
    // Admin only item
    ...(role === "super_admin"
      ? [
          {
            icon: <Shield size={20} />,
            label: "Admin Panel",
            id: "admin",
            path: "/admin",
          },
        ]
      : []),
    {
      icon: <Settings size={20} />,
      label: "Settings",
      id: "settings",
      path: "/settings",
    },
  ];
  return (
    <aside className={`sidebar ${collapsed ? "sidebar--collapsed" : ""}`}>
      {/* Logo Section */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <Zap size={24} />
        </div>
        {!collapsed && (
          <span className="sidebar__logo-text">
            Purchase<span className="sidebar__logo-highlight">IQ</span>
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        <ul className="sidebar__nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `sidebar__nav-item ${isActive ? "sidebar__nav-item--active" : ""}`
                }
                title={collapsed ? item.label : undefined}
              >
                <span className="sidebar__nav-icon">{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="sidebar__nav-label">{item.label}</span>
                    {item.badge && (
                      <span className="sidebar__nav-badge">{item.badge}</span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Collapse Toggle */}
      <button className="sidebar__toggle" onClick={onToggle}>
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  );
}
