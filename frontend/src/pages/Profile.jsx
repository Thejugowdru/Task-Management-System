
import { useContext, useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import '../assets/css/profile.css';

import Sidebar from '../components/Sidebar';
import ProfileDropdown from '../components/ProfileDropdown';
import axiosInstance from '../axiosInterceptor';
import { AuthContext } from '../AuthProvider';


const emptyProfile = {
  first_name: '',
  last_name: '',
  email: '',
  profile_photo: '',
  date_joined: '',
};

const apiRoot = (import.meta.env.VITE_BACKEND_BASE_API || '')
  .replace(/api\/v1\/?$/, '')
  .replace(/\/$/, '');

const imageUrl = (path) => {
  if (!path) return '';

  if (path.startsWith('http')) return path;

  return `${apiRoot}${path}`;
};

const errorText = (error, fallback) => {
  const data = error.response?.data;

  if (!data) return fallback;

  const first = Object.values(data).flat()[0];

  return typeof first === 'string' ? first : fallback;
};


const Profile = () => {

  const { user, updateUser } = useContext(AuthContext);

  const [profile, setProfile] = useState(emptyProfile);
  const [form, setForm] = useState(emptyProfile);

  const [tab, setTab] = useState('profile');

  const [passwords, setPasswords] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [taskStats, setTaskStats] = useState({
    total_tasks: 0,
    completed: 0,
  });

  const fileInput = useRef(null);


  // Fetch profile and dashboard statistics
  const loadProfile = async () => {

    try {

      const [
        { data },
        { data: stats },
      ] = await Promise.all([
        axiosInstance.get('accounts/profile/'),
        axiosInstance.get('tasks/dashboard-summary/'),
      ]);

      const profileData = {
        ...emptyProfile,
        ...data,
      };

      setProfile(profileData);
      setForm(profileData);

      setTaskStats({
        total_tasks: stats.total_tasks || 0,
        completed: stats.completed || 0,
      });

      updateUser(profileData);

    } catch (error) {

      console.error('Profile loading error:', error);

      toast.error('Unable to load profile information.');

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadProfile();

    // Load once when Profile page mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps

  }, []);


  // Handle form changes
  const updateField = (event) => {

    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

  };


  // Update profile information
  const saveProfile = async (event) => {

    event.preventDefault();

    setSaving(true);

    try {

      const { data } = await axiosInstance.patch(
        'accounts/profile/',
        {
          first_name: form.first_name.trim(),
          last_name: form.last_name.trim(),
          email: form.email.trim(),
        }
      );

      const updatedUser = data.user || data;

      setProfile((current) => ({
        ...current,
        ...updatedUser,
      }));

      setForm((current) => ({
        ...current,
        ...updatedUser,
      }));

      updateUser(updatedUser);

      toast.success(
        data.message || 'Profile updated successfully.'
      );

    } catch (error) {

      console.error('Profile update error:', error);

      toast.error(
        errorText(error, 'Unable to update profile.')
      );

    } finally {

      setSaving(false);

    }

  };


  // Upload profile picture
  const uploadPhoto = async (event) => {

    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {

      toast.error('Please select an image file.');

      event.target.value = '';

      return;
    }

    if (file.size > 5 * 1024 * 1024) {

      toast.error('Image size must be 5 MB or less.');

      event.target.value = '';

      return;
    }

    const payload = new FormData();

    payload.append('profile_photo', file);

    try {

      const { data } = await axiosInstance.patch(
        'accounts/profile/',
        payload
      );

      const updatedUser = data.user || data;

      setProfile((current) => ({
        ...current,
        ...updatedUser,
      }));

      setForm((current) => ({
        ...current,
        ...updatedUser,
      }));

      updateUser(updatedUser);

      toast.success('Profile photo updated successfully.');

    } catch (error) {

      console.error('Photo upload error:', error);

      toast.error(
        errorText(error, 'Unable to upload profile photo.')
      );

    } finally {

      event.target.value = '';

    }

  };


  // Change password
  const changePassword = async (event) => {

    event.preventDefault();

    setSaving(true);

    try {

      const { data } = await axiosInstance.post(
        'accounts/change-password/',
        passwords
      );

      toast.success(
        data.message || 'Password changed successfully.'
      );

      setPasswords({
        current_password: '',
        new_password: '',
        confirm_password: '',
      });

    } catch (error) {

      console.error('Password change error:', error);

      toast.error(
        errorText(error, 'Unable to change password.')
      );

    } finally {

      setSaving(false);

    }

  };


  // Cancel profile changes
  const cancelProfile = () => {

    setForm({ ...profile });

  };


  const joined = profile.date_joined
    ? new Date(profile.date_joined).toLocaleDateString(
        'en-GB',
        {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }
      )
    : '—';


  const fullName = `${profile.first_name} ${profile.last_name}`.trim();


  return (

    <div className="tm-profile-layout">

      <Sidebar />


      <main className="tm-profile-main">


        {/* HEADER - SAME ALIGNMENT AS DASHBOARD */}

        <header className="tm-profile-topbar">

          <div className="tm-profile-welcome">

            <h1>User Profile</h1>

            <p>
              View and update your account information.
            </p>

          </div>


          <div className="tm-profile-topbar-actions">

            <button
              type="button"
              className="tm-profile-notification"
              aria-label="Notifications"
            >

              <i className="bi bi-bell" />

              <span />

            </button>


            <ProfileDropdown />

          </div>

        </header>


        {/* PROFILE CONTENT */}

        <section className="tm-profile-content">


          <div className="tm-profile-grid">


            {/* LEFT PROFILE SUMMARY */}

            <aside className="tm-profile-summary-card">


              <div className="tm-profile-avatar-wrap">

                <div className="tm-profile-large-avatar">

                  {profile.profile_photo ? (

                    <img
                      src={imageUrl(profile.profile_photo)}
                      alt="Profile"
                    />

                  ) : (

                    <i className="bi bi-person-fill" />

                  )}

                </div>


                <button
                  type="button"
                  className="tm-profile-camera"
                  aria-label="Upload profile photo"
                  onClick={() => fileInput.current?.click()}
                >

                  <i className="bi bi-camera-fill" />

                </button>


                <input
                  ref={fileInput}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={uploadPhoto}
                />

              </div>


              <h2>
                {loading ? 'Loading...' : fullName || 'Your Name'}
              </h2>


              <p className="tm-profile-summary-email">
                {profile.email}
              </p>


              <div className="tm-profile-summary-divider" />


              <div className="tm-profile-stat-row">

                <i className="bi bi-calendar-event" />

                <span>Joined On</span>

                <strong>{joined}</strong>

              </div>


              <div className="tm-profile-stat-row">

                <i className="bi bi-check-square" />

                <span>Total Tasks</span>

                <strong>{taskStats.total_tasks}</strong>

              </div>


              <div className="tm-profile-stat-row">

                <i className="bi bi-check-circle" />

                <span>Completed Tasks</span>

                <strong>{taskStats.completed}</strong>

              </div>


            </aside>


            {/* RIGHT PROFILE FORM */}

            <section className="tm-profile-form-card">


              <div
                className="tm-profile-tabs"
                role="tablist"
                aria-label="Profile settings"
              >

                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'profile'}
                  className={tab === 'profile' ? 'active' : ''}
                  onClick={() => setTab('profile')}
                >

                  <i className="bi bi-person" />

                  Profile Information

                </button>


                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'password'}
                  className={tab === 'password' ? 'active' : ''}
                  onClick={() => setTab('password')}
                >

                  <i className="bi bi-lock" />

                  Change Password

                </button>

              </div>


              {tab === 'profile' ? (


                <form onSubmit={saveProfile}>


                  <div className="tm-profile-fields-grid">


                    <div className="tm-profile-field">

                      <label htmlFor="profile-first-name">
                        First Name <span>*</span>
                      </label>

                      <input
                        id="profile-first-name"
                        name="first_name"
                        type="text"
                        value={form.first_name}
                        onChange={updateField}
                        required
                        maxLength={100}
                      />

                    </div>


                    <div className="tm-profile-field">

                      <label htmlFor="profile-last-name">
                        Last Name
                      </label>

                      <input
                        id="profile-last-name"
                        name="last_name"
                        type="text"
                        value={form.last_name}
                        onChange={updateField}
                        maxLength={100}
                      />

                    </div>


                    <div className="tm-profile-field tm-profile-email-field">

                      <label htmlFor="profile-email">
                        Email Address <span>*</span>
                      </label>

                      <input
                        id="profile-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={updateField}
                        required
                      />

                    </div>


                  </div>


                  <div className="tm-profile-actions">


                    <button
                      type="button"
                      className="tm-profile-cancel"
                      onClick={cancelProfile}
                    >

                      Cancel

                    </button>


                    <button
                      type="submit"
                      className="tm-profile-save"
                      disabled={saving || loading}
                    >

                      <i className="bi bi-floppy" />

                      {saving ? 'Saving...' : 'Update Profile'}

                    </button>


                  </div>


                </form>


              ) : (


                <form onSubmit={changePassword}>


                  <div className="tm-profile-password-fields">


                    {[
                      ['current_password', 'Current Password'],
                      ['new_password', 'New Password'],
                      ['confirm_password', 'Confirm New Password'],
                    ].map(([name, label]) => (

                      <div className="tm-profile-field" key={name}>

                        <label htmlFor={name}>
                          {label} <span>*</span>
                        </label>

                        <input
                          id={name}
                          name={name}
                          type="password"
                          autoComplete="new-password"
                          value={passwords[name]}
                          onChange={(event) =>
                            setPasswords((current) => ({
                              ...current,
                              [name]: event.target.value,
                            }))
                          }
                          required
                          minLength={
                            name === 'current_password'
                              ? undefined
                              : 8
                          }
                        />

                      </div>

                    ))}


                  </div>


                  <p className="tm-profile-password-hint">

                    Your new password must contain at least 8 characters.

                  </p>


                  <div className="tm-profile-actions">


                    <button
                      type="button"
                      className="tm-profile-cancel"
                      onClick={() =>
                        setPasswords({
                          current_password: '',
                          new_password: '',
                          confirm_password: '',
                        })
                      }
                    >

                      Cancel

                    </button>


                    <button
                      type="submit"
                      className="tm-profile-save"
                      disabled={saving}
                    >

                      {saving ? 'Updating...' : 'Update Password'}

                    </button>


                  </div>


                </form>


              )}


            </section>


          </div>


        </section>


      </main>

    </div>

  );

};


export default Profile;
