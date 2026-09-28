import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink to="/">Today</NavLink>
      <NavLink to="/mars">Mars</NavLink>
    </nav>
  );
}

export default Navbar;