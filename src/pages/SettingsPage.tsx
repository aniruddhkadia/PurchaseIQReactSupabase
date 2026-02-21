import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { User, Bell, Shield, Palette } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { supabase } from "../lib/supabase";
import "./SettingsPage.css";

export default function SettingsPage() {
  const { user, profile, fetchProfile } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("profile");
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    location: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        username: profile.username || "",
        phone: profile.phone || "",
        location: profile.location || "Mumbai, India",
      });
    }
  }, [profile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("user_profiles")
        .update({
          username: formData.username,
          phone: formData.phone,
          location: formData.location,
        })
        .eq("id", user.id);

      if (error) throw error;

      await fetchProfile(user.id);
      showToast("Profile updated successfully", "success");
    } catch (err: any) {
      console.error("Error updating profile:", err);
      showToast(err.message || "Failed to update profile", "error");
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
      // Clear the state to avoid sticking to this tab on refresh/subsequent nav
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const navItems = [
    { id: "profile", label: "Profile Settings", icon: <User size={18} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
    { id: "security", label: "Security", icon: <Shield size={18} /> },
    { id: "appearance", label: "Appearance", icon: <Palette size={18} /> },
  ];

  return (
    <div className="settings-page">
      <header className="page-header">
        <div className="page-header__content">
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Manage your account preferences and dashboard configurations
          </p>
        </div>
      </header>

      <div className="settings-grid">
        <aside className="settings-nav">
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`settings-nav-item ${activeTab === item.id ? "settings-nav-item--active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}
        </aside>

        <main className="settings-content">
          {activeTab === "profile" && (
            <div className="settings-section">
              <h2 className="settings-section-title">Personal Information</h2>
              <p className="settings-section-desc">
                Update your personal details and contact information.
              </p>

              <div className="settings-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={profile?.email || user?.email || ""}
                    disabled
                    className="form-input--disabled"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Enter location"
                  />
                </div>
              </div>

              <div className="settings-actions">
                <button
                  className="btn btn--primary"
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="settings-section">
              <h2 className="settings-section-title">Visual Preferences</h2>
              <p className="settings-section-desc">
                Customize how the dashboard looks on your device.
              </p>

              <div className="settings-form">
                <div className="settings-option full-width">
                  <div className="settings-option-info">
                    <span className="settings-option-label">Dark Mode</span>
                    <span className="settings-option-desc">
                      Use a dark theme for low-light environments.
                    </span>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={theme === "dark"}
                      onChange={toggleTheme}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="settings-section">
              <h2 className="settings-section-title">Notification Channels</h2>
              <p className="settings-section-desc">
                Choose which alerts you want to receive.
              </p>

              <div className="settings-form">
                <div className="settings-option full-width">
                  <div className="settings-option-info">
                    <span className="settings-option-label">Email Alerts</span>
                    <span className="settings-option-desc">
                      Receive weekly sales summaries via email.
                    </span>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications}
                      onChange={() => setNotifications(!notifications)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="settings-section">
              <h2 className="settings-section-title">Security & Privacy</h2>
              <p className="settings-section-desc">
                Protect your account with advanced security features.
              </p>
              <button className="btn btn--secondary">Reset Password</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
