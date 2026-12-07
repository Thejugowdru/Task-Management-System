
import React from 'react';
import '../assets/css/about.css';
import '../assets/css/responsive.css';
import LaptopImage from '../assets/Laptop with Plant.png';
import Navbar from '../components/Navbar';

const About = () => {
  return (
    <>
      <Navbar />
      <div className="about-page">

        {/* About Hero */}
        <section className="about-hero">
          <div className="container-fluid px-4 px-lg-5">

            <div className="row align-items-center">

              {/* Left Content */}
              <div className="col-lg-6">
                <div className="about-content">

                  <span className="about-badge">
                    About TaskManager
                  </span>

                  <h1>About Us</h1>

                  <p className="about-description">
                    TaskManager is a simple and powerful task
                    management system that helps individuals and
                    teams organize work, track progress, and
                    stay productive.
                  </p>

                  {/* Highlights */}
                  <div className="about-highlights">

                    <div className="about-highlight">
                      <span className="highlight-icon">
                        <i className="bi bi-bullseye"></i>
                      </span>
                      <span>Stay Organized</span>
                    </div>

                    <div className="about-highlight">
                      <span className="highlight-icon">
                        <i className="bi bi-lightning-charge"></i>
                      </span>
                      <span>Be Productive</span>
                    </div>

                    <div className="about-highlight">
                      <span className="highlight-icon">
                        <i className="bi bi-people-fill"></i>
                      </span>
                      <span>Manage Efficiently</span>
                    </div>

                  </div>

                </div>
              </div>

              {/* Right Illustration */}
              <div className="col-lg-6">
                <div className="about-illustration">

                  <img
                    src={LaptopImage}
                    alt="TaskManager productivity illustration"
                    className="img-fluid"
                  />

                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Mission Vision Section */}
        <section className="about-cards-section">

          <div className="container-fluid px-4 px-lg-5">

            <div className="row g-3">

              {/* Mission */}
              <div className="col-lg-4 col-md-6">
                <div className="about-info-card">

                  <div className="about-card-heading">

                    <div className="about-card-icon mission-icon">
                      <i className="bi bi-bullseye"></i>
                    </div>

                    <h3>Our Mission</h3>

                  </div>

                  <p>
                    To provide a clean, user-friendly and efficient
                    task management solution that improves daily
                    productivity.
                  </p>

                </div>
              </div>

              {/* Vision */}
              <div className="col-lg-4 col-md-6">
                <div className="about-info-card">

                  <div className="about-card-heading">

                    <div className="about-card-icon vision-icon">
                      <i className="bi bi-eye"></i>
                    </div>

                    <h3>Our Vision</h3>

                  </div>

                  <p>
                    To be a reliable task management tool for
                    individuals, students and teams worldwide.
                  </p>

                </div>
              </div>

              {/* Target Audience */}
              <div className="col-lg-4 col-md-6">
                <div className="about-info-card">

                  <div className="about-card-heading">

                    <div className="about-card-icon audience-icon">
                      <i className="bi bi-people-fill"></i>
                    </div>

                    <h3>Who It's For</h3>

                  </div>

                  <p>
                    Individuals, students, freelancers and small
                    teams who want a simple yet effective way to
                    manage their tasks.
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

export default About;