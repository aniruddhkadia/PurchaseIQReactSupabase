import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { User, Bell, Shield, Palette } from "lucide-react";
import "./SettingsPage.css";

export default function SettingsPage() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("profile");
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);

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
                  <input type="text" defaultValue="Admin User" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" defaultValue="admin@parchasediq.ai" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" defaultValue="+91 98765 43210" />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" defaultValue="Mumbai, India" />
                </div>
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
