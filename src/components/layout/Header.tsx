import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, LogOut } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import ThemeToggle from "../ui/ThemeToggle";
import "./Header.css";

export default function Header() {
  const { user, profile, signOut } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleMenuClick = (tabId?: string) => {
    if (tabId) {
      navigate("/settings", { state: { activeTab: tabId } });
    } else {
      navigate("/settings");
    }
    setIsDropdownOpen(false);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Use profile data if available, otherwise fallback to defaults
  const displayName =
    profile?.username ||
    user?.user_metadata?.username ||
    user?.email?.split("@")[0] ||
    "User";
  const userEmail = profile?.email || user?.email || "user@example.com";

  // Logic for dynamic two words initials
  const getInitials = (name: string) => {
    const words = name.split(/[\s._-]+/).filter((w) => w.length > 0);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const initials = getInitials(displayName);

  return (
    <header className="header">
      <div className="header__left">
        <div></div>
      </div>

      <div className="header__right">
        {/* User Role Badge */}
        {profile?.role && (
          <div className="header__role-container">
            <span
              className={`header__role-tag header__role-tag--${profile.role}`}
            >
              {profile.role.replace("_", " ")}
            </span>
          </div>
        )}

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* User Profile dropdown */}
        <div className="header__profile" ref={dropdownRef}>
          <div
            className="header__profile-trigger"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <div className="header__avatar">
              <span className="header__avatar-initials">{initials}</span>
            </div>
          </div>

          {isDropdownOpen && (
            <div className="header__dropdown">
              <div className="header__dropdown-user">
                <div className="header__dropdown-name-row">
                  <span className="header__dropdown-name">{displayName}</span>
                  {profile?.role && (
                    <span
                      className={`header__role-badge header__role-badge--${profile.role}`}
                    >
                      {profile.role.replace("_", " ")}
                    </span>
                  )}
                </div>
                <span className="header__dropdown-email">{userEmail}</span>
              </div>

              <div className="header__dropdown-menu">
                <button
                  className="header__dropdown-item"
                  onClick={() => handleMenuClick("profile")}
                >
                  <User size={18} />
                  <span>Edit profile</span>
                </button>
                <div className="header__dropdown-divider" />
                <button
                  className="header__dropdown-item header__dropdown-item--logout"
                  onClick={handleSignOut}
                >
                  <LogOut size={18} />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
