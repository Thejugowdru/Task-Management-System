import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import '../assets/css/profile.css';
import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import Loading from '../components/Loading';
import axiosInstance from '../axiosInterceptor';
import { AuthContext } from '../AuthProvider';

const getError = (error) => {
  const data = error.response?.data;
  if (!data) return 'Something went wrong. Please try again.';
  if (typeof data === 'string') return data;
  return Object.values(data).flat().join(' ');
};
const getProfileImage = (photo) => {
  if (!photo) return null;
  if (/^https?:\/\//i.test(photo)) return photo;
  const base = (import.meta.env.VITE_BACKEND_BASE_API || '').replace(/api\/v1\/?$/, '').replace(/\/$/, '');
  return `${base}${photo.startsWith('/') ? photo : `/${photo}`}`;
};

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [profile, setProfile] = useState({ first_name: '', last_name: '', email: '', profile_photo: null, date_joined: null });
  const [photoFile, setPhotoFile] = useState(null);
  const [taskSummary, setTaskSummary] = useState({ total_tasks: 0, completed: 0 });
  const [activeTab, setActiveTab] = useState('profile');
  const [password, setPassword] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState({ current_password: false, new_password: false, confirm_password: false });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [profileResponse, summaryResponse] = await Promise.all([
          axiosInstance.get('accounts/profile/'),
          axiosInstance.get('tasks/dashboard-summary/'),
        ]);
        const result = profileResponse.data?.user || profileResponse.data;
        setTaskSummary({ total_tasks: summaryResponse.data?.total_tasks || 0, completed: summaryResponse.data?.completed || 0 });
        setProfile({ first_name: result.first_name || '', last_name: result.last_name || '', email: result.email || '', profile_photo: result.profile_photo || null, date_joined: result.date_joined || null });
        updateUser(result);
      } catch (error) { toast.error(getError(error)); }
      finally { setLoading(false); }
    };
    fetchProfile();
  }, [updateUser]);

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = new FormData();
      payload.append('first_name', profile.first_name);
      payload.append('last_name', profile.last_name);
      payload.append('email', profile.email);
      if (photoFile) payload.append('profile_photo', photoFile);
      const { data } = await axiosInstance.patch('accounts/profile/', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      const updated = data?.user || data;
      setProfile((current) => ({ ...current, ...updated }));
      updateUser(updated);
      setPhotoFile(null);
      toast.success(data?.message || 'Profile updated successfully.');
    } catch (error) { toast.error(getError(error)); }
    finally { setSaving(false); }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const { data } = await axiosInstance.post('accounts/change-password/', password);
      toast.success(data?.message || 'Password changed successfully.');
      setPassword({ current_password: '', new_password: '', confirm_password: '' });
    } catch (error) { toast.error(getError(error)); }
    finally { setSaving(false); }
  };

  if (loading) return <Loading />;
  const joined = profile.date_joined ? new Date(profile.date_joined).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-';
  const photo = photoFile ? URL.createObjectURL(photoFile) : getProfileImage(profile.profile_photo);

  return (
    <div className="tm-profile-layout">
      <Sidebar />
      <main className="tm-profile-main">
        <header className="tm-profile-topbar">
          <div className="tm-profile-heading">
            <h1>User Profile</h1>
            <p>View and update your account information.</p>
          </div>
          <div className="tm-profile-topbar-actions">
            <button type="button" className="tm-profile-notification" aria-label="Notifications"><i className="bi bi-bell"></i><span></span></button>
            <ProfileDropdown />
          </div>
        </header>
        <section className="tm-profile-content">
          <div className="tm-profile-grid">
            <aside className="tm-profile-summary-card">
              <div className="tm-profile-avatar-wrap"><div className="tm-profile-large-avatar">{photo ? <img src={photo} alt="Profile" /> : <i className="bi bi-person-fill"></i>}</div><label className="tm-profile-camera" htmlFor="profile-photo-upload" title="Choose profile photo"><i className="bi bi-camera-fill"></i></label><input id="profile-photo-upload" type="file" accept="image/*" hidden onChange={(event) => setPhotoFile(event.target.files?.[0] || null)} /></div>
              <h2>{`${profile.first_name} ${profile.last_name}`.trim() || 'User'}</h2>
              <p className="tm-profile-summary-email">{profile.email}</p>
              <div className="tm-profile-summary-divider"></div>
              <div className="tm-profile-stat-row"><i className="bi bi-calendar-event"></i><span>Joined On</span><strong>{joined}</strong></div>
              <div className="tm-profile-stat-row"><i className="bi bi-check-square"></i><span>Total Tasks</span><strong>{taskSummary.total_tasks}</strong></div>
              <div className="tm-profile-stat-row"><i className="bi bi-check-circle"></i><span>Completed Tasks</span><strong>{taskSummary.completed}</strong></div>
            </aside>

            <section className="tm-profile-form-card">
              <div className="tm-profile-tabs" role="tablist" aria-label="Profile settings">
                <button type="button" role="tab" aria-selected={activeTab === 'profile'} className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}><i className="bi bi-person"></i> Profile Information</button>
                <button type="button" role="tab" aria-selected={activeTab === 'password'} className={activeTab === 'password' ? 'active' : ''} onClick={() => setActiveTab('password')}><i className="bi bi-lock"></i> Change Password</button>
              </div>

              {activeTab === 'profile' ? <form onSubmit={handleProfileSubmit}>
                <div className="tm-profile-fields-grid">
                  <div className="tm-profile-field"><label htmlFor="profile-first-name">First Name <span>*</span></label><input id="profile-first-name" name="first_name" type="text" value={profile.first_name} onChange={(event) => setProfile({ ...profile, first_name: event.target.value })} required /></div>
                  <div className="tm-profile-field"><label htmlFor="profile-last-name">Last Name</label><input id="profile-last-name" name="last_name" type="text" value={profile.last_name} onChange={(event) => setProfile({ ...profile, last_name: event.target.value })} /></div>
                  <div className="tm-profile-field tm-profile-email-field"><label htmlFor="profile-email">Email Address <span>*</span></label><input id="profile-email" name="email" type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} required /></div>
                </div>
                <div className="tm-profile-actions"><button type="button" className="tm-profile-cancel" onClick={() => { setProfile((current) => ({ ...current, first_name: user?.first_name || '', last_name: user?.last_name || '', email: user?.email || '' })); setPhotoFile(null); }}>Cancel</button><button type="submit" className="tm-profile-save" disabled={saving}><i className="bi bi-floppy"></i> {saving ? 'Saving...' : 'Update Profile'}</button></div>
              </form> : <form onSubmit={handlePasswordSubmit}>
                <div className="tm-profile-fields-grid tm-profile-password-fields">
                  <div className="tm-profile-field tm-profile-email-field"><label htmlFor="current-password">Current Password <span>*</span></label><div className="tm-password-input-wrap"><input id="current-password" type={visiblePasswords.current_password ? 'text' : 'password'} autoComplete="current-password" value={password.current_password} onChange={(event) => setPassword({ ...password, current_password: event.target.value })} required /><button type="button" className="tm-password-toggle" aria-label={visiblePasswords.current_password ? 'Hide current password' : 'Show current password'} onClick={() => setVisiblePasswords((state) => ({ ...state, current_password: !state.current_password }))}><i className={`bi ${visiblePasswords.current_password ? 'bi-eye-slash' : 'bi-eye'}`}></i></button></div></div>
                  <div className="tm-profile-field"><label htmlFor="new-password">New Password <span>*</span></label><div className="tm-password-input-wrap"><input id="new-password" type={visiblePasswords.new_password ? 'text' : 'password'} autoComplete="new-password" minLength="8" value={password.new_password} onChange={(event) => setPassword({ ...password, new_password: event.target.value })} required /><button type="button" className="tm-password-toggle" aria-label={visiblePasswords.new_password ? 'Hide new password' : 'Show new password'} onClick={() => setVisiblePasswords((state) => ({ ...state, new_password: !state.new_password }))}><i className={`bi ${visiblePasswords.new_password ? 'bi-eye-slash' : 'bi-eye'}`}></i></button></div></div>
                  <div className="tm-profile-field"><label htmlFor="confirm-password">Confirm New Password <span>*</span></label><div className="tm-password-input-wrap"><input id="confirm-password" type={visiblePasswords.confirm_password ? 'text' : 'password'} autoComplete="new-password" minLength="8" value={password.confirm_password} onChange={(event) => setPassword({ ...password, confirm_password: event.target.value })} required /><button type="button" className="tm-password-toggle" aria-label={visiblePasswords.confirm_password ? 'Hide confirm password' : 'Show confirm password'} onClick={() => setVisiblePasswords((state) => ({ ...state, confirm_password: !state.confirm_password }))}><i className={`bi ${visiblePasswords.confirm_password ? 'bi-eye-slash' : 'bi-eye'}`}></i></button></div></div>
                </div>
                <div className="tm-profile-actions"><button type="button" className="tm-profile-cancel" onClick={() => setPassword({ current_password: '', new_password: '', confirm_password: '' })}>Clear</button><button type="submit" className="tm-profile-save" disabled={saving}><i className="bi bi-lock"></i> {saving ? 'Updating...' : 'Change Password'}</button></div>
              </form>}
            </section>
          </div>
        </section>
      </main>
    </div>
  );
};
export default Profile;
