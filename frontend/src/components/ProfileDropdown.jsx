const ProfileDropdown = ({ className = "" }) => {
  return (
    <details className={`tm-profile-dropdown ${className}`}>
      <summary className="tm-profile-trigger">
        <span className="tm-profile-avatar"><i className="bi bi-person-fill"></i></span>
        <span className="tm-profile-name">Theju B.R.</span>
        <i className="bi bi-chevron-down tm-profile-chevron"></i>
      </summary>
      <div className="tm-profile-menu">
        <a href="/profile"><i className="bi bi-person"></i><span>Profile</span></a>
        <a href="/logout"><i className="bi bi-box-arrow-right"></i><span>Logout</span></a>
      </div>
    </details>
  );
};
export default ProfileDropdown;
