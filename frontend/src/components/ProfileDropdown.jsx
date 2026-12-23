import { useEffect, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInterceptor";
import { AuthContext } from "../AuthProvider";

const ProfileDropdown = ({ className = "" }) => {
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { user, setIsLoggedIn, setUser } = useContext(AuthContext);

  // Close the dropdown when the user clicks or taps outside it.
  useEffect(() => {
    const closeOnOutsideInteraction = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        dropdownRef.current.open = false;
      }
    };

    const closeOnEscape = (event) => {
      if (event.key === "Escape" && dropdownRef.current) {
        dropdownRef.current.open = false;
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideInteraction);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideInteraction);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const getProfileImage = (photo) => {
    if (!photo) return null;
    if (/^https?:\/\//i.test(photo)) return photo;

    const base = (import.meta.env.VITE_BACKEND_BASE_API || "")
      .replace(/api\/v1\/?$/, "")
      .replace(/\/$/, "");

    return `${base}${photo.startsWith("/") ? photo : `/${photo}`}`;
  };

  const handleLogout = async () => {
    try {
      const refresh = localStorage.getItem("refreshToken");
      if (refresh) {
        await axiosInstance.post("accounts/logout/", { refresh });
      }
    } catch (error) {
      console.error("Logout error:", error.response?.data || error.message);
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      setUser?.(null);
      setIsLoggedIn(false);
      navigate("/login");
    }
  };

  const fullName = `${user?.first_name || ""} ${user?.last_name || ""}`.trim();

  return (
    <details ref={dropdownRef} className={`tm-profile-dropdown ${className}`}>
      <summary className="tm-profile-trigger">
        <span className="tm-profile-avatar">
          {user?.profile_photo ? (
            <img src={getProfileImage(user.profile_photo)} alt="Profile" />
          ) : (
            <i className="bi bi-person-fill"></i>
          )}
        </span>

        <span className="tm-profile-name">{fullName || "User"}</span>
        <i className="bi bi-chevron-down tm-profile-chevron"></i>
      </summary>

      <div className="tm-profile-menu">
        <Link to="/profile" className="tm-profile-menu-link" onClick={() => { if (dropdownRef.current) dropdownRef.current.open = false; }}>
          <i className="bi bi-person"></i>
          <span>Profile</span>
        </Link>

        <button type="button" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right"></i>
          <span>Logout</span>
        </button>
      </div>
    </details>
  );
};

export default ProfileDropdown;
