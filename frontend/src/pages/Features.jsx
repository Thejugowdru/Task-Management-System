
import React from 'react';
import '../assets/css/features.css';
import '../assets/css/responsive.css';
import LaptopImage from '../assets/Laptop with Plant.png';
import Navbar from '../components/Navbar';

const Features = () => {
  return (
    <>
      <Navbar />
      <div className="features-page">

        {/* Features Header */}
        <section className="features-header">
          <div className="container-fluid px-4 px-lg-5">

            <div className="row align-items-center">

              {/* Header Content */}
              <div className="col-lg-8">
                <div className="features-heading">

                  <span className="features-badge">
                    Features
                  </span>

                  <h1>TaskManager Features</h1>

                  <p>
                    Everything you need to manage your tasks,
                    stay organized and be more productive.
                  </p>

                  <div className="heading-underline"></div>

                </div>
              </div>

              {/* Illustration */}
              <div className="col-lg-4">
                <div className="features-illustration">
                  <img
                    src={LaptopImage}
                    alt="TaskManager features illustration"
                    className="img-fluid"
                  />
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Features Cards */}
        <section className="features-list">
          <div className="container-fluid px-4 px-lg-5">

            <div className="row g-3">

              {/* Authentication */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon blue">
                      <i className="bi bi-person"></i>
                    </div>
                    <h5>Authentication & Authorization</h5>
                  </div>

                  <ul>
                    <li>User registration and login</li>
                    <li>JWT (access & refresh token)</li>
                    <li>Logout and protected routes</li>
                  </ul>

                </div>
              </div>

              {/* Task Management */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon orange">
                      <i className="bi bi-clipboard-check"></i>
                    </div>
                    <h5>Task Management</h5>
                  </div>

                  <ul>
                    <li>Create, view, update and delete tasks</li>
                    <li>Change task status (Pending, In Progress, Completed)</li>
                    <li>Set task priority and due date</li>
                  </ul>

                </div>
              </div>

              {/* Categories */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon purple">
                      <i className="bi bi-folder2"></i>
                    </div>
                    <h5>Task Categories</h5>
                  </div>

                  <ul>
                    <li>Create, update and delete categories</li>
                    <li>Assign categories to tasks</li>
                    <li>Filter tasks by category</li>
                  </ul>

                </div>
              </div>

              {/* Dashboard */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon green">
                      <i className="bi bi-speedometer2"></i>
                    </div>
                    <h5>Dashboard (Overview)</h5>
                  </div>

                  <ul>
                    <li>View total, completed, pending and in-progress tasks</li>
                    <li>See high-priority tasks</li>
                    <li>Quick overview of your productivity</li>
                  </ul>

                </div>
              </div>

              {/* Search */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon red">
                      <i className="bi bi-search"></i>
                    </div>
                    <h5>Search, Filter & Pagination</h5>
                  </div>

                  <ul>
                    <li>Search tasks by title or keywords</li>
                    <li>Filter by status, priority, category or due date</li>
                    <li>Paginated task list for better navigation</li>
                  </ul>

                </div>
              </div>

              {/* Task Details */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon sky">
                      <i className="bi bi-list-task"></i>
                    </div>
                    <h5>Task Details</h5>
                  </div>

                  <ul>
                    <li>View complete task information</li>
                    <li>Edit task details</li>
                    <li>Delete task</li>
                  </ul>

                </div>
              </div>

              {/* Create / Edit */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon violet">
                      <i className="bi bi-pencil"></i>
                    </div>
                    <h5>Create / Edit Task</h5>
                  </div>

                  <ul>
                    <li>Add a new task with all details</li>
                    <li>Edit existing task information</li>
                    <li>Form validation and error handling</li>
                  </ul>

                </div>
              </div>

              {/* Responsive UI */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon teal">
                      <i className="bi bi-laptop"></i>
                    </div>
                    <h5>Responsive UI</h5>
                  </div>

                  <ul>
                    <li>Clean and modern interface</li>
                    <li>Works on desktop, tablet and mobile</li>
                    <li>User-friendly and easy to use</li>
                  </ul>

                </div>
              </div>

              {/* Other Highlights */}
              <div className="col-lg-4 col-md-6">
                <div className="feature-detail-card">

                  <div className="feature-detail-heading">
                    <div className="detail-icon pink">
                      <i className="bi bi-layers"></i>
                    </div>
                    <h5>Other Highlights</h5>
                  </div>

                  <ul>
                    <li>Role-based access (user-level)</li>
                    <li>Built with Django REST Framework & React</li>
                    <li>Secure, scalable and easy to maintain</li>
                  </ul>

                </div>
              </div>

            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default Features;