
import React, { useContext, useState } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { toast } from 'react-toastify';

import '../assets/css/auth.css';
import '../assets/css/responsive.css';
import LaptopImage from '../assets/Desk Scene.png';
import Navbar from '../components/Navbar';
import { AuthContext } from '../AuthProvider';
import axiosInstance from '../axiosInterceptor';

const Register = () => {
  const [registerFormData, setRegisterFormData] = useState({
    first_name:"",
    last_name: "",
    email: "",
    password: "",
    confirm_password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)

  const handleRegisterFormData = (e) => {
    setRegisterFormData({...registerFormData, [e.target.name]:e.target.value});
  }

  const handleRegisterFormSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    try {
      const response = await axiosInstance.post("accounts/register/", registerFormData);
      setErrors({});
      localStorage.setItem("accessToken", response.data.access);
      localStorage.setItem("refreshToken", response.data.refresh);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      toast.success(response.data.message)
      setIsLoggedIn(true)
      navigate("/dashboard")
    } catch (error) {
      if (error.response) {
        setErrors(error.response.data || {});
      } else {
        setErrors({
          general: "Unable to connect to the server. Please try again."
        });
      }
    } finally{
      setLoading(false);
    }
  }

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
                    {errors.general && (
                      <div className="alert alert-danger alert-dismissible fade show mt-4" role="alert">
                        {errors.general}

                        <button
                          type="button"
                          className="btn-close"
                          onClick={() => setErrors({ ...errors, general: "" })}
                          aria-label="Close"
                        ></button>
                      </div>
                    )}
                    <h2>Register</h2>

                    <p className="auth-description">
                      Create a new account to get started.
                    </p>

                    <form onSubmit={handleRegisterFormSubmit}>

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
                              name="first_name"
                              className="form-control"
                              placeholder="Enter first name"
                              value={registerFormData.first_name}
                              onChange={handleRegisterFormData}
                              required
                            />
                          </div>
                          <small className="text-danger">{errors.first_name && errors.first_name}</small>
                        </div>

                        {/* Last Name */}
                        <div className="col-md-6">
                          <label className="form-label">
                            Last Name
                          </label>

                          <div className="auth-input-group">
                            <i className="bi bi-person"></i>
                            <input
                              type="text"
                              name="last_name"
                              className="form-control"
                              placeholder="Enter last name"
                              value={registerFormData.last_name}
                              onChange={handleRegisterFormData}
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
                              name="email"
                              className="form-control"
                              placeholder="Enter your email"
                              value={registerFormData.email}
                              onChange={handleRegisterFormData}
                              required
                            />
                          </div>
                          <small className="text-danger">{errors.email && errors.email}</small>
                        </div>

                        {/* Password */}
                        <div className="col-12">
                          <label className="form-label">
                            Password <span>*</span>
                          </label>

                          <div className="auth-input-group">
                            <i className="bi bi-lock"></i>
                            <input
                              type={showPassword?"text":"password"}
                              name="password"
                              className="form-control"
                              placeholder="Enter password"
                              value={registerFormData.password}
                              onChange={handleRegisterFormData}
                              required
                            />
                            <i 
                              className={`bi ${showPassword?"bi-eye-slash":"bi-eye"} password-icon`}
                              onClick={()=>setShowPassword(!showPassword)}
                            ></i>
                          </div>
                          <small className="text-danger">{errors.password && errors.password}</small>
                        </div>

                        {/* Confirm Password */}
                        <div className="col-12">
                          <label className="form-label">
                            Confirm Password <span>*</span>
                          </label>

                          <div className="auth-input-group">
                            <i className="bi bi-lock"></i>
                            <input
                              type={showConfirmPassword?"text":"password"}
                              name="confirm_password"
                              className="form-control"
                              placeholder="Confirm your password"
                              value={registerFormData.confirm_password}
                              onChange={handleRegisterFormData}
                              required
                            />
                            <i 
                              className={`bi ${showConfirmPassword?"bi-eye-slash":"bi-eye"} password-icon`}
                              onClick={()=>setShowConfirmPassword(!showConfirmPassword)}
                            ></i>
                          </div>
                          <small className="text-danger">{errors.confirm_password && errors.confirm_password}</small>
                        </div>

                        {/* Register Button */}
                        <div className="col-12 mt-4">
                          <button
                            type="submit"
                            className="auth-submit-btn"
                          >
                            {
                              loading?(
                                <>
                                  Please Wait..
                                  <span className="spinner-border spinner-border-sm ms-2"></span>
                                </>
                              ):(
                                <>
                                  <i className="bi bi-person-plus me-2"></i>
                                  Create Account
                                </>
                              )
                            }

                          </button>
                        </div>

                      </div>

                    </form>



                    <p className="auth-bottom-text">
                      Already have an account?
                      <Link to={"/login"}>Login</Link>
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