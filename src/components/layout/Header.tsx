import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Settings, LogOut } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import "./Header.css";

export default function Header() {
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

  return (
    <header className="header">
      <div className="header__left">
        <div></div>
      </div>

      <div className="header__right">
        {/* Theme Toggle */}
        <ThemeToggle />

        {/* User Profile dropdown */}
        <div className="header__profile" ref={dropdownRef}>
          <div
            className="header__avatar"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span className="header__avatar-initials">AK</span>
          </div>

          {isDropdownOpen && (
            <div className="header__dropdown">
              <div className="header__dropdown-user">
                <span className="header__dropdown-name">Aniruddha Kadia</span>
                <span className="header__dropdown-email">
                  admin@purchasediq.ai
                </span>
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
                  onClick={() => setIsDropdownOpen(false)}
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
