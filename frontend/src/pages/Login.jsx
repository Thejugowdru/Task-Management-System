
import React from 'react';
import '../assets/css/auth.css';
import '../assets/css/responsive.css';
import LaptopImage from '../assets/Desk Scene.png';
import Navbar from '../components/Navbar';

const Login = () => {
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

                  <h1>Welcome Back!</h1>

                  <p>
                    Login to TaskManager and continue
                    managing your tasks efficiently.
                  </p>

                  <div className="auth-benefit">
                    <span className="benefit-icon">
                      <i className="bi bi-check2-square"></i>
                    </span>
                    <span>Manage your tasks</span>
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
                    <span>Stay productive</span>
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

                    <h2>Login</h2>

                    <p className="auth-description">
                      Access your TaskManager account.
                    </p>

                    <form>

                      {/* Email */}
                      <div className="mb-3">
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
                      <div className="mb-3">
                        <label className="form-label">
                          Password <span>*</span>
                        </label>

                        <div className="auth-input-group">
                          <i className="bi bi-lock"></i>
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your password"
                            required
                          />
                          <i className="bi bi-eye-slash password-icon"></i>
                        </div>
                      </div>

                      {/* Remember and Forgot */}
                      <div className="login-options">
                        <label>
                          <input type="checkbox" />
                          <span>Remember me</span>
                        </label>

                        <a href="/forgot-password">
                          Forgot Password?
                        </a>
                      </div>

                      {/* Login Button */}
                      <button
                        type="submit"
                        className="auth-submit-btn login-submit"
                      >
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Login
                      </button>

                    </form>


                    <p className="auth-bottom-text">
                      Don't have an account?
                      <a href="/register">Register</a>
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

export default Login;