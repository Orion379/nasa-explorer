import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/today">Today</NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
      </div>
      <span className="nav-brand">NASA Explorer</span>
    </nav>
  );
}

export default Navbar;