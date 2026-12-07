import '../assets/css/taskdetails.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';

const TaskDetails = () => {
  return (
    <div className="tm-details-layout">
      <Sidebar />
      <main className="tm-details-main">
        <header className="tm-details-topbar">
          <div className="tm-details-topbar-actions">
            <button type="button" className="tm-details-notification" aria-label="Notifications"><i className="bi bi-bell"></i><span></span></button>
            <ProfileDropdown />
          </div>
        </header>

        <section className="tm-details-content">
          <div className="tm-details-heading">
            <a href="/tasks" className="tm-details-back" aria-label="Back to tasks"><i className="bi bi-arrow-left"></i></a>
            <h1>Task Details</h1>
          </div>

          <div className="tm-details-card">
            <div className="tm-details-title-row">
              <h2>Complete API integration</h2>
              <span className="tm-details-status in-progress">In Progress</span>
            </div>

            <div className="tm-details-info">
              <div className="tm-details-info-item"><i className="bi bi-tag"></i><span>Category:</span><strong>Development</strong></div>
              <div className="tm-details-info-item"><i className="bi bi-fire priority-fire"></i><span>Priority:</span><strong className="tm-details-priority high">High</strong></div>
              <div className="tm-details-info-item"><i className="bi bi-calendar-event"></i><span>Due Date:</span><strong>30 Nov 2026</strong></div>
            </div>

            <div className="tm-details-divider"></div>
            <div className="tm-details-description">
              <h3>Description</h3>
              <p>Integrate the Django REST APIs with the React frontend and test all task management functionalities.</p>
            </div>
            <div className="tm-details-divider"></div>

            <div className="tm-details-actions">
              <a href="/tasks/1/edit" className="tm-details-edit-btn"><i className="bi bi-pencil"></i> Edit Task</a>
              <a href="#delete-task-confirmation" className="tm-details-delete-btn"><i className="bi bi-trash3"></i> Delete Task</a>
            </div>
          </div>
        </section>

        <div id="delete-task-confirmation" className="tm-category-modal-overlay">
          <section className="tm-category-modal tm-category-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-task-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-trash3"></i></span>
              <div className="tm-category-modal-title-wrap"><h2 id="delete-task-title">Delete Task?</h2><p>Are you sure you want to delete this task?</p></div>
              <a href="#" className="tm-category-modal-close" aria-label="Close"><i className="bi bi-x-lg"></i></a>
            </div>
            <div className="tm-category-modal-actions"><a href="#" className="tm-category-cancel-btn">Cancel</a><a href="/tasks" className="tm-category-submit-btn">Delete Task</a></div>
          </section>
        </div>
      </main>
    </div>
  );
};
export default TaskDetails;
