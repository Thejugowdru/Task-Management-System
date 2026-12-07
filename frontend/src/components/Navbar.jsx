
import React from 'react';
import "../assets/css/navbar.css";
import '../assets/css/responsive.css';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid px-4">

        {/* Brand */}
        <a className="navbar-brand fw-bold" href="/">
          <i className="bi bi-clipboard-check me-2"></i>
          TaskManager
        </a>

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
              <a className="nav-link" href="/">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/features">Features</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/about">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/contact">Contact</a>
            </li>
          </ul>

          {/* Authentication Buttons */}
          <div className="d-flex gap-2 nav-auth">
            <a href="/login" className="btn nav-login">
              Login
            </a>

            <a href="/register" className="btn nav-register">
              Register
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;