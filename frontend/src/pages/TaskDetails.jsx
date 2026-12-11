
import '../assets/css/taskdetails.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axiosInstance from '../axiosInterceptor';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';

const TaskDetails = () => {
  const [task, setTask] = useState([]) 
  const [loading, setLoading] = useState(true)
  const {id} = useParams();
  const navigate = useNavigate();
  useEffect(()=>{
    const fetchTask = async () =>{
      try {
        const response = await axiosInstance.get(`tasks/${id}/`);
        setTask(response.data);
      } catch (error) {
        toast.error('Failed to load task details.');
        navigate("/tasks");
      } finally{
        setLoading(false);
      }
    }
    fetchTask()
  }, [])

  if(loading){
    return <Loading />
  }
  return (
    <div className="tm-details-layout">
      <Sidebar />

      <main className="tm-details-main">
        <section className="tm-details-content">

          {/* Page Header */}
          <div className="tm-details-page-header">

            <div className="tm-details-heading">
              <div className="tm-details-heading-left">
                <Link
                  to={"/tasks"}
                  className="tm-details-back"
                  aria-label="Back to tasks"
                >
                  <i className="bi bi-arrow-left"></i>
                </Link>

                <h1>Task Details</h1>
              </div>

              <div className="tm-details-topbar-actions">
                <button
                  type="button"
                  className="tm-details-notification"
                  aria-label="Notifications"
                >
                  <i className="bi bi-bell"></i>
                  <span></span>
                </button>

                <ProfileDropdown />
              </div>
            </div>

          </div>

          {/* Task Details Card */}
          <div className="tm-details-card">

            <div className="tm-details-title-row">
              <h2>{task.title}</h2>

              <span className="tm-details-status in-progress">
                {task.status}
              </span>
            </div>

            {/* Task Information */}
            <div className="tm-details-info">

              <div className="tm-details-info-item">
                <i className="bi bi-tag"></i>
                <span>Category:</span>
                <strong>{task.category_name}</strong>
              </div>

              <div className="tm-details-info-item">
                <i className="bi bi-fire priority-fire"></i>
                <span>Priority:</span>
                <strong className="tm-details-priority high">
                  {task.priority}
                </strong>
              </div>

              <div className="tm-details-info-item">
                <i className="bi bi-calendar-event"></i>
                <span>Due Date:</span>
                <strong>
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
                </strong>
              </div>

            </div>

            <div className="tm-details-divider"></div>

            {/* Description */}
            <div className="tm-details-description">
              <h3>Description</h3>

              <p>
                {task.description?task.description:"no description"}
              </p>
            </div>

            <div className="tm-details-divider"></div>

            {/* Action Buttons */}
            <div className="tm-details-actions">

              <Link
                to={`/tasks/${task.id}/edit`}
                className="tm-details-edit-btn"
              >
                <i className="bi bi-pencil"></i>
                Edit Task
              </Link>

              <a
                href="#delete-task-confirmation"
                className="tm-details-delete-btn"
              >
                <i className="bi bi-trash3"></i>
                Delete Task
              </a>

            </div>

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

export default TaskDetails;
