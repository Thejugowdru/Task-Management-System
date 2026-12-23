
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Select from 'react-select';

import '../assets/css/addtask.css';

import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import Loading from '../components/Loading';

import axiosInstance from '../axiosInterceptor';

const ADD_CATEGORY_VALUE = '__add_new_category__';

const EditTask = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Task state
    const [task, setTask] = useState({
        title: '',
        description: '',
        category: '',
        priority: 'Medium',
        status: 'Pending',
        due_date: ''
    });

    // Categories and loading states
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Category modal states
    const [categoryModalOpen, setCategoryModalOpen] = useState(false);
    const [categorySaving, setCategorySaving] = useState(false);

    const [newCategory, setNewCategory] = useState({
        name: '',
        description: ''
    });

    // Form errors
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

                const categoryData = categoryResponse.data;

                setCategories(
                    Array.isArray(categoryData)
                        ? categoryData
                        : categoryData.results || []
                );

                setTask({
                    ...taskResponse.data,
                    category: taskResponse.data.category
                        ? String(
                            typeof taskResponse.data.category === 'object'
                                ? taskResponse.data.category.id
                                : taskResponse.data.category
                        )
                        : ''
                });

            } catch (error) {
                toast.error(
                    error.response?.data?.detail ||
                    'Failed to load task details.'
                );

                navigate('/tasks');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id, navigate]);

    // Handle task input changes
    const handleOnChange = (event) => {
        const { name, value } = event.target;

        setTask((current) => ({
            ...current,
            [name]: value
        }));

        setErrors((current) => ({
            ...current,
            [name]: ''
        }));
    };

    // Handle category dropdown
    const handleCategoryChange = (selectedOption) => {
        if (selectedOption?.value === ADD_CATEGORY_VALUE) {
            setNewCategory({
                name: '',
                description: ''
            });

            setCategoryModalOpen(true);
            return;
        }

        setTask((current) => ({
            ...current,
            category: selectedOption
                ? String(selectedOption.value)
                : ''
        }));

        setErrors((current) => ({
            ...current,
            category: ''
        }));
    };

    // Create new category
    const handleCreateCategory = async (event) => {
        event.preventDefault();

        const name = newCategory.name.trim();

        if (!name) {
            toast.error('Please enter a category name.');
            return;
        }

        setCategorySaving(true);

        try {
            const { data } = await axiosInstance.post(
                'tasks/categories/',
                {
                    name,
                    description: newCategory.description.trim()
                }
            );

            // Add newly created category to dropdown
            setCategories((current) => [
                ...current,
                data
            ]);

            // Automatically select the new category
            setTask((current) => ({
                ...current,
                category: String(data.id)
            }));

            setErrors((current) => ({
                ...current,
                category: ''
            }));

            setCategoryModalOpen(false);

            toast.success('Category created and selected.');

        } catch (error) {
            const responseData = error.response?.data || {};

            toast.error(
                Object.values(responseData).flat().join(' ') ||
                'Unable to create category.'
            );
        } finally {
            setCategorySaving(false);
        }
    };

    // Update task
    const handleSubmit = async (event) => {
        event.preventDefault();

        setSaving(true);

        try {
            const payload = {
                title: task.title,
                description: task.description,
                category: task.category || null,
                priority: task.priority,
                status: task.status,
                due_date: task.due_date || null
            };

            await axiosInstance.patch(
                `tasks/${id}/`,
                payload
            );

            toast.success('Task updated successfully!');

            navigate('/tasks');

        } catch (error) {
            const data = error.response?.data || {};

            if (error.response?.status === 400) {
                setErrors(data);

                toast.error('Please check the submitted details.');

            } else if (error.response?.status === 404) {
                toast.error('Task not found.');

            } else {
                toast.error(
                    data.detail || 'Failed to update task.'
                );
            }
        } finally {
            setSaving(false);
        }
    };

    // Category dropdown options
    const categoryOptions = [
        {
            value: ADD_CATEGORY_VALUE,
            label: '+ Add new category'
        },
        ...categories.map((category) => ({
            value: category.id,
            label: category.name
        }))
    ];

    // Selected category
    const selectedCategory = categoryOptions.find(
        (option) =>
            String(option.value) === String(task.category) &&
            option.value !== ADD_CATEGORY_VALUE
    ) || null;

    // Category dropdown styles
    const categorySelectStyles = {
        control: (base, state) => ({
            ...base,
            minHeight: '40px',
            height: '40px',
            borderRadius: '8px',
            borderColor: state.isFocused
                ? '#7048f5'
                : '#ced7e8',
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
            color: state.isSelected
                ? '#ffffff'
                : '#24324b',
            cursor: 'pointer',
            '&:active': {
                backgroundColor: '#e5ddff'
            }
        })
    };

    // Loading screen
    if (loading) {
        return <Loading />;
    }

    return (
        <div className="tm-add-layout">

            <Sidebar />

            <main className="tm-add-main">
                <section className="tm-add-content">

                    {/* Page Header */}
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

                    {/* Edit Task Form */}
                    <div className="tm-add-card">

                        <form onSubmit={handleSubmit}>

                            {/* Task Title */}
                            <div className="tm-add-field tm-add-title-field">

                                <label htmlFor="task-title">
                                    Task Title <span>*</span>
                                </label>

                                <input
                                    id="task-title"
                                    name="title"
                                    type="text"
                                    value={task.title || ''}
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

                            {/* Description */}
                            <div className="tm-add-field tm-add-description-field">

                                <label htmlFor="task-description">
                                    Description
                                </label>

                                <textarea
                                    id="task-description"
                                    name="description"
                                    value={task.description || ''}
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

                            {/* Category, Priority and Status */}
                            <div className="tm-add-select-grid">

                                {/* Category */}
                                <div className="tm-add-field">

                                    <label htmlFor="task-category">
                                        Category <span>*</span>
                                    </label>

                                    <Select
                                        inputId="task-category"
                                        classNamePrefix="tm-category-select"
                                        options={categoryOptions}
                                        value={selectedCategory}
                                        onChange={handleCategoryChange}
                                        placeholder="Search or select category..."
                                        isSearchable
                                        isClearable
                                        noOptionsMessage={() =>
                                            'No categories found'
                                        }
                                        styles={categorySelectStyles}
                                    />

                                    {errors.category && (
                                        <small className="text-danger">
                                            {Array.isArray(errors.category)
                                                ? errors.category.join(' ')
                                                : errors.category}
                                        </small>
                                    )}

                                </div>

                                {/* Priority */}
                                <div className="tm-add-field">

                                    <label htmlFor="task-priority">
                                        Priority <span>*</span>
                                    </label>

                                    <select
                                        id="task-priority"
                                        name="priority"
                                        required
                                        value={task.priority || 'Medium'}
                                        onChange={handleOnChange}
                                    >
                                        <option value="High">High</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Low">Low</option>
                                    </select>

                                </div>

                                {/* Status */}
                                <div className="tm-add-field">

                                    <label htmlFor="task-status">
                                        Status <span>*</span>
                                    </label>

                                    <select
                                        id="task-status"
                                        name="status"
                                        required
                                        value={task.status || 'Pending'}
                                        onChange={handleOnChange}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">
                                            In Progress
                                        </option>
                                        <option value="Completed">
                                            Completed
                                        </option>
                                    </select>

                                </div>

                            </div>

                            {/* Due Date */}
                            <div className="tm-add-field tm-add-due-field">

                                <label htmlFor="task-due-date">
                                    Due Date & Time <span>*</span>
                                </label>

                                <input
                                    id="task-due-date"
                                    name="due_date"
                                    type="datetime-local"
                                    value={
                                        task.due_date
                                            ? task.due_date.slice(0, 16)
                                            : ''
                                    }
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

                            {/* Form Actions */}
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

                                    {saving
                                        ? 'Saving...'
                                        : 'Save Changes'}
                                </button>

                            </div>

                        </form>

                    </div>

                    {/* Add Category Modal */}
                    {categoryModalOpen && (

                        <div
                            className="tm-add-category-overlay"
                            onMouseDown={(event) => {
                                if (
                                    event.target === event.currentTarget &&
                                    !categorySaving
                                ) {
                                    setCategoryModalOpen(false);
                                }
                            }}
                        >

                            <section
                                className="tm-add-category-modal"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="add-category-modal-title"
                            >

                                {/* Modal Header */}
                                <div className="tm-add-category-modal-header">

                                    <div>
                                        <h2 id="add-category-modal-title">
                                            Add New Category
                                        </h2>

                                        <p>
                                            Create a category without leaving
                                            this task.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        aria-label="Close"
                                        onClick={() =>
                                            setCategoryModalOpen(false)
                                        }
                                        disabled={categorySaving}
                                    >
                                        <i className="bi bi-x-lg"></i>
                                    </button>

                                </div>

                                {/* Category Form */}
                                <form onSubmit={handleCreateCategory}>

                                    <div className="tm-add-field">

                                        <label htmlFor="new-category-name">
                                            Category Name <span>*</span>
                                        </label>

                                        <input
                                            id="new-category-name"
                                            type="text"
                                            maxLength="100"
                                            value={newCategory.name}
                                            onChange={(event) =>
                                                setNewCategory((current) => ({
                                                    ...current,
                                                    name: event.target.value
                                                }))
                                            }
                                            placeholder="Enter category name"
                                            required
                                            autoFocus
                                        />

                                    </div>

                                    <div className="tm-add-field">

                                        <label htmlFor="new-category-description">
                                            Description
                                        </label>

                                        <textarea
                                            id="new-category-description"
                                            rows="3"
                                            value={newCategory.description}
                                            onChange={(event) =>
                                                setNewCategory((current) => ({
                                                    ...current,
                                                    description: event.target.value
                                                }))
                                            }
                                            placeholder="Optional description"
                                        />

                                    </div>

                                    {/* Modal Actions */}
                                    <div className="tm-add-category-modal-actions">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setCategoryModalOpen(false)
                                            }
                                            disabled={categorySaving}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={categorySaving}
                                        >
                                            {categorySaving
                                                ? 'Creating...'
                                                : 'Create Category'}
                                        </button>

                                    </div>

                                </form>

                            </section>

                        </div>

                    )}

                </section>
            </main>

        </div>
    );
};

export default EditTask;
