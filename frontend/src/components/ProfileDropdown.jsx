import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInterceptor";
import { useContext } from "react";
import { AuthContext } from "../AuthProvider";

const ProfileDropdown = ({ className = "" }) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)

  const handleLogout = async () => {
    try {
      const response = await axiosInstance.post("accounts/logout/", {refresh: localStorage.getItem("refreshToken")})
  
    } catch (error) {
      console.error(error.response.data)
    }
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    setIsLoggedIn(false)
    navigate("/login");
  }

  return (
    <details className={`tm-profile-dropdown ${className}`}>
      <summary className="tm-profile-trigger">
        <span className="tm-profile-avatar">
          <i className="bi bi-person-fill"></i>
        </span>

        <span className="tm-profile-name">
          {user?.first_name} {user?.last_name} {!user&&"User"}
        </span>

        <i className="bi bi-chevron-down tm-profile-chevron"></i>
      </summary>

      <div className="tm-profile-menu">
        <button type="button">
          <i className="bi bi-person"></i>
          <span>Profile</span>
        </button>

        <button type="button" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right"></i>
          <span>Logout</span>
        </button>
      </div>
    </details>
  );
};

export default ProfileDropdown;
