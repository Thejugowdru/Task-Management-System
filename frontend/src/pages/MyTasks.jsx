
import '../assets/css/mytasks.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import Loading from '../components/Loading';
import { useEffect, useState } from 'react';
import axiosInstance from '../axiosInterceptor';
import { Link } from 'react-router-dom';

const MyTasks = () => {
  const [tasks, setTasks] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMyTasks = async (page = 1) => {
    try {
      setLoading(true);

      const response = await axiosInstance.get('tasks/', {
        params: {
          'page-num': page,
        },
      });

      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);

      if (error.response) {
        setError(
          error.response.data?.detail ||
          'Unable to load your tasks. Please try again.'
        );
      } else if (error.request) {
        setError(
          'Unable to connect to the server. Please check your internet connection.'
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyTasks();
  }, []);

  const getPaginationPages = (currentPage, totalPages) => {
    const pages = [];

    if (!currentPage || !totalPages) {
      return pages;
    }

    if (currentPage > 3) {
      pages.push('...');
    }

    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 1);

    for (let page = start; page <= end; page++) {
      pages.push(page);
    }

    if (currentPage < totalPages - 2) {
      pages.push('...');
    }

    return pages;
  };

  if (loading) {
    return <Loading />;
  }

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
            <button
              type="button"
              className="tm-tasks-notification"
              aria-label="Notifications"
            >
              <i className="bi bi-bell"></i>
              <span></span>
            </button>

            <ProfileDropdown />
          </div>
        </header>

        <section className="tm-tasks-content">
          <div className="tm-tasks-content-actions">
            <Link to="/tasks/create" className="tm-add-task-btn">
              <i className="bi bi-plus-lg"></i>
              <span>Add Task</span>
            </Link>
          </div>

          <div className="tm-task-filters">
            <label className="tm-task-search">
              <i className="bi bi-search"></i>
              <input
                type="search"
                placeholder="Search by task title..."
                aria-label="Search by task title"
              />
            </label>

            <select aria-label="Filter by status">
              <option>All Status</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <select aria-label="Filter by priority">
              <option>All Priority</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select aria-label="Filter by category">
              <option>All Category</option>
              <option>Development</option>
              <option>Design</option>
              <option>Documentation</option>
              <option>DevOps</option>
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
                  <tr>
                    <td colSpan="7" className="text-center">
                      <p>{error}</p>

                      <button
                        type="button"
                        onClick={() =>
                          fetchMyTasks(tasks.current_page || 1)
                        }
                      >
                        Retry
                      </button>
                    </td>
                  </tr>
                ) : tasks.results?.length > 0 ? (
                  tasks.results.map((task, index) => (
                    <tr key={task.id}>
                      <td>{(tasks.current_page - 1) * tasks.page_size + index + 1}</td>

                      <td className="tm-task-title-cell">
                        {task.title}
                      </td>

                      <td>
                        <span className={`tm-category-tag`}>
                          {task.category_name?task.category_name:"-"}
                        </span>
                      </td>

                      <td>
                        <span className={`tm-priority-tag ${task.priority?.toLowerCase()}`}>
                          {task.priority}
                        </span>
                      </td>

                      <td>
                        <span className={`tm-status-tag ${task.status?.toLowerCase().replace(/\s+/g, '-')}`}>
                          {task.status}
                        </span>
                      </td>

                      <td className="tm-task-date-cell">
                        {task.due_date
                        ? new Date(task.due_date).toLocaleString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true,
                          })
                        : '-'}
                      </td>

                      <td>
                        <div className="tm-task-actions">
                          <Link
                            to={`/tasks/${task.id}`}
                            title="View"
                            aria-label="View task"
                          >
                            <i className="bi bi-eye"></i>
                          </Link>

                          <Link
                            to={`/tasks/${task.id}/edit`}
                            title="Edit"
                            aria-label="Edit task"
                          >
                            <i className="bi bi-pencil"></i>
                          </Link>

                          <a
                            href="#delete-task-confirmation"
                            title="Delete"
                            aria-label="Delete task"
                          >
                            <i className="bi bi-trash3"></i>
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center">
                      No tasks found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="tm-task-table-footer">
            <p>
              Showing{' '}
              <strong>
                {tasks.results?.length
                  ? (tasks.current_page - 1) * tasks.page_size + 1
                  : 0}
                {' - '}
                {tasks.results?.length
                  ? Math.min(
                      tasks.current_page * tasks.page_size,
                      tasks.count
                    )
                  : 0}
              </strong>{' '}
              of <strong>{tasks.count || 0}</strong> tasks
            </p>

            <nav className="tm-pagination" aria-label="Task pages">
              <button
                type="button"
                disabled={!!error || !tasks.previous}
                aria-label="Previous page"
                onClick={() =>
                  fetchMyTasks(tasks.current_page - 1)
                }
              >
                <i className="bi bi-chevron-left"></i>
              </button>

              {getPaginationPages(
                tasks.current_page,
                tasks.total_pages
              ).map((page, index) =>
                page === '...' ? (
                  <span key={`ellipsis-${index}`}>...</span>
                ) : (
                  <button
                    key={page}
                    type="button"
                    className={
                      tasks.current_page === page ? 'active' : ''
                    }
                    aria-current={
                      tasks.current_page === page ? 'page' : undefined
                    }
                    disabled={!!error}
                    onClick={() => fetchMyTasks(page)}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={!!error || !tasks.next}
                aria-label="Next page"
                onClick={() =>
                  fetchMyTasks(tasks.current_page + 1)
                }
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </nav>
          </div>
        </section>

        {/* Delete Confirmation Modal */}
        <div
          id="delete-task-confirmation"
          className="tm-category-modal-overlay"
        >
          <section
            className="tm-category-modal tm-category-delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-task-title"
          >
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon">
                <i className="bi bi-trash3"></i>
              </span>

              <div className="tm-category-modal-title-wrap">
                <h2 id="delete-task-title">Delete Task?</h2>
                <p>
                  Are you sure you want to delete this task?
                </p>
              </div>

              <a
                href="#"
                className="tm-category-modal-close"
                aria-label="Close"
              >
                <i className="bi bi-x-lg"></i>
              </a>
            </div>

            <div className="tm-category-modal-actions">
              <a
                href="#"
                className="tm-category-cancel-btn"
              >
                Cancel
              </a>

              <a
                href="/tasks"
                className="tm-category-submit-btn"
              >
                Delete Task
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default MyTasks;
