
import React, { useContext } from 'react';
import "../assets/css/navbar.css";
import '../assets/css/responsive.css';
import { AuthContext } from '../AuthProvider';
import { Link, useNavigate } from 'react-router-dom'
import axiosInstance from '../axiosInterceptor';

const Navbar = () => {
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)
  const navigate = useNavigate();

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
    navigate("/login")
  }
  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid px-4">

        {/* Brand */}
        <Link className="navbar-brand fw-bold" to={"/"}>
          <i className="bi bi-clipboard-check me-2"></i>
          TaskManager
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#Navbar"
          aria-controls="Navbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="Navbar">

          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link" to={"/"}>Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to={"/features"}>Features</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to={"/about"}>About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to={"/contact"}>Contact</Link>
            </li>
          </ul>

          {/* Authentication Buttons */}
          <div className="d-flex gap-2 nav-auth">
            {isLoggedIn?(
              <>
                <Link to={"/dashboard"} className="btn nav-dashboard">
                  Dashboard
                </Link>

                <button onClick={handleLogout} className="btn nav-logout">
                  Logout
                </button>                  
              </>
            ):(
              <>
                <Link to={"/login"} className="btn nav-login">
                  Login
                </Link>

                <Link to={"/register"} className="btn nav-register">
                  Register
                </Link>              
              </>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;