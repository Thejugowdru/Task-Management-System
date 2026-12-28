
import '../assets/css/categories.css';

import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';

import { useEffect, useState } from 'react';
import axiosInstance from '../axiosInterceptor';

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [categoryPage, setCategoryPage] = useState({ results: [], count: 0, current_page: 1, total_pages: 1, page_size: window.matchMedia('(max-width: 767.98px)').matches ? 5 : 10, next: null, previous: null });
    const [category, setCategory] = useState({});

    const [addError, setAddError] = useState({});
    const [editError, setEditError] = useState({});
    const [deleteError, setDeleteError] = useState({});
    const [listError, setListError] = useState({});

    const [searchTerm, setSearchTerm] = useState('');

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const media = window.matchMedia('(max-width: 767.98px)');
        const updatePageSize = () => {
            const nextSize = media.matches ? 5 : 10;
            setCategoryPage((current) => current.page_size === nextSize
                ? current
                : { ...current, page_size: nextSize, current_page: 1 });
        };
        updatePageSize();
        media.addEventListener?.('change', updatePageSize);
        return () => media.removeEventListener?.('change', updatePageSize);
    }, []);

    // =================================
    // FETCH ALL CATEGORIES
    // =================================

    const fetchCategories = async (page = 1) => {
        try {
            setLoading(true);
            setListError({});

            const response = await axiosInstance.get(
                'tasks/categories-with-task-count/',
                {
                    params: {
                        'page-num': page,
                        'page-size': categoryPage.page_size || 10,
                        ...(searchTerm.trim() ? { search: searchTerm.trim() } : {}),
                    },
                }
            );
            const data = response.data;

            // Supports both paginated and non-paginated Django responses.
            if (Array.isArray(data)) {
                setCategories(data);
                setCategoryPage({ results: data, count: data.length, current_page: 1, total_pages: 1, page_size: data.length || 10, next: null, previous: null });
            } else {
                const results = data.results || [];
                setCategories(results);
                setCategoryPage({
                    results,
                    count: data.count ?? results.length,
                    current_page: data.current_page ?? page,
                    total_pages: data.total_pages ?? 1,
                    page_size: data.page_size ?? 10,
                    next: data.next ?? null,
                    previous: data.previous ?? null,
                });
            }

        } catch (error) {
            setListError(
                error.response?.data || {
                    detail: 'Unable to load categories. Please try later.',
                }
            );
        } finally {
            setLoading(false);
        }
    };

    // =================================
    // INITIAL FETCH
    // =================================

    useEffect(() => {
        const timer = window.setTimeout(() => {
            fetchCategories(1);
        }, 350);

        return () => window.clearTimeout(timer);
    }, [categoryPage.page_size, searchTerm]);

    // =================================
    // CATEGORY INPUT HANDLER
    // =================================

    const handleCategoryChange = (e, setErrors) => {
        const { name, value } = e.target;

        setCategory((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: undefined,
            detail: undefined,
            non_field_errors: undefined,
        }));
    };

    // =================================
    // CLOSE MODAL
    // =================================

    const closeModal = () => {
        window.location.hash = '';
    };

    // =================================
    // ADD CATEGORY MODAL
    // =================================

    const handleAddModal = () => {
        setCategory({});
        setAddError({});
    };

    // =================================
    // ADD CATEGORY
    // =================================

    const handleAddSubmit = async (e) => {
        e.preventDefault();

        if (!category.name?.trim()) {
            setAddError({
                name: ['Category name is required.'],
            });
            return;
        }

        try {
            setSubmitting(true);
            setAddError({});

            await axiosInstance.post(
                'tasks/categories/',
                {
                    name: category.name.trim(),
                    description: category.description?.trim() || '',
                }
            );

            setCategory({});
            closeModal();

            // Refresh all categories
            await fetchCategories();

        } catch (error) {
            setAddError(
                error.response?.data || {
                    detail: 'Unable to create category. Please try again.',
                }
            );
        } finally {
            setSubmitting(false);
        }
    };

    // =================================
    // FETCH SINGLE CATEGORY FOR EDIT
    // =================================

    const handleEdit = async (id) => {
        setCategory({});
        setEditError({});

        try {
            const response = await axiosInstance.get(
                `tasks/category/${id}/`
            );

            setCategory(response.data);

        } catch (error) {
            setEditError(
                error.response?.data || {
                    detail: 'Unable to load category details.',
                }
            );
        }
    };

    // =================================
    // UPDATE CATEGORY
    // =================================

    const handleEditSubmit = async (e) => {
        e.preventDefault();

        if (!category.id) return;

        if (!category.name?.trim()) {
            setEditError({
                name: ['Category name is required.'],
            });
            return;
        }

        try {
            setSubmitting(true);
            setEditError({});

            await axiosInstance.patch(
                `tasks/category/${category.id}/`,
                {
                    name: category.name.trim(),
                    description: category.description?.trim() || '',
                }
            );

            closeModal();

            // Refresh all categories
            await fetchCategories();

        } catch (error) {
            setEditError(
                error.response?.data || {
                    detail: 'Unable to update category. Please try again.',
                }
            );
        } finally {
            setSubmitting(false);
        }
    };

    // =================================
    // DELETE CATEGORY MODAL
    // =================================

    const handleDeleteModal = (categoryItem) => {
        setCategory(categoryItem);
        setDeleteError({});
    };

    // =================================
    // DELETE CATEGORY
    // =================================

    const handleDelete = async () => {
        if (!category.id) return;

        try {
            setSubmitting(true);
            setDeleteError({});

            await axiosInstance.delete(
                `tasks/category/${category.id}/`
            );

            closeModal();
            setCategory({});

            // Refresh all categories
            await fetchCategories();

        } catch (error) {
            setDeleteError(
                error.response?.data || {
                    detail: 'Unable to delete category. Please try again.',
                }
            );
        } finally {
            setSubmitting(false);
        }
    };

    // =================================
    // SEARCH CATEGORIES
    // =================================

    // Search is performed by the API across all categories, not only
    // the records currently loaded for the visible page.
    const filteredCategories = categories;

    const getCategoryPages = () => {
        const total = categoryPage.total_pages || 1;
        const current = categoryPage.current_page || 1;
        const start = Math.max(1, Math.min(current - 2, total - 4));
        return Array.from({ length: Math.max(0, Math.min(5, total)) }, (_, index) => start + index);
    };

    // =================================
    // COMPONENT
    // =================================

    return (
        <div className="tm-categories-layout">

            <Sidebar />

            <main className="tm-categories-main">

                {/* HEADER */}

                <header className="tm-categories-topbar">

                    <div className="tm-categories-welcome">
                        <h1>Task Categories</h1>

                        <p>
                            Create and manage task categories.
                        </p>
                    </div>

                    <div className="tm-categories-topbar-actions">

                        <button
                            type="button"
                            className="tm-categories-notification"
                            aria-label="Notifications"
                        >
                            <i className="bi bi-bell"></i>
                            <span></span>
                        </button>

                        <ProfileDropdown />

                    </div>

                </header>

                {/* CATEGORIES CONTENT */}

                <section className="tm-categories-content">

                    {/* ADD CATEGORY BUTTON */}

                    <div className="tm-categories-content-actions">

                        <a
                            href="#add-category-modal"
                            className="tm-category-add-btn"
                            onClick={handleAddModal}
                        >
                            <i className="bi bi-plus-lg"></i>
                            Add Category
                        </a>

                    </div>

                    {/* SEARCH */}

                    <div className="tm-category-search">

                        <i className="bi bi-search"></i>

                        <input
                            type="search"
                            placeholder="Search by category name..."
                            aria-label="Search categories"
                            value={searchTerm}
                            onChange={(e) => { setSearchTerm(e.target.value); setCategoryPage((prev) => ({ ...prev, current_page: 1 })); }}
                        />

                    </div>

                    {/* MOBILE CATEGORY CARDS */}

                    <div className="tm-category-mobile-cards">
                        {loading ? (
                            <div className="tm-category-mobile-empty">Loading categories...</div>
                        ) : filteredCategories.length > 0 ? (
                            filteredCategories.map((categoryItem, index) => (
                                <article className="tm-category-mobile-card" key={categoryItem.id}>
                                    <div className="tm-category-mobile-card-top">
                                        <div className="tm-category-mobile-icon">
                                            <i className="bi bi-folder2"></i>
                                        </div>
                                        <div className="tm-category-mobile-heading">
                                            <h2>{categoryItem.name}</h2>
                                        </div>
                                        <div className="tm-category-mobile-count">
                                            <strong>{categoryItem.task_count ?? 0}</strong>
                                            <span>Tasks</span>
                                        </div>
                                    </div>
                                    {categoryItem.description && (
                                        <p className="tm-category-mobile-description">{categoryItem.description}</p>
                                    )}
                                    <div className="tm-category-mobile-actions">
                                        <a
                                            href="#edit-category-modal"
                                            className="tm-category-mobile-edit"
                                            onClick={() => handleEdit(categoryItem.id)}
                                        >
                                            <i className="bi bi-pencil"></i> Edit
                                        </a>
                                        <a
                                            href="#delete-category-modal"
                                            className="tm-category-mobile-delete"
                                            onClick={() => handleDeleteModal(categoryItem)}
                                        >
                                            <i className="bi bi-trash3"></i> Delete
                                        </a>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="tm-category-mobile-empty">
                                {searchTerm ? 'No matching categories found.' : listError.detail || 'No categories found.'}
                            </div>
                        )}
                    </div>

                    {/* DESKTOP CATEGORY TABLE */}

                    <div className="tm-category-table-wrap">

                        <table className="tm-category-table">

                            <thead>
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">Category Name</th>
                                    <th scope="col">Total Tasks</th>
                                    <th scope="col">Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="4" className="text-center">
                                            Loading categories...
                                        </td>
                                    </tr>

                                ) : filteredCategories.length > 0 ? (

                                    filteredCategories.map((categoryItem, index) => (

                                        <tr key={categoryItem.id}>

                                            <td>
                                                {index + 1}
                                            </td>

                                            <td className="tm-category-name">
                                                {categoryItem.name}
                                            </td>

                                            <td className="tm-category-count">
                                                {categoryItem.task_count}
                                            </td>

                                            <td>

                                                <div className="tm-category-actions">

                                                    {/* EDIT */}

                                                    <a
                                                        href="#edit-category-modal"
                                                        className="tm-category-edit"
                                                        aria-label="Edit category"
                                                        onClick={() =>
                                                            handleEdit(categoryItem.id)
                                                        }
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </a>

                                                    {/* DELETE */}

                                                    <a
                                                        href="#delete-category-modal"
                                                        className="tm-category-delete"
                                                        aria-label="Delete category"
                                                        onClick={() =>
                                                            handleDeleteModal(categoryItem)
                                                        }
                                                    >
                                                        <i className="bi bi-trash3"></i>
                                                    </a>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="4" className="text-center">
                                            {searchTerm
                                                ? 'No matching categories found.'
                                                : listError.detail || 'No categories found.'}
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                    {/* PAGINATION */}
                    {categoryPage.total_pages > 1 && (
                        <div className="tm-task-table-footer tm-pagination-only">
                            <nav className="tm-pagination" aria-label="Category pages">
                                <button type="button" disabled={!categoryPage.previous || loading} aria-label="Previous page" onClick={() => fetchCategories(categoryPage.current_page - 1)}>
                                    <i className="bi bi-chevron-left"></i>
                                </button>
                                {getCategoryPages().map((page) => (
                                    <button key={page} type="button" className={categoryPage.current_page === page ? 'active' : ''} disabled={loading} aria-current={categoryPage.current_page === page ? 'page' : undefined} onClick={() => fetchCategories(page)}>
                                        {page}
                                    </button>
                                ))}
                                <button type="button" disabled={!categoryPage.next || loading} aria-label="Next page" onClick={() => fetchCategories(categoryPage.current_page + 1)}>
                                    <i className="bi bi-chevron-right"></i>
                                </button>
                            </nav>
                        </div>
                    )}

                </section>

                {/* ================================= */}
                {/* ADD CATEGORY MODAL */}
                {/* ================================= */}

                <div
                    id="add-category-modal"
                    className="tm-category-modal-overlay"
                >

                    <section
                        className="tm-category-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="add-category-title"
                    >

                        <div className="tm-category-modal-header">

                            <span className="tm-category-modal-icon">
                                <i className="bi bi-folder-plus"></i>
                            </span>

                            <div className="tm-category-modal-title-wrap">

                                <h2 id="add-category-title">
                                    Add New Category
                                </h2>

                                <p>
                                    Create a category to organize your tasks.
                                </p>

                            </div>

                            <a
                                href="#"
                                className="tm-category-modal-close"
                                aria-label="Close popup"
                            >
                                <i className="bi bi-x-lg"></i>
                            </a>

                        </div>

                        <form onSubmit={handleAddSubmit}>

                            {/* CATEGORY NAME */}

                            <div className="tm-category-modal-field">

                                <label htmlFor="new-category-name">
                                    Category Name <span>*</span>
                                </label>

                                <div className="tm-category-input-group">

                                    <i className="bi bi-tag"></i>

                                    <input
                                        id="new-category-name"
                                        name="name"
                                        type="text"
                                        placeholder="Enter category name"
                                        value={category.name || ''}
                                        onChange={(e) =>
                                            handleCategoryChange(e, setAddError)
                                        }
                                        required
                                    />

                                </div>

                                <small className="text-danger">
                                    {addError.name}
                                </small>

                            </div>

                            {/* DESCRIPTION */}

                            <div className="tm-category-modal-field">

                                <label htmlFor="new-category-description">
                                    Description
                                </label>

                                <div className="tm-category-textarea-group">

                                    <i className="bi bi-card-text"></i>

                                    <textarea
                                        id="new-category-description"
                                        name="description"
                                        rows="3"
                                        placeholder="Enter category description (optional)"
                                        value={category.description || ''}
                                        onChange={(e) =>
                                            handleCategoryChange(e, setAddError)
                                        }
                                    />

                                </div>

                            </div>

                            {/* GENERAL ERROR */}

                            {addError.detail && (
                                <p className="text-danger">
                                    {addError.detail}
                                </p>
                            )}

                            {/* ACTIONS */}

                            <div className="tm-category-modal-actions">

                                <a
                                    href="#"
                                    className="tm-category-cancel-btn"
                                >
                                    Cancel
                                </a>

                                <button
                                    type="submit"
                                    className="tm-category-submit-btn"
                                    disabled={submitting}
                                >

                                    <i className="bi bi-check-lg"></i>

                                    {submitting
                                        ? 'Creating...'
                                        : 'Create Category'}

                                </button>

                            </div>

                        </form>

                    </section>

                </div>

                {/* ================================= */}
                {/* EDIT CATEGORY MODAL */}
                {/* ================================= */}

                <div
                    id="edit-category-modal"
                    className="tm-category-modal-overlay"
                >

                    <section
                        className="tm-category-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="edit-category-title"
                    >

                        <div className="tm-category-modal-header">

                            <span className="tm-category-modal-icon">
                                <i className="bi bi-pencil-square"></i>
                            </span>

                            <div className="tm-category-modal-title-wrap">

                                <h2 id="edit-category-title">
                                    Edit Category
                                </h2>

                                <p>
                                    Update the category details.
                                </p>

                            </div>

                            <a
                                href="#"
                                className="tm-category-modal-close"
                                aria-label="Close popup"
                            >
                                <i className="bi bi-x-lg"></i>
                            </a>

                        </div>

                        <form onSubmit={handleEditSubmit}>

                            {/* CATEGORY NAME */}

                            <div className="tm-category-modal-field">

                                <label htmlFor="edit-category-name">
                                    Category Name <span>*</span>
                                </label>

                                <div className="tm-category-input-group">

                                    <i className="bi bi-tag"></i>

                                    <input
                                        id="edit-category-name"
                                        name="name"
                                        type="text"
                                        value={category.name || ''}
                                        onChange={(e) =>
                                            handleCategoryChange(e, setEditError)
                                        }
                                        required
                                    />

                                </div>

                                <small className="text-danger">
                                    {editError.name}
                                </small>

                            </div>

                            {/* DESCRIPTION */}

                            <div className="tm-category-modal-field">

                                <label htmlFor="edit-category-description">
                                    Description
                                </label>

                                <div className="tm-category-textarea-group">

                                    <i className="bi bi-card-text"></i>

                                    <textarea
                                        id="edit-category-description"
                                        name="description"
                                        rows="3"
                                        value={category.description || ''}
                                        onChange={(e) =>
                                            handleCategoryChange(e, setEditError)
                                        }
                                    />

                                </div>

                            </div>

                            {/* GENERAL ERROR */}

                            {editError.detail && (
                                <p className="text-danger">
                                    {editError.detail}
                                </p>
                            )}

                            {/* ACTIONS */}

                            <div className="tm-category-modal-actions">

                                <a
                                    href="#"
                                    className="tm-category-cancel-btn"
                                >
                                    Cancel
                                </a>

                                <button
                                    type="submit"
                                    className="tm-category-submit-btn"
                                    disabled={submitting || !category.id}
                                >
                                    <i className="bi bi-check-lg"></i>
                                    Save Changes
                                </button>

                            </div>

                        </form>

                    </section>

                </div>

                {/* ================================= */}
                {/* DELETE CATEGORY MODAL */}
                {/* ================================= */}

                <div
                    id="delete-category-modal"
                    className="tm-category-modal-overlay"
                >

                    <section
                        className="tm-category-modal tm-category-delete-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-category-title"
                    >

                        <div className="tm-category-modal-header">

                            <span className="tm-category-modal-icon">
                                <i className="bi bi-trash3"></i>
                            </span>

                            <div className="tm-category-modal-title-wrap">

                                <h2 id="delete-category-title">
                                    Delete Category?
                                </h2>

                                <p>
                                    Are you sure you want to delete this category?
                                </p>

                                <strong>
                                    {category.name}
                                </strong>

                            </div>

                            <a
                                href="#"
                                className="tm-category-modal-close"
                                aria-label="Close popup"
                            >
                                <i className="bi bi-x-lg"></i>
                            </a>

                        </div>

                        {/* DELETE ERROR */}

                        {deleteError.detail && (
                            <p className="text-danger">
                                {deleteError.detail}
                            </p>
                        )}

                        {/* ACTIONS */}

                        <div className="tm-category-modal-actions">

                            <a
                                href="#"
                                className="tm-category-cancel-btn"
                            >
                                Cancel
                            </a>

                            <button
                                type="button"
                                className="tm-category-confirm-delete"
                                onClick={handleDelete}
                                disabled={submitting || !category.id}
                            >
                                {submitting
                                    ? 'Deleting...'
                                    : 'Delete Category'}
                            </button>

                        </div>

                    </section>

                </div>

            </main>

        </div>
    );
};

export default Categories;
