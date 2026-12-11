
import React from 'react';
import '../assets/css/dashboard.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return (
    <div className="tm-dashboard">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="tm-dashboard-main">

        {/* Topbar */}
        <header className="tm-topbar">
          <div className="tm-welcome">
            <h1>Dashboard</h1>
            <p>Welcome back, {user?.first_name} {user?.last_name} {!user&&"User"} ! <span>👋</span></p>
          </div>

          <div className="tm-topbar-actions">
            <button type="button" className="tm-notification" aria-label="Notifications">
              <i className="bi bi-bell"></i>
              <span className="tm-notification-dot"></span>
            </button>

            <ProfileDropdown />
          </div>
        </header>

        {/* Summary Cards */}
        <section className="tm-summary-grid" aria-label="Task summary">

          <article className="tm-summary-card">
            <div className="tm-summary-icon blue">
              <i className="bi bi-card-checklist"></i>
            </div>
            <div className="tm-summary-copy">
              <p>Total Tasks</p>
              <strong>24</strong>
            </div>
          </article>

          <article className="tm-summary-card">
            <div className="tm-summary-icon green">
              <i className="bi bi-check-lg"></i>
            </div>
            <div className="tm-summary-copy">
              <p>Completed</p>
              <strong>10</strong>
            </div>
          </article>

          <article className="tm-summary-card">
            <div className="tm-summary-icon orange">
              <i className="bi bi-clock"></i>
            </div>
            <div className="tm-summary-copy">
              <p>Pending</p>
              <strong>8</strong>
            </div>
          </article>

          <article className="tm-summary-card">
            <div className="tm-summary-icon purple">
              <i className="bi bi-arrow-repeat"></i>
            </div>
            <div className="tm-summary-copy">
              <p>In Progress</p>
              <strong>6</strong>
            </div>
          </article>

        </section>

        {/* Dashboard Panels */}
        <section className="tm-dashboard-panels">

          {/* Task Overview */}
          <article className="tm-panel tm-overview-panel">
            <h2>Task Overview</h2>

            <div className="tm-overview-content">
              <div
                className="tm-donut-chart"
                role="img"
                aria-label="24 tasks: 10 completed, 8 pending, 6 in progress"
              >
                <div className="tm-donut-center">
                  <strong>24</strong>
                  <span>Tasks</span>
                </div>
              </div>

              <div className="tm-chart-legend">

                <div className="tm-legend-row">
                  <span className="tm-legend-dot completed"></span>
                  <span className="tm-legend-label">Completed (10)</span>
                  <strong>42%</strong>
                </div>

                <div className="tm-legend-row">
                  <span className="tm-legend-dot pending"></span>
                  <span className="tm-legend-label">Pending (8)</span>
                  <strong>33%</strong>
                </div>

                <div className="tm-legend-row">
                  <span className="tm-legend-dot progress"></span>
                  <span className="tm-legend-label">In Progress (6)</span>
                  <strong>25%</strong>
                </div>

              </div>
            </div>
          </article>

          {/* High Priority Tasks */}
          <article className="tm-panel tm-priority-panel">
            <h2>
              <i className="bi bi-fire"></i>
              High-Priority Tasks
            </h2>

            <div className="tm-priority-list">

              <div className="tm-priority-item">
                <span className="tm-priority-fire">
                  <i className="bi bi-fire"></i>
                </span>
                <div className="tm-priority-details">
                  <h3>Prepare project report</h3>
                  <p>Due: 30 Nov 2026</p>
                </div>
                <span className="tm-priority-badge">High</span>
              </div>

              <div className="tm-priority-item">
                <span className="tm-priority-fire">
                  <i className="bi bi-fire"></i>
                </span>
                <div className="tm-priority-details">
                  <h3>Database optimization</h3>
                  <p>Due: 1 Dec 2026</p>
                </div>
                <span className="tm-priority-badge">High</span>
              </div>

              <div className="tm-priority-item">
                <span className="tm-priority-fire">
                  <i className="bi bi-fire"></i>
                </span>
                <div className="tm-priority-details">
                  <h3>Client meeting</h3>
                  <p>Due: 2 Dec 2026</p>
                </div>
                <span className="tm-priority-badge">High</span>
              </div>

            </div>
          </article>

        </section>
      </main>
    </div>
  );
};

export default Dashboard;
