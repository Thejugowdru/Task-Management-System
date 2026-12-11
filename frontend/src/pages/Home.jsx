
import React, { useContext } from 'react';
import '../assets/css/home.css';
import '../assets/css/responsive.css';
import LaptopImage from '../assets/Desk Scene.png';
import Navbar from '../components/Navbar';
import { AuthContext } from '../AuthProvider';
import { Link } from 'react-router-dom';


const Home = () => {
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)
  return (
    <>
      <Navbar />
      <div className="home-page">

        {/* Hero Section */}
        <section className="home-hero">

          <div className="container-fluid px-4 px-lg-5">
            <div className="row align-items-center">

              {/* Left Content */}
              <div className="col-lg-5">
                <div className="hero-content">

                  <span className="hero-badge">
                    Task Management System
                  </span>

                  <h1>
                    Manage Tasks
                    <br />
                    Organize Work
                    <br />
                    <span>Boost Productivity</span>
                  </h1>

                  <p>
                    A simple and powerful task management system to
                    create, organize, track and complete your tasks
                    efficiently.
                  </p>

                  <div className="hero-buttons">

                    <Link to={isLoggedIn?"/dashboard":"/register"} className="get-started-btn">
                      Get Started
                      <i className="bi bi-arrow-right"></i>
                    </Link>

                    <Link to={"/about"} className="learn-more-btn">
                      Learn More
                    </Link>


                  </div>

                </div>
              </div>

              {/* Right Illustration */}
              <div className="col-lg-7">
                <div className="hero-illustration">
                  <img
                    src={LaptopImage}
                    alt="TaskManager illustration"
                    className="img-fluid"
                  />
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* Features Section */}
        <section className="home-features">

          <div className="container-fluid px-4 px-lg-5">

            <div className="row g-3">

              {/* Feature 1 */}
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="feature-card">

                  <div className="feature-icon">
                    <i className="bi bi-clipboard-check"></i>
                  </div>

                  <h5>Create & Manage Tasks</h5>

                  <p>
                    Add, update and complete tasks easily.
                  </p>

                </div>
              </div>

              {/* Feature 2 */}
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="feature-card">

                  <div className="feature-icon">
                    <i className="bi bi-folder2-open"></i>
                  </div>

                  <h5>Use Categories</h5>

                  <p>
                    Organize tasks with custom categories.
                  </p>

                </div>
              </div>

              {/* Feature 3 */}
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="feature-card">

                  <div className="feature-icon">
                    <i className="bi bi-bar-chart-line"></i>
                  </div>

                  <h5>Track Progress</h5>

                  <p>
                    Monitor your work with a simple dashboard.
                  </p>

                </div>
              </div>

              {/* Feature 4 */}
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="feature-card">

                  <div className="feature-icon">
                    <i className="bi bi-lightning-charge"></i>
                  </div>

                  <h5>Stay Productive</h5>

                  <p>
                    Focus on what matters and get more done.
                  </p>

                </div>
              </div>

            </div>

          </div>

        </section>

      </div>
    </>

  );
};

export default Home;