
import '../assets/css/addtask.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axiosInstance from '../axiosInterceptor';
import Select from 'react-select';
import { toast } from 'react-toastify';

const AddTask = () => {
  const navigate = useNavigate();

  const [taskData, setTaskData] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'Medium',
    status: 'Pending',
    due_date: ''
  });

  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axiosInstance.get('tasks/categories/');
        setCategories(response.data);
      } catch (error) {
        console.error(error.response?.data);
        toast.error('Unable to load categories.');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Handle input changes
  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setTaskData(prev => ({
      ...prev,
      [name]: value
    }));

    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));
  };

  // Handle category selection
  const handleCategoryChange = (selectedOption) => {
    setTaskData(prev => ({
      ...prev,
      category: selectedOption ? selectedOption.value : ''
    }));

    setErrors(prev => ({
      ...prev,
      category: ''
    }));
  };

  // Submit task
  const handleOnSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    setSaving(true);
    setErrors({});

    try {
      const payload = {
        ...taskData,
        category: taskData.category || null
      };

      await axiosInstance.post('tasks/', payload);

      toast.success('Task added successfully!');
      navigate('/tasks');

    } catch (error) {
      const responseErrors = error.response?.data;

      if (responseErrors) {
        setErrors(responseErrors);
        toast.error('Please check the form fields.');
        console.log(responseErrors);
      } else {
        toast.error('Something went wrong. Please try again.');
      }

      console.error(responseErrors || error);

    } finally {
      setSaving(false);
    }
  };

  // Category options
  const categoryOptions = categories.map(category => ({
    value: category.id,
    label: category.name
  }));

  return (
    <div className="tm-add-layout">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="tm-add-main">

        <section className="tm-add-content">

          {/* PAGE HEADER */}
          <div className="tm-add-page-header">

            <div className="tm-add-page-title">

              <Link
                to="/tasks"
                className="tm-add-back"
                aria-label="Back to My Tasks"
              >
                <i className="bi bi-arrow-left"></i>
              </Link>

              <div>
                <h1>Add New Task</h1>
                <p>Create and organize your task.</p>
              </div>

            </div>

            <div className="tm-add-header-actions">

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

          </div>

          {/* TASK FORM CARD */}
          <div className="tm-add-card">

            <form onSubmit={handleOnSubmit}>

              {/* ROW 1 - TASK TITLE */}
              <div className="tm-add-field tm-add-title-field">

                <label htmlFor="task-title">
                  Task Title <span>*</span>
                </label>

                <input
                  id="task-title"
                  name="title"
                  type="text"
                  value={taskData.title}
                  placeholder="Enter task title"
                  required
                  onChange={handleOnChange}
                />

                {errors.title && (
                  <small className="text-danger">
                    {Array.isArray(errors.title)
                      ? errors.title.join(' ')
                      : errors.title}
                  </small>
                )}

              </div>


              {/* ROW 2 - PRIORITY AND STATUS */}
              <div className="tm-add-two-column-grid">

                {/* PRIORITY */}
                <div className="tm-add-field">

                  <label htmlFor="task-priority">
                    Priority <span>*</span>
                  </label>

                  <select
                    id="task-priority"
                    name="priority"
                    value={taskData.priority}
                    required
                    onChange={handleOnChange}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>

                  {errors.priority && (
                    <small className="text-danger">
                      {Array.isArray(errors.priority)
                        ? errors.priority.join(' ')
                        : errors.priority}
                    </small>
                  )}

                </div>


                {/* STATUS */}
                <div className="tm-add-field">

                  <label htmlFor="task-status">
                    Status <span>*</span>
                  </label>

                  <select
                    id="task-status"
                    name="status"
                    value={taskData.status}
                    required
                    onChange={handleOnChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                </div>

              </div>


              {/* ROW 3 - DESCRIPTION */}
              <div className="tm-add-field tm-add-description-field">

                <label htmlFor="task-description">
                  Description
                </label>

                <textarea
                  id="task-description"
                  name="description"
                  value={taskData.description}
                  placeholder="Enter task description"
                  rows="3"
                  onChange={handleOnChange}
                />

                {errors.description && (
                  <small className="text-danger">
                    {Array.isArray(errors.description)
                      ? errors.description.join(' ')
                      : errors.description}
                  </small>
                )}

              </div>


              {/* ROW 4 - CATEGORY AND DUE DATE */}
              <div className="tm-add-two-column-grid">

                {/* CATEGORY */}
                <div className="tm-add-field">

                  <label htmlFor="task-category">
                    Category
                  </label>

                  <Select
                    inputId="task-category"
                    classNamePrefix="tm-category-select"
                    options={categoryOptions}
                    value={
                      categoryOptions.find(
                        option =>
                          String(option.value) ===
                          String(taskData.category)
                      ) || null
                    }
                    onChange={handleCategoryChange}
                    placeholder={
                      loading
                        ? 'Loading categories...'
                        : 'Search or select category...'
                    }
                    isLoading={loading}
                    isDisabled={loading}
                    isSearchable
                    isClearable
                    noOptionsMessage={() => 'No categories found'}
                  />

                  {errors.category && (
                    <small className="text-danger">
                      {Array.isArray(errors.category)
                        ? errors.category.join(' ')
                        : errors.category}
                    </small>
                  )}

                </div>


                {/* DUE DATE */}
                <div className="tm-add-field tm-add-due-field">

                  <label htmlFor="task-due-date">
                    Due Date & Time
                  </label>

                  <input
                    id="task-due-date"
                    name="due_date"
                    type="datetime-local"
                    value={taskData.due_date}
                    onChange={handleOnChange}
                  />

                  {errors.due_date && (
                    <small className="text-danger">
                      {Array.isArray(errors.due_date)
                        ? errors.due_date.join(' ')
                        : errors.due_date}
                    </small>
                  )}

                </div>

              </div>


              {/* FORM BUTTONS */}
              <div className="tm-add-form-actions">

                <Link
                  to="/tasks"
                  className="tm-add-cancel-btn"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  className="tm-add-save-btn"
                  disabled={saving || loading}
                >
                  <i className="bi bi-check2-circle"></i>
                  {saving ? 'Saving...' : 'Save Task'}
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
