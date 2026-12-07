import '../assets/css/mytasks.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';

const MyTasks = () => {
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
            <a href="/tasks/create" className="tm-add-task-btn">
              <i className="bi bi-plus-lg"></i><span>Add Task</span>
            </a>
          </div>

          <div className="tm-task-filters">
            <label className="tm-task-search">
              <i className="bi bi-search"></i>
              <input type="search" placeholder="Search by task title..." aria-label="Search by task title" />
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
                <tr>
                  <td>1</td>
                  <td className="tm-task-title-cell">Complete API integration</td>
                  <td><span className="tm-category-tag development">Development</span></td>
                  <td><span className="tm-priority-tag high">High</span></td>
                  <td><span className="tm-status-tag in-progress">In Progress</span></td>
                  <td className="tm-task-date-cell">30 Nov 2026</td>
                  <td><div className="tm-task-actions">
                    <a href="/tasks/1" title="View" aria-label="View task"><i className="bi bi-eye"></i></a>
                    <a href="/tasks/1/edit" title="Edit" aria-label="Edit task"><i className="bi bi-pencil"></i></a>
                    <button type="button" title="Delete" aria-label="Delete task"><i className="bi bi-trash3"></i></button>
                  </div></td>
                </tr>
                <tr>
                  <td>2</td>
                  <td className="tm-task-title-cell">Design task list page</td>
                  <td><span className="tm-category-tag design">Design</span></td>
                  <td><span className="tm-priority-tag medium">Medium</span></td>
                  <td><span className="tm-status-tag pending">Pending</span></td>
                  <td className="tm-task-date-cell">1 Dec 2026</td>
                  <td><div className="tm-task-actions">
                    <a href="/tasks/2" title="View" aria-label="View task"><i className="bi bi-eye"></i></a>
                    <a href="/tasks/2/edit" title="Edit" aria-label="Edit task"><i className="bi bi-pencil"></i></a>
                    <button type="button" title="Delete" aria-label="Delete task"><i className="bi bi-trash3"></i></button>
                  </div></td>
                </tr>
                <tr>
                  <td>3</td>
                  <td className="tm-task-title-cell">Write project documentation</td>
                  <td><span className="tm-category-tag documentation">Documentation</span></td>
                  <td><span className="tm-priority-tag high">High</span></td>
                  <td><span className="tm-status-tag pending">Pending</span></td>
                  <td className="tm-task-date-cell">1 Dec 2026</td>
                  <td><div className="tm-task-actions">
                    <a href="/tasks/3" title="View" aria-label="View task"><i className="bi bi-eye"></i></a>
                    <a href="/tasks/3/edit" title="Edit" aria-label="Edit task"><i className="bi bi-pencil"></i></a>
                    <button type="button" title="Delete" aria-label="Delete task"><i className="bi bi-trash3"></i></button>
                  </div></td>
                </tr>
                <tr>
                  <td>4</td>
                  <td className="tm-task-title-cell">Deploy to server</td>
                  <td><span className="tm-category-tag devops">DevOps</span></td>
                  <td><span className="tm-priority-tag low">Low</span></td>
                  <td><span className="tm-status-tag completed">Completed</span></td>
                  <td className="tm-task-date-cell">28 Nov 2026</td>
                  <td><div className="tm-task-actions">
                    <a href="/tasks/4" title="View" aria-label="View task"><i className="bi bi-eye"></i></a>
                    <a href="/tasks/4/edit" title="Edit" aria-label="Edit task"><i className="bi bi-pencil"></i></a>
                    <button type="button" title="Delete" aria-label="Delete task"><i className="bi bi-trash3"></i></button>
                  </div></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="tm-task-table-footer">
            <p>Showing <strong>1 – 4</strong> of <strong>8</strong> tasks</p>
            <nav className="tm-pagination" aria-label="Task pages">
              <button type="button" disabled aria-label="Previous page"><i className="bi bi-chevron-left"></i></button>
              <button type="button" className="active" aria-current="page">1</button>
              <button type="button">2</button>
              <button type="button" aria-label="Next page"><i className="bi bi-chevron-right"></i></button>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MyTasks;
