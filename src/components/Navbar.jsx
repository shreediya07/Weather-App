
import { NavLink } from "react-router-dom";
import { CloudSun } from "lucide-react";

// Navbar component for website navigation and theme switching
export default function Navbar({ isDarkMode, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="nav-inner">

        {/* Website logo and brand name */}
        <NavLink to="/" className="brand" aria-label="Weatherly home">
          <span className="brand-mark">
            <CloudSun size={23} strokeWidth={2.3} />
          </span>

          <span>
            weatherly<span className="brand-dot">.</span>
          </span>
        </NavLink>

        {/* Links for navigating between website pages */}
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        {/* Controls for switching between light and dark themes */}
        <div className="theme-control">
          <span className={!isDarkMode ? "active-theme" : ""}>
            Light
          </span>

          <button
            type="button"
            className={`theme-toggle ${isDarkMode ? "dark" : ""}`}
            onClick={onToggleTheme}
            aria-label="Toggle light and dark mode"
            aria-pressed={isDarkMode}
          >
            {/* Moving button inside the theme switch */}
            <span className="toggle-thumb"></span>
          </button>

          <span className={isDarkMode ? "active-theme" : ""}>
            Dark
          </span>
        </div>

      </div>
    </header>
  );
}
