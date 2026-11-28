import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import useTheme from "../hooks/useTheme";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { favorites } = useFavorites();
  const { theme, toggle } = useTheme();
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="brand" onClick={close}>
          <svg
            viewBox="0 0 24 24"
            width="26"
            height="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)" />
          </svg>
          <span>NASA Explorer</span>
        </Link>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/discover" onClick={close}>Discover</NavLink>
          <NavLink to="/explore" onClick={close}>Explore</NavLink>
          <NavLink to="/favorites" onClick={close}>
            Favorites
            {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </NavLink>
          <button
            className="theme-toggle"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;