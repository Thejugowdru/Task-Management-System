import '../assets/css/categories.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';

const Categories = () => {
  return (
    <div className="tm-categories-layout">
      <Sidebar />

      <main className="tm-categories-main">
        <header className="tm-categories-topbar">
          <div className="tm-categories-welcome">
            <h1>Task Categories</h1>
            <p>Create and manage task categories.</p>
          </div>
          <div className="tm-categories-topbar-actions">
            <button type="button" className="tm-categories-notification" aria-label="Notifications">
              <i className="bi bi-bell"></i>
              <span></span>
            </button>
            <ProfileDropdown />
          </div>
        </header>

        <section className="tm-categories-content">
          <div className="tm-categories-content-actions">
            <a href="#add-category-modal" className="tm-category-add-btn">
              <i className="bi bi-plus-lg"></i>
              Add Category
            </a>
          </div>

          <div className="tm-category-search">
            <i className="bi bi-search"></i>
            <input type="search" placeholder="Search by category name..." aria-label="Search categories" />
          </div>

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
                <tr>
                  <td>1</td>
                  <td className="tm-category-name">Development</td>
                  <td className="tm-category-count">8</td>
                  <td>
                    <div className="tm-category-actions">
                      <a href="#edit-development-modal" className="tm-category-edit" aria-label="Edit Development">
                        <i className="bi bi-pencil"></i>
                      </a>
                      <a href="#delete-development-modal" className="tm-category-delete" aria-label="Delete Development">
                        <i className="bi bi-trash3"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td className="tm-category-name">Design</td>
                  <td className="tm-category-count">5</td>
                  <td>
                    <div className="tm-category-actions">
                      <a href="#edit-design-modal" className="tm-category-edit" aria-label="Edit Design">
                        <i className="bi bi-pencil"></i>
                      </a>
                      <a href="#delete-design-modal" className="tm-category-delete" aria-label="Delete Design">
                        <i className="bi bi-trash3"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>3</td>
                  <td className="tm-category-name">Documentation</td>
                  <td className="tm-category-count">4</td>
                  <td>
                    <div className="tm-category-actions">
                      <a href="#edit-documentation-modal" className="tm-category-edit" aria-label="Edit Documentation">
                        <i className="bi bi-pencil"></i>
                      </a>
                      <a href="#delete-documentation-modal" className="tm-category-delete" aria-label="Delete Documentation">
                        <i className="bi bi-trash3"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>4</td>
                  <td className="tm-category-name">DevOps</td>
                  <td className="tm-category-count">3</td>
                  <td>
                    <div className="tm-category-actions">
                      <a href="#edit-devops-modal" className="tm-category-edit" aria-label="Edit DevOps">
                        <i className="bi bi-pencil"></i>
                      </a>
                      <a href="#delete-devops-modal" className="tm-category-delete" aria-label="Delete DevOps">
                        <i className="bi bi-trash3"></i>
                      </a>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="tm-category-footer">
            <p>Showing 1 – 4 of 4 categories</p>
            <div className="tm-category-pagination">
              <button type="button" disabled aria-label="Previous page">
                <i className="bi bi-chevron-left"></i>
              </button>
              <button type="button" className="active" aria-current="page">1</button>
              <button type="button" disabled aria-label="Next page">
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </section>

        {/* Add Category Popup */}
        <div id="add-category-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal" role="dialog" aria-modal="true" aria-labelledby="add-category-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon">
                <i className="bi bi-folder-plus"></i>
              </span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="add-category-title">Add New Category</h2>
                <p>Create a category to organize your tasks.</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup">
                <i className="bi bi-x-lg"></i>
              </a>
            </div>

            <form>
              <div className="tm-category-modal-field">
                <label htmlFor="new-category-name">Category Name <span>*</span></label>
                <div className="tm-category-input-group">
                  <i className="bi bi-tag"></i>
                  <input id="new-category-name" name="name" type="text" placeholder="Enter category name" required />
                </div>
              </div>

              <div className="tm-category-modal-field">
                <label htmlFor="new-category-description">Description</label>
                <div className="tm-category-textarea-group">
                  <i className="bi bi-card-text"></i>
                  <textarea id="new-category-description" name="description" rows="3" placeholder="Enter category description (optional)"></textarea>
                </div>
              </div>

              <div className="tm-category-modal-actions">
                <a href="#" className="tm-category-cancel-btn">Cancel</a>
                <button type="submit" className="tm-category-submit-btn">
                  <i className="bi bi-check-lg"></i> Create Category
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Edit Development Popup */}
        <div id="edit-development-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal" role="dialog" aria-modal="true" aria-labelledby="edit-development-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-pencil-square"></i></span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="edit-development-title">Edit Category</h2>
                <p>Update the category details.</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup"><i className="bi bi-x-lg"></i></a>
            </div>
            <form>
              <div className="tm-category-modal-field">
                <label htmlFor="edit-development-name">Category Name <span>*</span></label>
                <div className="tm-category-input-group"><i className="bi bi-tag"></i><input id="edit-development-name" name="name" type="text" defaultValue="Development" required /></div>
              </div>
              <div className="tm-category-modal-field">
                <label htmlFor="edit-development-description">Description</label>
                <div className="tm-category-textarea-group"><i className="bi bi-card-text"></i><textarea id="edit-development-description" name="description" rows="3" defaultValue="Core development and application feature tasks." /></div>
              </div>
              <div className="tm-category-modal-actions">
                <a href="#" className="tm-category-cancel-btn">Cancel</a>
                <button type="submit" className="tm-category-submit-btn"><i className="bi bi-check-lg"></i> Save Changes</button>
              </div>
            </form>
          </section>
        </div>

        {/* Edit Design Popup */}
        <div id="edit-design-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal" role="dialog" aria-modal="true" aria-labelledby="edit-design-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-pencil-square"></i></span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="edit-design-title">Edit Category</h2>
                <p>Update the category details.</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup"><i className="bi bi-x-lg"></i></a>
            </div>
            <form>
              <div className="tm-category-modal-field">
                <label htmlFor="edit-design-name">Category Name <span>*</span></label>
                <div className="tm-category-input-group"><i className="bi bi-tag"></i><input id="edit-design-name" name="name" type="text" defaultValue="Design" required /></div>
              </div>
              <div className="tm-category-modal-field">
                <label htmlFor="edit-design-description">Description</label>
                <div className="tm-category-textarea-group"><i className="bi bi-card-text"></i><textarea id="edit-design-description" name="description" rows="3" defaultValue="UI, UX and visual design tasks." /></div>
              </div>
              <div className="tm-category-modal-actions">
                <a href="#" className="tm-category-cancel-btn">Cancel</a>
                <button type="submit" className="tm-category-submit-btn"><i className="bi bi-check-lg"></i> Save Changes</button>
              </div>
            </form>
          </section>
        </div>

        {/* Edit Documentation Popup */}
        <div id="edit-documentation-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal" role="dialog" aria-modal="true" aria-labelledby="edit-documentation-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-pencil-square"></i></span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="edit-documentation-title">Edit Category</h2>
                <p>Update the category details.</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup"><i className="bi bi-x-lg"></i></a>
            </div>
            <form>
              <div className="tm-category-modal-field">
                <label htmlFor="edit-documentation-name">Category Name <span>*</span></label>
                <div className="tm-category-input-group"><i className="bi bi-tag"></i><input id="edit-documentation-name" name="name" type="text" defaultValue="Documentation" required /></div>
              </div>
              <div className="tm-category-modal-field">
                <label htmlFor="edit-documentation-description">Description</label>
                <div className="tm-category-textarea-group"><i className="bi bi-card-text"></i><textarea id="edit-documentation-description" name="description" rows="3" defaultValue="Project documentation and technical writing tasks." /></div>
              </div>
              <div className="tm-category-modal-actions">
                <a href="#" className="tm-category-cancel-btn">Cancel</a>
                <button type="submit" className="tm-category-submit-btn"><i className="bi bi-check-lg"></i> Save Changes</button>
              </div>
            </form>
          </section>
        </div>

        {/* Edit DevOps Popup */}
        <div id="edit-devops-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal" role="dialog" aria-modal="true" aria-labelledby="edit-devops-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-pencil-square"></i></span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="edit-devops-title">Edit Category</h2>
                <p>Update the category details.</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup"><i className="bi bi-x-lg"></i></a>
            </div>
            <form>
              <div className="tm-category-modal-field">
                <label htmlFor="edit-devops-name">Category Name <span>*</span></label>
                <div className="tm-category-input-group"><i className="bi bi-tag"></i><input id="edit-devops-name" name="name" type="text" defaultValue="DevOps" required /></div>
              </div>
              <div className="tm-category-modal-field">
                <label htmlFor="edit-devops-description">Description</label>
                <div className="tm-category-textarea-group"><i className="bi bi-card-text"></i><textarea id="edit-devops-description" name="description" rows="3" defaultValue="Deployment, infrastructure and environment tasks." /></div>
              </div>
              <div className="tm-category-modal-actions">
                <a href="#" className="tm-category-cancel-btn">Cancel</a>
                <button type="submit" className="tm-category-submit-btn"><i className="bi bi-check-lg"></i> Save Changes</button>
              </div>
            </form>
          </section>
        </div>

        {/* Delete Development Confirmation */}
        <div id="delete-development-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal tm-category-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-development-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-trash3"></i></span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="delete-development-title">Delete Category?</h2>
                <p>Are you sure you want to delete Development?</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup"><i className="bi bi-x-lg"></i></a>
            </div>
            <div className="tm-category-modal-actions">
              <a href="#" className="tm-category-cancel-btn">Cancel</a>
              <a href="#" className="tm-category-confirm-delete">Delete Category</a>
            </div>
          </section>
        </div>

        {/* Delete Design Confirmation */}
        <div id="delete-design-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal tm-category-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-design-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-trash3"></i></span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="delete-design-title">Delete Category?</h2>
                <p>Are you sure you want to delete Design?</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup"><i className="bi bi-x-lg"></i></a>
            </div>
            <div className="tm-category-modal-actions">
              <a href="#" className="tm-category-cancel-btn">Cancel</a>
              <a href="#" className="tm-category-confirm-delete">Delete Category</a>
            </div>
          </section>
        </div>

        {/* Delete Documentation Confirmation */}
        <div id="delete-documentation-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal tm-category-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-documentation-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-trash3"></i></span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="delete-documentation-title">Delete Category?</h2>
                <p>Are you sure you want to delete Documentation?</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup"><i className="bi bi-x-lg"></i></a>
            </div>
            <div className="tm-category-modal-actions">
              <a href="#" className="tm-category-cancel-btn">Cancel</a>
              <a href="#" className="tm-category-confirm-delete">Delete Category</a>
            </div>
          </section>
        </div>

        {/* Delete DevOps Confirmation */}
        <div id="delete-devops-modal" className="tm-category-modal-overlay">
          <section className="tm-category-modal tm-category-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-devops-title">
            <div className="tm-category-modal-header">
              <span className="tm-category-modal-icon"><i className="bi bi-trash3"></i></span>
              <div className="tm-category-modal-title-wrap">
                <h2 id="delete-devops-title">Delete Category?</h2>
                <p>Are you sure you want to delete DevOps?</p>
              </div>
              <a href="#" className="tm-category-modal-close" aria-label="Close popup"><i className="bi bi-x-lg"></i></a>
            </div>
            <div className="tm-category-modal-actions">
              <a href="#" className="tm-category-cancel-btn">Cancel</a>
              <a href="#" className="tm-category-confirm-delete">Delete Category</a>
            </div>
          </section>
        </div>

      </main>
    </div>
  );
};

export default Categories;
