import '../assets/css/profile.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';

const Profile = () => {
  return (
    <div className="tm-profile-layout">
      <Sidebar />

      <main className="tm-profile-main">
        <header className="tm-profile-topbar">
          <div className="tm-profile-topbar-actions">
            <button type="button" className="tm-profile-notification" aria-label="Notifications">
              <i className="bi bi-bell"></i><span></span>
            </button>
            <ProfileDropdown />
          </div>
        </header>

        <section className="tm-profile-content">
          <div className="tm-profile-heading">
            <h1>User Profile</h1>
            <p>View and update your account information.</p>
          </div>

          <div className="tm-profile-grid">
            <aside className="tm-profile-summary-card">
              <div className="tm-profile-avatar-wrap">
                <div className="tm-profile-large-avatar"><i className="bi bi-person-fill"></i></div>
                <span className="tm-profile-camera"><i className="bi bi-camera-fill"></i></span>
              </div>
              <h2>Theju B.R.</h2>
              <p className="tm-profile-summary-email">theju.br@example.com</p>
              <div className="tm-profile-summary-divider"></div>
              <div className="tm-profile-stat-row">
                <i className="bi bi-calendar-event"></i><span>Joined On</span><strong>26 Oct 2026</strong>
              </div>
              <div className="tm-profile-stat-row">
                <i className="bi bi-check-square"></i><span>Total Tasks</span><strong>24</strong>
              </div>
              <div className="tm-profile-stat-row">
                <i className="bi bi-check-circle"></i><span>Completed Tasks</span><strong>10</strong>
              </div>
            </aside>

            <section className="tm-profile-form-card">
              <div className="tm-profile-tabs" role="tablist" aria-label="Profile settings">
                <button type="button" role="tab" aria-selected="true" className="active">
                  <i className="bi bi-person"></i> Profile Information
                </button>
                <button type="button" role="tab" aria-selected="false">
                  <i className="bi bi-lock"></i> Change Password
                </button>
              </div>

              <form>
                <div className="tm-profile-fields-grid">
                  <div className="tm-profile-field">
                    <label htmlFor="profile-first-name">First Name <span>*</span></label>
                    <input id="profile-first-name" name="firstName" type="text" placeholder="Theju" required />
                  </div>
                  <div className="tm-profile-field">
                    <label htmlFor="profile-last-name">Last Name <span>*</span></label>
                    <input id="profile-last-name" name="lastName" type="text" placeholder="B.R." required />
                  </div>
                  <div className="tm-profile-field tm-profile-email-field">
                    <label htmlFor="profile-email">Email Address <span>*</span></label>
                    <input id="profile-email" name="email" type="email" placeholder="theju.br@example.com" required />
                  </div>
                </div>
                <div className="tm-profile-actions">
                  <button type="button" className="tm-profile-cancel">Cancel</button>
                  <button type="submit" className="tm-profile-save">
                    <i className="bi bi-floppy"></i> Update Profile
                  </button>
                </div>
              </form>


            </section>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Profile;
