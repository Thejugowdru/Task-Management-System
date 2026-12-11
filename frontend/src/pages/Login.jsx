
import React, { useContext, useState } from 'react';
import '../assets/css/auth.css';
import '../assets/css/responsive.css';
import LaptopImage from '../assets/Desk Scene.png';
import Navbar from '../components/Navbar';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthProvider';
import axiosInstance from '../axiosInterceptor';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext);

  const handleLoginFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axiosInstance.post("accounts/login/", {email:email, password:password});

      setErrors({});
      localStorage.setItem("accessToken", response.data.access);
      localStorage.setItem("refreshToken", response.data.refresh);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      toast.success(response.data.message);
      setIsLoggedIn(true)
      navigate('/dashboard')
    } catch (error) {
      if (error.response){
        setErrors(error.response.data || {});
      } else {
        setErrors({
          general: "Unable to connect to the server. Please try again."
        });
      }
    } finally {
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
                    <h2>Login</h2>

                    <p className="auth-description">
                      Access your TaskManager account.
                    </p>

                    <form onSubmit={handleLoginFormSubmit}>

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
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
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
                            type={showPassword?"text":"password"}
                            className="form-control"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            required
                          />
                          <i 
                            className={`bi ${showPassword?"bi-eye-slash":"bi-eye"} password-icon`} 
                            onClick={()=>setShowPassword(!showPassword)}
                          ></i>
                        </div>
                      </div>

                      <small className="text-danger">{errors.message && errors.message}</small>


                      {/* Login Button */}
                      <div className="col-12 mt-4">
                        <button
                          type="submit"
                          className="auth-submit-btn login-submit"
                        >
                          {
                            loading?(
                              <>
                                Please Wait..
                                <span className="spinner-border spinner-border-sm ms-2"></span>
                              </>
                            ):(
                              <>
                                <i className="bi bi-box-arrow-in-right me-2"></i>
                                Login
                              </>
                            )
                          }

                        </button>
                      </div>
                    </form>


                    <p className="auth-bottom-text">
                      Don't have an account?
                      <Link to={"/register"}>Register</Link>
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