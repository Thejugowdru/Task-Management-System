import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../assets/css/addtask.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import Loading from '../components/Loading';
import axiosInstance from '../axiosInterceptor';

const AddTask = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [task, setTask] = useState({ title: '', description: '', category: '', priority: 'Medium', status: 'Pending', due_date: '' });

  useEffect(() => {
    axiosInstance.get('tasks/categories/').then(({ data }) => setCategories(Array.isArray(data) ? data : data.results || []))
      .catch((error) => toast.error(error.response?.data?.detail || 'Unable to load categories.'))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (event) => { const { name, value } = event.target; setTask((current) => ({ ...current, [name]: value })); setErrors((current) => ({ ...current, [name]: '' })); };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = { ...task, category: task.category || null, due_date: task.due_date ? `${task.due_date}T23:59:00` : null };
      await axiosInstance.post('tasks/', payload);
      toast.success('Task created successfully.');
      navigate('/tasks');
    } catch (error) {
      const data = error.response?.data || {};
      setErrors(data);
      toast.error(Object.values(data).flat().join(' ') || 'Failed to create task.');
    } finally { setSaving(false); }
  };

  if (loading) return <Loading />;
  return (
    <div className="tm-add-layout"><Sidebar /><main className="tm-add-main"><section className="tm-add-content">
      <div className="tm-add-page-header"><div className="tm-add-page-title"><Link to="/tasks" className="tm-add-back" aria-label="Back to My Tasks"><i className="bi bi-arrow-left"></i></Link><div><h1>Add New Task</h1><p>Create and organize your task.</p></div></div><div className="tm-add-header-actions"><button type="button" className="tm-add-notification" aria-label="Notifications"><i className="bi bi-bell"></i><span></span></button><ProfileDropdown /></div></div>
      <div className="tm-add-card"><form onSubmit={handleSubmit}>
        <div className="tm-add-field tm-add-title-field"><label htmlFor="task-title">Task Title <span>*</span></label><input id="task-title" name="title" type="text" value={task.title} onChange={handleChange} placeholder="Enter task title" required />{errors.title && <small className="text-danger">{[].concat(errors.title).join(' ')}</small>}</div>
        <div className="tm-add-field tm-add-description-field"><label htmlFor="task-description">Description</label><textarea id="task-description" name="description" value={task.description} onChange={handleChange} placeholder="Enter task description" rows="3" /></div>
        <div className="tm-add-select-grid">
          <div className="tm-add-field"><label htmlFor="task-category">Category</label><select id="task-category" name="category" value={task.category} onChange={handleChange}><option value="">No category</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div>
          <div className="tm-add-field"><label htmlFor="task-priority">Priority <span>*</span></label><select id="task-priority" name="priority" value={task.priority} onChange={handleChange} required><option value="High">High</option><option value="Medium">Medium</option><option value="Low">Low</option></select></div>
          <div className="tm-add-field"><label htmlFor="task-status">Status <span>*</span></label><select id="task-status" name="status" value={task.status} onChange={handleChange} required><option value="Pending">Pending</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option></select></div>
        </div>
        <div className="tm-add-field tm-add-due-field"><label htmlFor="task-due-date">Due Date</label><input id="task-due-date" name="due_date" type="date" value={task.due_date} onChange={handleChange} /></div>
        <div className="tm-add-form-actions"><Link to="/tasks" className="tm-add-cancel-btn">Cancel</Link><button type="submit" className="tm-add-save-btn" disabled={saving}><i className="bi bi-check2-circle"></i>{saving ? 'Saving...' : 'Save Task'}</button></div>
      </form></div>
    </section></main></div>
  );
};
export default AddTask;
