import { NavLink } from "react-router-dom";

const Toolbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary mb-4">
      <div className="container">
        <span className="navbar-brand">Company</span>

        <div className="navbar-nav">
          <NavLink className="nav-link" to="/pages/home">
            Home
          </NavLink>
          <NavLink className="nav-link" to="/pages/about">
            About
          </NavLink>
          <NavLink className="nav-link" to="/pages/contacts">
            Contacts
          </NavLink>
          <NavLink className="nav-link" to="/pages/admin">
            Admin
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Toolbar;
