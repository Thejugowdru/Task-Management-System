
import React, {
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import '../assets/css/navbar.css';
import '../assets/css/responsive.css';

import { AuthContext } from '../AuthProvider';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosInterceptor';


const Navbar = () => {

  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  const navigate = useNavigate();

  const navbarRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);


  // Close menu when clicking outside Navbar
  useEffect(() => {

    const handleOutsideClick = (event) => {

      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }

    };


    // Close menu using Escape key
    const handleEscape = (event) => {

      if (event.key === 'Escape') {
        setMenuOpen(false);
      }

    };


    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);


    return () => {

      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);

    };

  }, []);


  // Close menu when navigation link is clicked
  const closeMenu = () => {
    setMenuOpen(false);
  };


  // Logout
  const handleLogout = async () => {

    try {

      await axiosInstance.post(
        'accounts/logout/',
        {
          refresh: localStorage.getItem('refreshToken'),
        }
      );

    } catch (error) {

      console.error(
        'Logout error:',
        error.response?.data || error.message
      );

    } finally {

      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');

      setIsLoggedIn(false);
      setMenuOpen(false);

      navigate('/login');

    }

  };


  return (

    <>

      {/* Mobile backdrop */}

      {menuOpen && (

        <div
          className="navbar-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />

      )}


      <nav
        ref={navbarRef}
        className={`navbar navbar-expand-lg navbar-dark ${
          menuOpen ? 'navbar-menu-open' : ''
        }`}
      >

        <div className="container-fluid px-4">


          {/* Brand */}

          <Link
            className="navbar-brand fw-bold"
            to="/"
            onClick={closeMenu}
          >

            <i className="bi bi-clipboard-check me-2"></i>

            TaskManager

          </Link>


          {/* Mobile Toggle */}

          <button
            className={`navbar-toggler ${
              menuOpen ? 'active' : ''
            }`}
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-controls="Navbar"
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
          >

            {menuOpen ? (

              <i className="bi bi-x-lg navbar-close-icon"></i>

            ) : (

              <span className="navbar-toggler-icon"></span>

            )}

          </button>


          {/* Navigation Links */}

          <div
            className={`collapse navbar-collapse ${
              menuOpen ? 'show' : ''
            }`}
            id="Navbar"
          >

            <ul className="navbar-nav mx-auto">

              <li className="nav-item">

                <Link
                  className="nav-link"
                  to="/"
                  onClick={closeMenu}
                >
                  Home
                </Link>

              </li>


              <li className="nav-item">

                <Link
                  className="nav-link"
                  to="/features"
                  onClick={closeMenu}
                >
                  Features
                </Link>

              </li>


              <li className="nav-item">

                <Link
                  className="nav-link"
                  to="/about"
                  onClick={closeMenu}
                >
                  About
                </Link>

              </li>


              <li className="nav-item">

                <Link
                  className="nav-link"
                  to="/contact"
                  onClick={closeMenu}
                >
                  Contact
                </Link>

              </li>

            </ul>


            {/* Authentication Buttons */}

            <div className="d-flex gap-2 nav-auth">

              {isLoggedIn ? (

                <>

                  <Link
                    to="/dashboard"
                    className="btn nav-dashboard"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </Link>


                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn nav-logout"
                  >
                    Logout
                  </button>

                </>

              ) : (

                <>

                  <Link
                    to="/login"
                    className="btn nav-login"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>


                  <Link
                    to="/register"
                    className="btn nav-register"
                    onClick={closeMenu}
                  >
                    Register
                  </Link>

                </>

              )}

            </div>


          </div>


        </div>

      </nav>

    </>

  );

};


export default Navbar;
