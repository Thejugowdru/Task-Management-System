
import { Link, NavLink } from 'react-router-dom';
import "../assets/css/sidebar.css";

const Sidebar = () => {
  return (
    <>
      <input
        type="checkbox"
        id="tm-sidebar-drawer-toggle"
        className="tm-sidebar-toggle-input"
        aria-label="Toggle dashboard sidebar"
      />

      <label
        htmlFor="tm-sidebar-drawer-toggle"
        className="tm-sidebar-toggle-button"
        aria-label="Open sidebar"
      >
        <i className="bi bi-list"></i>
      </label>

      <label
        htmlFor="tm-sidebar-drawer-toggle"
        className="tm-sidebar-backdrop"
        aria-label="Close sidebar"
      ></label>

      <aside className="tm-add-sidebar tm-sidebar tm-categories-sidebar">

        {/* BRAND */}
        <div className="tm-sidebar-brand-row">

          <Link to="/" className="tm-add-brand tm-brand tm-categories-brand">
            <i className="bi bi-clipboard-check"></i>
            <span>TaskManager</span>
          </Link>

          <label
            htmlFor="tm-sidebar-drawer-toggle"
            className="tm-sidebar-close-button"
            aria-label="Close sidebar"
          >
            <i className="bi bi-x-lg"></i>
          </label>

        </div>


        {/* NAVIGATION */}
        <nav
          className="tm-add-nav tm-sidebar-nav tm-categories-nav"
          aria-label="Dashboard navigation"
        >

          <NavLink
            to="/dashboard"
            end
            className="tm-add-nav-link tm-nav-link tm-categories-nav-link"
          >
            <i className="bi bi-house-door"></i>
            <span>Dashboard</span>
          </NavLink>


          <NavLink
            to="/tasks"
            className="tm-add-nav-link tm-nav-link tm-categories-nav-link"
          >
            <i className="bi bi-check-square"></i>
            <span>My Tasks</span>
          </NavLink>


          <NavLink
            to="/categories"
            className="tm-add-nav-link tm-nav-link tm-categories-nav-link"
          >
            <i className="bi bi-folder2"></i>
            <span>Categories</span>
          </NavLink>

        </nav>

      </aside>
    </>
  );
};

export default Sidebar;
