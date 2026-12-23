import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import "../assets/css/sidebar.css";

const Sidebar = () => {
  const toggleRef = useRef(null);

  // Close the mobile drawer with Escape.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && toggleRef.current?.checked) {
        toggleRef.current.checked = false;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeDrawer = () => {
    if (toggleRef.current) toggleRef.current.checked = false;
  };

  return (
    <>
      <input
        ref={toggleRef}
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

      {/* Clicking anywhere outside the drawer closes it. */}
      <label
        htmlFor="tm-sidebar-drawer-toggle"
        className="tm-sidebar-backdrop"
        aria-label="Close sidebar"
      />

      <aside className="tm-add-sidebar tm-sidebar tm-categories-sidebar">
        <div className="tm-sidebar-brand-row">
          <Link to="/" className="tm-add-brand tm-brand tm-categories-brand" onClick={closeDrawer}>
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

        <nav
          className="tm-add-nav tm-sidebar-nav tm-categories-nav"
          aria-label="Dashboard navigation"
        >
          <NavLink to="/dashboard" end onClick={closeDrawer} className="tm-add-nav-link tm-nav-link tm-categories-nav-link">
            <i className="bi bi-house-door"></i>
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/tasks" onClick={closeDrawer} className="tm-add-nav-link tm-nav-link tm-categories-nav-link">
            <i className="bi bi-check-square"></i>
            <span>My Tasks</span>
          </NavLink>

          <NavLink to="/categories" onClick={closeDrawer} className="tm-add-nav-link tm-nav-link tm-categories-nav-link">
            <i className="bi bi-folder2"></i>
            <span>Categories</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
