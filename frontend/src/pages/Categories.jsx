
import '../assets/css/categories.css';

import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';

import { useEffect, useState } from 'react';
import axiosInstance from '../axiosInterceptor';


const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState({});

    const [addError, setAddError] = useState({});
    const [editError, setEditError] = useState({});
    const [deleteError, setDeleteError] = useState({});
    const [listError, setListError] = useState({});

    const [searchTerm, setSearchTerm] = useState('');

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);


    // FETCH CATEGORIES
    const fetchCategories = async (page = 1) => {
        try {
            setLoading(true);
            setListError({});
            const response = await axiosInstance.get(
                'tasks/categories-with-task-count/',
                {
                    params: {
                        'page-num': page,
                    },
                }
            );
            setCategories(response.data);

        } catch (error) {
            setListError(error.response?.data || {detail: 'Unable to load categories. Please try later.',});
        } finally {
            setLoading(false);
        }
    };


    // INITIAL FETCH
    useEffect(() => {
        fetchCategories(1);
    }, []);

    // =================================
    // CATEGORY INPUT HANDLER
    // =================================
    const handleCategoryChange = (e, setErrors) => {

        const { name, value } = e.target;

        setCategory(prev => ({
            ...prev,
            [name]: value,
        }));

        setErrors(prev => ({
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

            // Reset category

            setCategory({});

            // Close modal

            closeModal();

            // Refresh categories

            await fetchCategories(1);

        } catch (error) {
            setAddError(
                error.response?.data || {detail: 'Unable to create category. Please try again.',}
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
            setEditError( error.response?.data || {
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

            // Close modal

            closeModal();

            // Refresh current page

            await fetchCategories(categories.current_page || 1);

        } catch (error) {
            setEditError( error.response?.data || {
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

            // Get current page

            const currentPage = categories.current_page || 1;

            // Calculate remaining items

            const remainingItems = categories.results.length - 1;

            // Move to previous page if current page becomes empty

            const nextPage =
                remainingItems === 0 && currentPage > 1
                    ? currentPage - 1
                    : currentPage;

            // Close modal

            closeModal();

            // Reset category

            setCategory({});

            // Refresh categories

            await fetchCategories(nextPage);

        } catch (error) {
            setDeleteError({
                    detail: 'Unable to delete category. Please try again.',
                }
            );

        } finally {

            setSubmitting(false);

        }

    };


    // =================================
    // PAGINATION
    // =================================

    const getPaginationPages = (currentPage, totalPages) => {

        const pages = [];

        if (!currentPage || !totalPages) {
            return pages;
        }

        const start = Math.max(1, currentPage - 2);
        const end = Math.min(totalPages, currentPage + 2);

        if (start > 1) {

            pages.push(1);

            if (start > 2) {
                pages.push('...');
            }

        }

        for (let page = start; page <= end; page++) {

            pages.push(page);

        }

        if (end < totalPages) {

            if (end < totalPages - 1) {
                pages.push('...');
            }

            pages.push(totalPages);

        }

        return pages;

    };


    // =================================
    // SEARCH CATEGORIES
    // =================================

    const filteredCategories = (categories.results || []).filter(
        (item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );


    // =================================
    // COMPONENT
    // =================================

    return (

        <div className="tm-categories-layout">

            <Sidebar />

            <main className="tm-categories-main">


                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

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


                {/* ================================= */}
                {/* CATEGORIES CONTENT */}
                {/* ================================= */}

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
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                    </div>


                    {/* ================================= */}
                    {/* CATEGORY TABLE */}
                    {/* ================================= */}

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
                                                {(categories.current_page - 1) *
                                                    categories.page_size + index + 1}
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
                                                        onClick={() => handleEdit(categoryItem.id)}
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </a>

                                                    {/* DELETE */}
                                                    <a
                                                        href="#delete-category-modal"
                                                        className="tm-category-delete"
                                                        aria-label="Delete category"
                                                        onClick={() => handleDeleteModal(categoryItem)}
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
                                                : listError.detail}
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>


                    {/* ================================= */}
                    {/* PAGINATION FOOTER */}
                    {/* ================================= */}

                    <div className="tm-task-table-footer">

                        <p>

                            Showing{' '}

                            <strong>

                                {categories.results?.length
                                    ? (categories.current_page - 1) *
                                        categories.page_size + 1
                                    : 0}

                                {' - '}

                                {categories.results?.length
                                    ? Math.min(
                                        categories.current_page *
                                            categories.page_size,
                                        categories.count
                                    )
                                    : 0}

                            </strong>

                            {' '}of{' '}

                            <strong>
                                {categories.count || 0}
                            </strong>

                            {' '}categories

                        </p>


                        <nav
                            className="tm-pagination"
                            aria-label="Category pages"
                        >


                            {/* PREVIOUS */}

                            <button
                                type="button"
                                disabled={!categories.previous || loading}
                                aria-label="Previous page"
                                onClick={() =>
                                    fetchCategories(categories.current_page - 1)
                                }
                            >
                                <i className="bi bi-chevron-left"></i>
                            </button>


                            {/* PAGE NUMBERS */}

                            {getPaginationPages(
                                categories.current_page,
                                categories.total_pages
                            ).map((page, index) => (

                                page === '...' ? (

                                    <span key={`ellipsis-${index}`}>
                                        ...
                                    </span>

                                ) : (

                                    <button
                                        key={page}
                                        type="button"
                                        disabled={loading}
                                        className={
                                            categories.current_page === page
                                                ? 'active'
                                                : ''
                                        }
                                        aria-current={
                                            categories.current_page === page
                                                ? 'page'
                                                : undefined
                                        }
                                        onClick={() => fetchCategories(page)}
                                    >
                                        {page}
                                    </button>

                                )

                            ))}


                            {/* NEXT */}

                            <button
                                type="button"
                                disabled={!categories.next || loading}
                                aria-label="Next page"
                                onClick={() =>
                                    fetchCategories(categories.current_page + 1)
                                }
                            >
                                <i className="bi bi-chevron-right"></i>
                            </button>


                        </nav>

                    </div>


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
                                    disabled={
                                        submitting ||
                                        !category.id
                                    }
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

                        {Object.keys(deleteError).length > 0 && (

                            <p className="text-danger">

                                {deleteError.detail }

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
