import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import "./ThemeToggle.css";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  const saved = localStorage.getItem("purchaseiq-theme") as Theme | null;
  if (saved === "dark" || saved === "light") return saved;
  return "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("purchaseiq-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <span
        className={`theme-toggle__icon ${theme === "dark" ? "theme-toggle__icon--active" : ""}`}
      >
        <Moon size={16} />
      </span>
      <span
        className={`theme-toggle__icon ${theme === "light" ? "theme-toggle__icon--active" : ""}`}
      >
        <Sun size={16} />
      </span>
      <span
        className="theme-toggle__slider"
        style={{
          transform: theme === "light" ? "translateX(26px)" : "translateX(0)",
        }}
      />
    </button>
  );
}
