import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import '../assets/css/categories.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import Loading from '../components/Loading';
import axiosInstance from '../axiosInterceptor';

const emptyForm = { name: '', description: '' };
const getError = (error) => {
  const data = error.response?.data;
  if (!data) return 'Something went wrong. Please try again.';
  if (typeof data === 'string') return data;
  return Object.values(data).flat().join(' ');
};

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchCategories = useCallback(async () => {
    try {
      let page = 1;
      let allCategories = [];
      let hasNext = true;
      while (hasNext) {
        const { data } = await axiosInstance.get('tasks/categories-with-task-count/', { params: { 'page-num': page, 'page-size': 20 } });
        if (Array.isArray(data)) { allCategories = data; hasNext = false; }
        else { allCategories = allCategories.concat(data.results || []); hasNext = Boolean(data.next); page += 1; }
      }
      setCategories(allCategories);
    } catch (error) {
      toast.error(getError(error));
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const filteredCategories = useMemo(() => categories.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  ), [categories, search]);

  const openCreate = () => { setForm(emptyForm); setModal('create'); };
  const openEdit = (category) => { setForm({ name: category.name, description: category.description || '' }); setModal(category); };
  const closeModal = () => { if (!saving) setModal(null); };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (modal === 'create') {
        await axiosInstance.post('tasks/categories/', form);
        toast.success('Category created successfully.');
      } else {
        await axiosInstance.patch(`tasks/category/${modal.id}/`, form);
        toast.success('Category updated successfully.');
      }
      setModal(null);
      await fetchCategories();
    } catch (error) { toast.error(getError(error)); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await axiosInstance.delete(`tasks/category/${deleteTarget.id}/`);
      toast.success('Category deleted successfully.');
      setDeleteTarget(null);
      await fetchCategories();
    } catch (error) { toast.error(getError(error)); }
    finally { setSaving(false); }
  };

  if (loading) return <Loading />;

  return (
    <div className="tm-categories-layout">
      <Sidebar />
      <main className="tm-categories-main">
        <header className="tm-categories-topbar">
          <div className="tm-categories-welcome"><h1>Task Categories</h1><p>Create and manage task categories.</p></div>
          <div className="tm-categories-topbar-actions">
            <button type="button" className="tm-categories-notification" aria-label="Notifications"><i className="bi bi-bell"></i><span></span></button>
            <ProfileDropdown />
          </div>
        </header>

        <section className="tm-categories-content">
          <div className="tm-categories-content-actions">
            <button type="button" className="tm-category-add-btn" onClick={openCreate}><i className="bi bi-plus-lg"></i> Add Category</button>
          </div>
          <div className="tm-category-search"><i className="bi bi-search"></i><input type="search" placeholder="Search by category name..." aria-label="Search categories" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
          <div className="tm-category-table-wrap">
            <table className="tm-category-table">
              <thead><tr><th scope="col">#</th><th scope="col">Category Name</th><th scope="col">Total Tasks</th><th scope="col">Actions</th></tr></thead>
              <tbody>
                {filteredCategories.map((category, index) => (
                  <tr key={category.id}>
                    <td>{index + 1}</td><td className="tm-category-name">{category.name}</td><td className="tm-category-count">{category.task_count ?? 0}</td>
                    <td><div className="tm-category-actions">
                      <button type="button" className="tm-category-edit" aria-label={`Edit ${category.name}`} onClick={() => openEdit(category)}><i className="bi bi-pencil"></i></button>
                      <button type="button" className="tm-category-delete" aria-label={`Delete ${category.name}`} onClick={() => setDeleteTarget(category)}><i className="bi bi-trash3"></i></button>
                    </div></td>
                  </tr>
                ))}
                {!filteredCategories.length && <tr><td colSpan="4" className="text-center py-4">{search ? 'No matching categories found.' : 'No categories created yet.'}</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        {modal && <div className="tm-category-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
          <section className="tm-category-modal" role="dialog" aria-modal="true" aria-labelledby="category-modal-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className={`bi ${modal === 'create' ? 'bi-plus-lg' : 'bi-pencil-square'}`}></i></span>
              <div className="tm-category-modal-title-wrap"><h2 id="category-modal-title">{modal === 'create' ? 'Add Category' : 'Edit Category'}</h2><p>{modal === 'create' ? 'Create a category for organizing tasks.' : 'Update the category details.'}</p></div>
              <button type="button" className="tm-category-modal-close" aria-label="Close popup" onClick={closeModal}><i className="bi bi-x-lg"></i></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="tm-category-modal-field"><label htmlFor="category-name">Category Name <span>*</span></label><div className="tm-category-input-group"><i className="bi bi-tag"></i><input id="category-name" name="name" type="text" maxLength="100" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></div></div>
              <div className="tm-category-modal-field"><label htmlFor="category-description">Description</label><div className="tm-category-textarea-group"><i className="bi bi-card-text"></i><textarea id="category-description" rows="3" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></div></div>
              <div className="tm-category-modal-actions"><button type="button" className="tm-category-cancel-btn" onClick={closeModal} disabled={saving}>Cancel</button><button type="submit" className="tm-category-submit-btn" disabled={saving}><i className="bi bi-check-lg"></i> {saving ? 'Saving...' : modal === 'create' ? 'Create Category' : 'Save Changes'}</button></div>
            </form>
          </section>
        </div>}

        {deleteTarget && <div className="tm-category-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setDeleteTarget(null); }}>
          <section className="tm-category-modal tm-category-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-category-title">
            <div className="tm-category-modal-header"><span className="tm-category-modal-icon"><i className="bi bi-trash3"></i></span><div className="tm-category-modal-title-wrap"><h2 id="delete-category-title">Delete Category?</h2><p>Are you sure you want to delete <strong>{deleteTarget.name}</strong>?</p></div><button type="button" className="tm-category-modal-close" aria-label="Close popup" onClick={() => setDeleteTarget(null)} disabled={saving}><i className="bi bi-x-lg"></i></button></div>
            <div className="tm-category-modal-actions"><button type="button" className="tm-category-cancel-btn" onClick={() => setDeleteTarget(null)} disabled={saving}>Cancel</button><button type="button" className="tm-category-confirm-delete" onClick={handleDelete} disabled={saving}>{saving ? 'Deleting...' : 'Delete Category'}</button></div>
          </section>
        </div>}
      </main>
    </div>
  );
};
export default Categories;
