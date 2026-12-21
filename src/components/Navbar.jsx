import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="navbar-logo">
        Training Institute
      </h2>

      <div className="nav-links">

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>

        <NavLink to="/register">
          Register Student
        </NavLink>

        <NavLink to="/students">
          Students
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;

