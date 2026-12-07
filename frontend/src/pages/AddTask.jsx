
import '../assets/css/addtask.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';

const AddTask = () => {
  return (
    <div className="tm-add-layout">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="tm-add-main">

        {/* TOPBAR */}
        <header className="tm-add-topbar">

          <div className="tm-add-topbar-actions">

            <button
              type="button"
              className="tm-add-notification"
              aria-label="Notifications"
            >
              <i className="bi bi-bell"></i>
              <span></span>
            </button>

            <ProfileDropdown />

          </div>
        </header>

        {/* PAGE CONTENT */}
        <section className="tm-add-content">

          <div className="tm-add-card">

            {/* HEADING */}
            <div className="tm-add-card-heading">

              <a
                href="/tasks"
                className="tm-add-back"
                aria-label="Back to My Tasks"
              >
                <i className="bi bi-arrow-left"></i>
              </a>

              <h1>Add New Task</h1>

            </div>

            {/* TASK FORM */}
            <form>

              {/* TASK TITLE */}
              <div className="tm-add-field tm-add-title-field">

                <label htmlFor="task-title">
                  Task Title <span>*</span>
                </label>

                <input
                  id="task-title"
                  name="title"
                  type="text"
                  placeholder="Enter task title"
                  required
                />

              </div>

              {/* DESCRIPTION */}
              <div className="tm-add-field tm-add-description-field">

                <label htmlFor="task-description">
                  Description
                </label>

                <textarea
                  id="task-description"
                  name="description"
                  placeholder="Enter task description"
                  rows="3"
                />

              </div>

              {/* SELECT FIELDS */}
              <div className="tm-add-select-grid">

                {/* CATEGORY */}
                <div className="tm-add-field">

                  <label htmlFor="task-category">
                    Category <span>*</span>
                  </label>

                  <select
                    id="task-category"
                    name="category"
                    
                    required
                  >
                    <option value="" disabled selected>
                      Select category
                    </option>

                    <option value="Development">Development</option>
                    <option value="Design">Design</option>
                    <option value="Documentation">Documentation</option>
                    <option value="DevOps">DevOps</option>

                  </select>

                </div>

                {/* PRIORITY */}
                <div className="tm-add-field">

                  <label htmlFor="task-priority">
                    Priority <span>*</span>
                  </label>

                  <select
                    id="task-priority"
                    name="priority"
                    
                    required
                  >
                    <option value="" disabled selected>
                      Select priority
                    </option>

                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>

                  </select>

                </div>

                {/* STATUS */}
                <div className="tm-add-field">

                  <label htmlFor="task-status">
                    Status <span>*</span>
                  </label>

                  <select
                    id="task-status"
                    name="status"
                    
                    required
                  >
                    <option value="Pending" selected>Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>

                  </select>

                </div>

              </div>

              {/* DUE DATE */}
              <div className="tm-add-field tm-add-due-field">

                <label htmlFor="task-due-date">
                  Due Date <span>*</span>
                </label>

                <input
                  id="task-due-date"
                  name="dueDate"
                  type="date"
                  required
                />

              </div>

              {/* FORM BUTTONS */}
              <div className="tm-add-form-actions">

                <a href="/tasks" className="tm-add-cancel-btn">
                  Cancel
                </a>

                <button type="submit" className="tm-add-save-btn">
                  <i className="bi bi-check2-circle"></i>
                  Save Task
                </button>

              </div>

            </form>

          </div>

        </section>

      </main>

    </div>
  );
};

export default AddTask;
