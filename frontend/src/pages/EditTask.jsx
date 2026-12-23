
import '../assets/css/addtask.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import Loading from '../components/Loading';

import {useParams, Link, useNavigate} from 'react-router-dom';

import { useEffect, useState } from 'react';
import axiosInstance from '../axiosInterceptor';
import { toast } from 'react-toastify';
import Select from 'react-select';

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Task state
  const [task, setTask] = useState({});

  // Other states
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});


  // Fetch task and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [taskResponse, categoryResponse] = await Promise.all([
          axiosInstance.get(`tasks/${id}/`),
          axiosInstance.get('tasks/categories/')
        ]);
        setTask(taskResponse.data);
        setCategories(categoryResponse.data);

      } catch (error) {
        toast.error('Failed to load task details.');
        navigate("/tasks")
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);


  // Handle input changes
  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setTask({...task, [name]: value});

    // Clear individual field error
    setErrors({...errors, [name]: ''});

  };


  // Update task using PATCH
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const payload = {
        title: task.title,
        description: task.description,
        category: task.category,
        priority: task.priority,
        status: task.status,
        due_date: task.due_date
      };
      await axiosInstance.patch(`tasks/${id}/`, payload);
      toast.success('Task updated successfully!');
      navigate('/tasks');
    } catch (error) {
      console.error('Update Error:', error);
      if (error.response?.status === 400) {
        setErrors(error.response.data);
        toast.error('Please check the submitted details.');
      } else if (error.response?.status === 404) {
        toast.error('Task not found.');
      } else {
        toast.error(
          error.response?.data?.detail ||
          'Failed to update task.'
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // Loading screen
  if (loading) {
    return <Loading />
  }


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
                <h1>Edit Task</h1>
                <p>Update your task details.</p>
              </div>

            </div>


            {/* HEADER ACTIONS */}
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


          {/* EDIT TASK CARD */}
          <div className="tm-add-card">

            <form onSubmit={handleSubmit}>


              {/* TASK TITLE */}
              <div className="tm-add-field tm-add-title-field">

                <label htmlFor="task-title">
                  Task Title <span>*</span>
                </label>

                <input
                  id="task-title"
                  name="title"
                  type="text"
                  value={task.title}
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


              {/* DESCRIPTION */}
              <div className="tm-add-field tm-add-description-field">

                <label htmlFor="task-description">
                  Description
                </label>

                <textarea
                  id="task-description"
                  name="description"
                  value={task.description}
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


              {/* SELECT FIELDS */}
              <div className="tm-add-select-grid">


                {/* CATEGORY */}
                <div className="tm-add-field">

                  <label htmlFor="task-category">
                    Category <span>*</span>
                  </label>

                  <Select
                    inputId="task-category"
                    classNamePrefix="tm-category-select"
                    options={categories.map(category => ({
                      value: category.id,
                      label: category.name
                    }))}
                    value={
                      categories
                        .map(category => ({
                          value: category.id,
                          label: category.name
                        }))
                        .find(option => String(option.value) === String(task.category)) || null
                    }
                    onChange={(selectedOption) => {
                      setTask({
                        ...task,
                        category: selectedOption ? selectedOption.value : ''
                      });

                      setErrors({
                        ...errors,
                        category: ''
                      });
                    }}
                    placeholder="Search or select category..."
                    isSearchable
                    isClearable
                    noOptionsMessage={() => 'No categories found'}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        minHeight: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        borderColor: state.isFocused ? '#7048f5' : '#ced7e8',
                        boxShadow: state.isFocused
                          ? '0 0 0 3px rgba(112, 72, 245, 0.12)'
                          : 'none',
                        '&:hover': {
                          borderColor: '#7048f5'
                        },
                        fontSize: '14px',
                        cursor: 'pointer'
                      }),
                      valueContainer: (base) => ({
                        ...base,
                        padding: '0 12px',
                        height: '40px'
                      }),
                      input: (base) => ({
                        ...base,
                        margin: 0,
                        padding: 0,
                        color: '#24324b',
                        width: '100%'
                      }),
                      placeholder: (base) => ({
                        ...base,
                        color: '#718096'
                      }),
                      singleValue: (base) => ({
                        ...base,
                        color: '#24324b'
                      }),
                      indicatorsContainer: (base) => ({
                        ...base,
                        height: '40px'
                      }),
                      dropdownIndicator: (base) => ({
                        ...base,
                        color: '#64748b',
                        padding: '8px'
                      }),
                      clearIndicator: (base) => ({
                        ...base,
                        padding: '8px'
                      }),
                      menu: (base) => ({
                        ...base,
                        zIndex: 20,
                        borderRadius: '8px',
                        overflow: 'hidden',
                        boxShadow: '0 5px 18px rgba(0, 0, 0, 0.12)'
                      }),
                      menuList: (base) => ({
                        ...base,
                        padding: '5px'
                      }),
                      option: (base, state) => ({
                        ...base,
                        borderRadius: '5px',
                        fontSize: '14px',
                        padding: '10px 12px',
                        backgroundColor: state.isSelected
                          ? '#7048f5'
                          : state.isFocused
                            ? '#f0ebff'
                            : '#ffffff',
                        color: state.isSelected ? '#ffffff' : '#24324b',
                        cursor: 'pointer',
                        '&:active': {
                          backgroundColor: '#e5ddff'
                        }
                      })
                    }}
                  />

                  {errors.category && (
                    <small className="text-danger">
                      {Array.isArray(errors.category)
                        ? errors.category.join(' ')
                        : errors.category}
                    </small>
                  )}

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
                    value={task.priority}
                    onChange={handleOnChange}
                  >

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
                    value={task.status}
                    onChange={handleOnChange}
                  >

                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>

                  </select>

                </div>

              </div>


              {/* DUE DATE */}
              <div className="tm-add-field tm-add-due-field">

                <label htmlFor="task-due-date">
                  Due Date & Time <span>*</span>
                </label>

                <input
                  id="task-due-date"
                  name="due_date"
                  type="datetime-local"
                  value={task.due_date ? task.due_date.slice(0, 16) : ''}
                  required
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


              {/* FORM ACTIONS */}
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
                  disabled={saving}
                >

                  <i className="bi bi-check2-circle"></i>

                  {saving ? 'Saving...' : 'Save Changes'}

                </button>

              </div>

            </form>

          </div>

        </section>

      </main>

    </div>

  );

};

export default EditTask;
