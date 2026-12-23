import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../assets/css/dashboard.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import Loading from '../components/Loading';
import axiosInstance from '../axiosInterceptor';
import { useContext } from 'react';
import { AuthContext } from '../AuthProvider';

const emptySummary = { total_tasks: 0, completed: 0, pending: 0, in_progress: 0, high_priority_tasks: [] };
const formatDueDate = (value) => value ? new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'No due date';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState(emptySummary);
  const [loading, setLoading] = useState(true);

  const fetchSummary = useCallback(async () => {
    try {
      const { data } = await axiosInstance.get('tasks/dashboard-summary/');
      setSummary({ ...emptySummary, ...data });
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to load dashboard summary.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchSummary(); }, [fetchSummary]);

  const total = Number(summary.total_tasks) || 0;
  const stats = [
    { label: 'Total Tasks', value: total, icon: 'bi-card-checklist', color: 'blue' },
    { label: 'Completed', value: summary.completed, icon: 'bi-check-lg', color: 'green' },
    { label: 'Pending', value: summary.pending, icon: 'bi-clock', color: 'orange' },
    { label: 'In Progress', value: summary.in_progress, icon: 'bi-arrow-repeat', color: 'purple' },
  ];
  const chartStyle = useMemo(() => {
    if (!total) return { background: 'conic-gradient(#e9edf3 0% 100%)' };
    const completed = (summary.completed / total) * 100;
    const pending = (summary.pending / total) * 100;
    const progress = (summary.in_progress / total) * 100;
    return { background: `conic-gradient(#22a06b 0% ${completed}%, #f0a23b ${completed}% ${completed + pending}%, #8064d8 ${completed + pending}% ${completed + pending + progress}%, #e9edf3 ${completed + pending + progress}% 100%)` };
  }, [summary, total]);

  if (loading) return <Loading />;

  return (
    <div className="tm-dashboard">
      <Sidebar />
      <main className="tm-dashboard-main">
        <header className="tm-topbar">
          <div className="tm-welcome">
            <h1>Dashboard</h1>
            <p>Welcome back, {`${user?.first_name || ''} ${user?.last_name || ''}`.trim() || 'User'}! <span>👋</span></p>
          </div>
          <div className="tm-topbar-actions">
            <button type="button" className="tm-notification" aria-label="Notifications"><i className="bi bi-bell"></i><span className="tm-notification-dot"></span></button>
            <ProfileDropdown />
          </div>
        </header>

        <section className="tm-summary-grid" aria-label="Task summary">
          {stats.map((item) => (
            <article className="tm-summary-card" key={item.label}>
              <div className={`tm-summary-icon ${item.color}`}><i className={`bi ${item.icon}`}></i></div>
              <div className="tm-summary-copy"><p>{item.label}</p><strong>{item.value}</strong></div>
            </article>
          ))}
        </section>

        <section className="tm-dashboard-panels">
          <article className="tm-panel tm-overview-panel">
            <h2>Task Overview</h2>
            <div className="tm-overview-content">
              <div className="tm-donut-chart" style={chartStyle} role="img" aria-label={`${total} total tasks`}>
                <div className="tm-donut-center"><strong>{total}</strong><span>Tasks</span></div>
              </div>
              <div className="tm-chart-legend">
                {[
                  ['completed', 'Completed', summary.completed],
                  ['pending', 'Pending', summary.pending],
                  ['progress', 'In Progress', summary.in_progress],
                ].map(([key, label, value]) => (
                  <div className="tm-legend-row" key={key}>
                    <span className={`tm-legend-dot ${key}`}></span><span className="tm-legend-label">{label} ({value})</span>
                    <strong>{total ? `${Math.round((value / total) * 100)}%` : '0%'}</strong>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="tm-panel tm-priority-panel">
            <h2><i className="bi bi-fire"></i> High-Priority Tasks</h2>
            <div className="tm-priority-list">
              {summary.high_priority_tasks?.length ? summary.high_priority_tasks.map((task) => (
                <Link to={`/tasks/${task.id}`} className="tm-priority-item" key={task.id}>
                  <span className="tm-priority-fire"><i className="bi bi-fire"></i></span>
                  <div className="tm-priority-details"><h3>{task.title}</h3><p>Due: {formatDueDate(task.due_date)}</p></div>
                  <span className="tm-priority-badge">High</span>
                </Link>
              )) : <p className="tm-dashboard-empty">No active high-priority tasks.</p>}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
};
export default Dashboard;
