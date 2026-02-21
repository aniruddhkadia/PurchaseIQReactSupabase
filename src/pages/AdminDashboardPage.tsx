import { useState, useEffect } from "react";
import {
  Users,
  Search,
  Edit2,
  Trash2,
  X,
  UserPlus,
  ArrowUpDown,
  Filter,
  ChevronDown,
} from "lucide-react";
import { userService, UserProfile } from "../services/userService";
import { useToast } from "../contexts/ToastContext";
import "./AdminDashboardPage.css";

const ROLE_OPTIONS = [
  { value: "super_admin", label: "Super Admin", color: "primary" },
  { value: "purchase_manager", label: "Purchase Manager", color: "success" },
  { value: "purchase_executive", label: "Purchase Executive", color: "info" },
  { value: "finance", label: "Finance", color: "warning" },
  { value: "warehouse", label: "Warehouse", color: "accent" },
  { value: "viewer", label: "Viewer", color: "secondary" },
];

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setIsLoading(true);
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (error: any) {
      showToast("Failed to load users: " + error.message, "error");
    } finally {
      setIsLoading(false);
    }
  }

  const handleUpdateRole = async (userId: string, newRole: string) => {
    try {
      setIsUpdating(true);
      await userService.updateUser(userId, { role: newRole });
      showToast("User role updated successfully", "success");
      loadUsers();
    } catch (error: any) {
      showToast("Update failed: " + error.message, "error");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    try {
      setIsUpdating(true);
      const { id, ...updates } = editingUser;
      await userService.updateUser(id, updates);
      showToast("Profile updated successfully", "success");
      setEditingUser(null);
      loadUsers();
    } catch (error: any) {
      showToast("Update failed: " + error.message, "error");
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="admin-page">
      <header className="admin-page__header">
        <div className="admin-page__header-content">
          <div className="admin-page__title-group">
            <h1 className="admin-page__title">User Management</h1>
            <p className="admin-page__subtitle">
              Manage roles, permissions, and user profiles
            </p>
          </div>
          <button className="admin-page__add-btn">
            <UserPlus size={18} />
            <span>Add Internal User</span>
          </button>
        </div>

        <div className="admin-page__actions">
          <div className="admin-page__search">
            <Search className="admin-page__search-icon" size={18} />
            <input
              type="text"
              placeholder="Search users by name, email, or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="admin-page__search-input"
            />
          </div>
          <button className="admin-page__filter-btn">
            <Filter size={18} />
            <span>Filter</span>
          </button>
        </div>
      </header>

      <div className="admin-page__content glass-card p-0">
        <div className="admin-page__table-container">
          <table className="admin-page__table">
            <thead>
              <tr>
                <th>
                  <div className="table-header-cell">
                    User Info <ArrowUpDown size={14} />
                  </div>
                </th>
                <th>Status</th>
                <th>Role</th>
                <th>Location</th>
                <th>Created</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6}>
                    <div className="loading-state">
                      <div className="loading-spinner"></div>
                      <p>Fetching user records...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state">
                      <Users size={48} />
                      <p>No users found matching your search</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="admin-page__row">
                    <td>
                      <div className="user-info-cell">
                        <div className="user-avatar text-uppercase">
                          {user.username.substring(0, 2)}
                        </div>
                        <div className="user-details">
                          <span className="user-name">{user.username}</span>
                          <span className="user-email">{user.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="status-badge status-badge--active">
                        Active
                      </span>
                    </td>
                    <td>
                      <div className="role-select-wrapper">
                        <select
                          value={user.role}
                          onChange={(e) =>
                            handleUpdateRole(user.id, e.target.value)
                          }
                          className={`role-select role-select--${user.role}`}
                          disabled={isUpdating}
                        >
                          {ROLE_OPTIONS.map((role) => (
                            <option key={role.value} value={role.value}>
                              {role.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="role-select-icon" size={14} />
                      </div>
                    </td>
                    <td>
                      <span className="location-text">
                        {user.location || "Not Set"}
                      </span>
                    </td>
                    <td>
                      <span className="date-text">
                        {user.created_at
                          ? new Date(user.created_at).toLocaleDateString()
                          : "N/A"}
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="action-buttons">
                        <button
                          className="action-btn action-btn--edit"
                          onClick={() => setEditingUser(user)}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button className="action-btn action-btn--delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <div className="admin-modal-overlay">
          <div className="admin-modal glass-card">
            <div className="admin-modal__header">
              <h2>Edit User Profile</h2>
              <button
                className="close-btn"
                onClick={() => setEditingUser(null)}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleUpdateProfile} className="admin-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    value={editingUser.username}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        username: e.target.value,
                      })
                    }
                    placeholder="Username"
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select
                    value={editingUser.role}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, role: e.target.value })
                    }
                  >
                    {ROLE_OPTIONS.map((role) => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={editingUser.location || ""}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        location: e.target.value,
                      })
                    }
                    placeholder="City, Country"
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="text"
                    value={editingUser.phone || ""}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, phone: e.target.value })
                    }
                    placeholder="+91 00000 00000"
                  />
                </div>
              </div>
              <div className="admin-modal__footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setEditingUser(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={isUpdating}
                >
                  {isUpdating ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
