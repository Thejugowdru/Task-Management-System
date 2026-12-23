import '../assets/css/mytasks.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import Loading from '../components/Loading';
import { useCallback, useEffect, useState } from 'react';
import axiosInstance from '../axiosInterceptor';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const initialTasks = {
  results: [],
  count: 0,
  current_page: 1,
  total_pages: 0,
  page_size: 10,
  next: null,
  previous: null,
};

const MyTasks = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [category, setCategory] = useState('');
  const [dueDateAfter, setDueDateAfter] = useState('');
  const [dueDateBefore, setDueDateBefore] = useState('');
  const [ordering, setOrdering] = useState('-created_at');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCategories = useCallback(async () => {
    try {
      const { data } = await axiosInstance.get('tasks/categories/');
      setCategories(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error('Category loading failed:', err);
    }
  }, []);

  const fetchMyTasks = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      setError('');
      const params = {
        'page-num': page,
        'page-size': tasks.page_size || 10,
        ordering,
      };
      if (search.trim()) params.search = search.trim();
      if (status) params.status = status;
      if (priority) params.priority = priority;
      if (category) params.category = category;
      if (dueDateAfter) params.due_date_after = dueDateAfter;
      if (dueDateBefore) params.due_date_before = dueDateBefore;

      const { data } = await axiosInstance.get('tasks/', { params });
      setTasks(data);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      setError(
        err.response?.data?.detail ||
        'Unable to load your tasks. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, priority, category, dueDateAfter, dueDateBefore, ordering, tasks.page_size]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    const timer = window.setTimeout(() => fetchMyTasks(1), 350);
    return () => window.clearTimeout(timer);
  }, [fetchMyTasks]);

  const handleDeleteTask = async () => {
    if (!selectedTask) return;
    try {
      setDeleting(true);
      await axiosInstance.delete(`tasks/${selectedTask.id}/`);
      toast.success('Task deleted successfully.');
      setSelectedTask(null);
      const page = tasks.results.length === 1 && tasks.current_page > 1
        ? tasks.current_page - 1
        : tasks.current_page;
      await fetchMyTasks(page);
    } catch (err) {
      toast.error(
        err.response?.data?.detail || 'Unable to delete task.'
      );
    } finally {
      setDeleting(false);
    }
  };

  const getPaginationPages = (currentPage, totalPages) => {
    if (!currentPage || !totalPages) return [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);
    const pages = [];
    for (let page = start; page <= end; page += 1) pages.push(page);
    return pages;
  };

  if (loading && !tasks.results.length && !error) return <Loading />;

  return (
    <div className="tm-tasks-layout">
      <Sidebar />
      <main className="tm-tasks-main">
        <header className="tm-tasks-topbar">
          <div className="tm-tasks-welcome">
            <h1>My Tasks</h1>
            <p>Manage and track your tasks.</p>
          </div>
          <div className="tm-tasks-topbar-actions">
            <button type="button" className="tm-tasks-notification" aria-label="Notifications">
              <i className="bi bi-bell"></i><span></span>
            </button>
            <ProfileDropdown />
          </div>
        </header>

        <section className="tm-tasks-content">
          <div className="tm-tasks-content-actions">
            <Link to="/tasks/create" className="tm-add-task-btn">
              <i className="bi bi-plus-lg"></i><span>Add Task</span>
            </Link>
          </div>

          <div className="tm-task-filters">
            <label className="tm-task-search">
              <i className="bi bi-search"></i>
              <input
                type="search"
                placeholder="Search title, description or category..."
                aria-label="Search tasks"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>

            <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select aria-label="Filter by priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="">All Priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All Categories</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>

            <select aria-label="Order tasks" value={ordering} onChange={(event) => setOrdering(event.target.value)}>
              <option value="-created_at">Newest First</option>
              <option value="created_at">Oldest First</option>
              <option value="title">Title A–Z</option>
              <option value="-title">Title Z–A</option>
              <option value="due_date">Due Date: Earliest</option>
              <option value="-due_date">Due Date: Latest</option>
              <option value="priority_order">Priority: High to Low</option>
              <option value="-priority_order">Priority: Low to High</option>
              <option value="status">Status A–Z</option>
              <option value="-updated_at">Recently Updated</option>
            </select>
          </div>

          <div className="tm-task-table-wrap">
            <table className="tm-task-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Title</th>
                  <th scope="col">Category</th>
                  <th scope="col">Priority</th>
                  <th scope="col">Status</th>
                  <th scope="col">Due Date</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {error ? (
                  <tr><td colSpan="7" className="text-center">
                    <p>{error}</p>
                    <button type="button" onClick={() => fetchMyTasks(tasks.current_page || 1)}>Retry</button>
                  </td></tr>
                ) : tasks.results.length ? (
                  tasks.results.map((task, index) => (
                    <tr key={task.id}>
                      <td>{(tasks.current_page - 1) * tasks.page_size + index + 1}</td>
                      <td className="tm-task-title-cell">{task.title}</td>
                      <td><span className="tm-category-tag">{task.category_name || '-'}</span></td>
                      <td><span className={`tm-priority-tag ${task.priority?.toLowerCase()}`}>{task.priority}</span></td>
                      <td><span className={`tm-status-tag ${task.status?.toLowerCase().replace(/\s+/g, '-')}`}>{task.status}</span></td>
                      <td className="tm-task-date-cell">
                        {task.due_date ? new Date(task.due_date).toLocaleString('en-IN', {
                          day: '2-digit', month: 'short', year: 'numeric',
                          hour: '2-digit', minute: '2-digit', hour12: true,
                        }) : '-'}
                      </td>
                      <td>
                        <div className="tm-task-actions">
                          <Link to={`/tasks/${task.id}`} title="View" aria-label="View task"><i className="bi bi-eye"></i></Link>
                          <Link to={`/tasks/${task.id}/edit`} title="Edit" aria-label="Edit task"><i className="bi bi-pencil"></i></Link>
                          <button type="button" title="Delete" aria-label={`Delete ${task.title}`} onClick={() => setSelectedTask(task)}><i className="bi bi-trash3"></i></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7" className="text-center">No tasks found.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="tm-task-table-footer">
            <p>
              Showing <strong>{tasks.count ? (tasks.current_page - 1) * tasks.page_size + 1 : 0} - {Math.min(tasks.current_page * tasks.page_size, tasks.count)}</strong>
              {' '}of <strong>{tasks.count}</strong> tasks
            </p>
            <nav className="tm-pagination" aria-label="Task pages">
              <button type="button" disabled={!tasks.previous || loading} aria-label="Previous page" onClick={() => fetchMyTasks(tasks.current_page - 1)}>
                <i className="bi bi-chevron-left"></i>
              </button>
              {getPaginationPages(tasks.current_page, tasks.total_pages).map((page) => (
                <button key={page} type="button" className={tasks.current_page === page ? 'active' : ''} disabled={loading} aria-current={tasks.current_page === page ? 'page' : undefined} onClick={() => fetchMyTasks(page)}>
                  {page}
                </button>
              ))}
              <button type="button" disabled={!tasks.next || loading} aria-label="Next page" onClick={() => fetchMyTasks(tasks.current_page + 1)}>
                <i className="bi bi-chevron-right"></i>
              </button>
            </nav>
          </div>
        </section>

        {selectedTask && (
          <div className="tm-category-modal-overlay" onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deleting) setSelectedTask(null);
          }}>
            <section className="tm-category-modal tm-category-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-task-title">
              <div className="tm-category-modal-header">
                <span className="tm-category-modal-icon"><i className="bi bi-trash3"></i></span>
                <div className="tm-category-modal-title-wrap">
                  <h2 id="delete-task-title">Delete Task?</h2>
                  <p>Are you sure you want to delete <strong>{selectedTask.title}</strong>?</p>
                </div>
                <button type="button" className="tm-category-modal-close" aria-label="Close" disabled={deleting} onClick={() => setSelectedTask(null)}>
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
              <div className="tm-category-modal-actions">
                <button type="button" className="tm-category-cancel-btn" disabled={deleting} onClick={() => setSelectedTask(null)}>Cancel</button>
                <button type="button" className="tm-category-submit-btn" disabled={deleting} onClick={handleDeleteTask}>
                  {deleting ? 'Deleting...' : 'Delete Task'}
                </button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyTasks;
