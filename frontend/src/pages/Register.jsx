
import React from 'react';
import '../assets/css/auth.css';
import '../assets/css/responsive.css';
import LaptopImage from '../assets/Desk Scene.png';
import Navbar from '../components/Navbar';

const Register = () => {
  return (
    <>
      <Navbar />
      <div className="auth-page">
        <main className="auth-content">
          <div className="container-fluid px-4 px-lg-5">
            <div className="row align-items-center g-4">

              {/* Left Section */}
              <div className="col-lg-5">
                <div className="auth-left">

                  <h1>Create Your Account</h1>

                  <p>
                    Join TaskManager and start managing
                    your tasks efficiently.
                  </p>

                  <div className="auth-benefit">
                    <span className="benefit-icon">
                      <i className="bi bi-check2-square"></i>
                    </span>
                    <span>Organize your work</span>
                  </div>

                  <div className="auth-benefit">
                    <span className="benefit-icon">
                      <i className="bi bi-bar-chart-line"></i>
                    </span>
                    <span>Track your progress</span>
                  </div>

                  <div className="auth-benefit">
                    <span className="benefit-icon">
                      <i className="bi bi-lightning-charge"></i>
                    </span>
                    <span>Be more productive</span>
                  </div>

                  <div className="auth-illustration">
                    <img
                      src={LaptopImage}
                      alt="Task management illustration"
                    />
                  </div>

                </div>
              </div>

              {/* Right Section */}
              <div className="col-lg-7">
                <div className="auth-card">

                  <div className="auth-card-body">

                    <h2>Register</h2>

                    <p className="auth-description">
                      Create a new account to get started.
                    </p>

                    <form>

                      <div className="row g-3">

                        {/* First Name */}
                        <div className="col-md-6">
                          <label className="form-label">
                            First Name <span>*</span>
                          </label>

                          <div className="auth-input-group">
                            <i className="bi bi-person"></i>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter first name"
                              required
                            />
                          </div>
                        </div>

                        {/* Last Name */}
                        <div className="col-md-6">
                          <label className="form-label">
                            Last Name <span>*</span>
                          </label>

                          <div className="auth-input-group">
                            <i className="bi bi-person"></i>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter last name"
                              required
                            />
                          </div>
                        </div>

                        {/* Email */}
                        <div className="col-12">
                          <label className="form-label">
                            Email Address <span>*</span>
                          </label>

                          <div className="auth-input-group">
                            <i className="bi bi-envelope"></i>
                            <input
                              type="email"
                              className="form-control"
                              placeholder="Enter your email"
                              required
                            />
                          </div>
                        </div>

                        {/* Password */}
                        <div className="col-12">
                          <label className="form-label">
                            Password <span>*</span>
                          </label>

                          <div className="auth-input-group">
                            <i className="bi bi-lock"></i>
                            <input
                              type="password"
                              className="form-control"
                              placeholder="Enter password"
                              required
                            />
                            <i className="bi bi-eye-slash password-icon"></i>
                          </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="col-12">
                          <label className="form-label">
                            Confirm Password <span>*</span>
                          </label>

                          <div className="auth-input-group">
                            <i className="bi bi-lock"></i>
                            <input
                              type="password"
                              className="form-control"
                              placeholder="Confirm your password"
                              required
                            />
                            <i className="bi bi-eye password-icon"></i>
                          </div>
                        </div>

                        {/* Register Button */}
                        <div className="col-12 mt-4">
                          <button
                            type="submit"
                            className="auth-submit-btn"
                          >
                            <i className="bi bi-person-plus me-2"></i>
                            Create Account
                          </button>
                        </div>

                      </div>

                    </form>

                    <p className="auth-bottom-text">
                      Already have an account?
                      <a href="/login">Login</a>
                    </p>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Register;