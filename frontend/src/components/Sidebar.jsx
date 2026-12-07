const Sidebar = () => {
  return (
    <>
      <input type="checkbox" id="tm-sidebar-drawer-toggle" className="tm-sidebar-toggle-input" aria-label="Toggle dashboard sidebar" />
      <label htmlFor="tm-sidebar-drawer-toggle" className="tm-sidebar-toggle-button" aria-label="Open sidebar">
        <i className="bi bi-list"></i>
      </label>
      <label htmlFor="tm-sidebar-drawer-toggle" className="tm-sidebar-backdrop" aria-label="Close sidebar"></label>

      <aside className="tm-add-sidebar tm-sidebar tm-categories-sidebar">
        <div className="tm-sidebar-brand-row">
          <a href="/dashboard" className="tm-add-brand tm-brand tm-categories-brand">
            <i className="bi bi-clipboard-check"></i><span>TaskManager</span>
          </a>
          <label htmlFor="tm-sidebar-drawer-toggle" className="tm-sidebar-close-button" aria-label="Close sidebar">
            <i className="bi bi-x-lg"></i>
          </label>
        </div>
        <nav className="tm-add-nav tm-sidebar-nav tm-categories-nav" aria-label="Dashboard navigation">
          <a href="/dashboard" className="tm-add-nav-link tm-nav-link tm-categories-nav-link"><i className="bi bi-house-door"></i><span>Dashboard</span></a>
          <a href="/tasks" className="tm-add-nav-link tm-nav-link tm-categories-nav-link"><i className="bi bi-check-square"></i><span>My Tasks</span></a>
          <a href="/categories" className="tm-add-nav-link tm-nav-link tm-categories-nav-link"><i className="bi bi-folder2"></i><span>Categories</span></a>
        </nav>
      </aside>
    </>
  );
};
export default Sidebar;
