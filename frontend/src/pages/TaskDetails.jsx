
import '../assets/css/taskdetails.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';
import axiosInstance from '../axiosInterceptor';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';

const TaskDetails = () => {
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const fetchTask = useCallback(async () => {
    try {
      const { data } = await axiosInstance.get(`tasks/${id}/`);
      setTask(data);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to load task details.');
      navigate('/tasks');
    } finally { setLoading(false); }
  }, [id, navigate]);

  useEffect(() => { fetchTask(); }, [fetchTask]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await axiosInstance.delete(`tasks/${id}/`);
      toast.success('Task deleted successfully.');
      navigate('/tasks');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to delete task.');
    } finally { setDeleting(false); }
  };

  if (loading) return <Loading />;
  if (!task) return null;

  return (
    <div className="tm-details-layout">
      <Sidebar />
      <main className="tm-details-main">
        <section className="tm-details-content">
          <div className="tm-details-page-header">
            <div className="tm-details-heading">
              <div className="tm-details-heading-left"><Link to="/tasks" className="tm-details-back" aria-label="Back to tasks"><i className="bi bi-arrow-left"></i></Link><h1>Task Details</h1></div>
              <div className="tm-details-topbar-actions"><button type="button" className="tm-details-notification" aria-label="Notifications"><i className="bi bi-bell"></i><span></span></button><ProfileDropdown /></div>
            </div>
          </div>
          <div className="tm-details-card">
            <div className="tm-details-title-row"><h2>{task.title}</h2><span className={`tm-details-status ${String(task.status).toLowerCase().replaceAll(' ', '-')}`}>{task.status}</span></div>
            <div className="tm-details-info">
              <div className="tm-details-info-item"><i className="bi bi-tag"></i><span>Category:</span><strong>{task.category_name || '-'}</strong></div>
              <div className="tm-details-info-item"><i className="bi bi-fire priority-fire"></i><span>Priority:</span><strong className={`tm-details-priority ${String(task.priority).toLowerCase()}`}>{task.priority}</strong></div>
              <div className="tm-details-info-item"><i className="bi bi-calendar-event"></i><span>Due Date:</span><strong>{task.due_date ? new Date(task.due_date).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }) : '-'}</strong></div>
            </div>
            <div className="tm-details-divider"></div>
            <div className="tm-details-description"><h3>Description</h3><p>{task.description || 'No description'}</p></div>
            <div className="tm-details-divider"></div>
            <div className="tm-details-actions"><Link to={`/tasks/${task.id}/edit`} className="tm-details-edit-btn"><i className="bi bi-pencil"></i> Edit Task</Link><button type="button" className="tm-details-delete-btn" onClick={() => setShowDelete(true)}><i className="bi bi-trash3"></i> Delete Task</button></div>
          </div>
        </section>
        {showDelete && <div className="tm-category-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !deleting) setShowDelete(false); }}>
          <section className="tm-category-modal tm-category-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-task-title">
            <div className="tm-category-modal-header"><span className="tm-category-modal-icon"><i className="bi bi-trash3"></i></span><div className="tm-category-modal-title-wrap"><h2 id="delete-task-title">Delete Task?</h2><p>Are you sure you want to delete <strong>{task.title}</strong>?</p></div><button type="button" className="tm-category-modal-close" aria-label="Close" disabled={deleting} onClick={() => setShowDelete(false)}><i className="bi bi-x-lg"></i></button></div>
            <div className="tm-category-modal-actions"><button type="button" className="tm-category-cancel-btn" disabled={deleting} onClick={() => setShowDelete(false)}>Cancel</button><button type="button" className="tm-category-submit-btn" disabled={deleting} onClick={handleDelete}>{deleting ? 'Deleting...' : 'Delete Task'}</button></div>
          </section>
        </div>}
      </main>
    </div>
  );
};
export default TaskDetails;
