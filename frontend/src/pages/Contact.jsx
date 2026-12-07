
import React from 'react';
import '../assets/css/contact.css';
import '../assets/css/responsive.css';
import ContactImage from '../assets/email.png';
import Navbar from '../components/Navbar';

const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="contact-page">

        <main className="contact-content">

          <div className="container-fluid px-4 px-lg-5">

            <div className="row align-items-center g-4">

              {/* Left Section */}
              <div className="col-lg-4">

                <div className="contact-left">

                  <span className="contact-badge">
                    Contact Us
                  </span>

                  <h1>Get in Touch</h1>

                  <p className="contact-description">
                    Have questions, feedback or need support?
                    We'd love to hear from you.
                  </p>

                  {/* Email */}
                  <div className="contact-info">

                    <div className="contact-info-icon">
                      <i className="bi bi-envelope"></i>
                    </div>

                    <div>
                      <h5>Email Us</h5>
                      <p>thejusphere@gmail.com</p>
                    </div>

                  </div>

                  {/* Phone */}
                  <div className="contact-info">

                    <div className="contact-info-icon">
                      <i className="bi bi-telephone"></i>
                    </div>

                    <div>
                      <h5>Call Us</h5>
                      <p>+91 76764 36970</p>
                    </div>

                  </div>

                  {/* Location */}
                  <div className="contact-info">

                    <div className="contact-info-icon">
                      <i className="bi bi-geo-alt"></i>
                    </div>

                    <div>
                      <h5>Our Location</h5>
                      <p>Bengaluru, Karnataka, India</p>
                    </div>

                  </div>

                  {/* Illustration */}
                  <div className="contact-illustration">

                    <img
                      src={ContactImage}
                      alt="Contact us illustration"
                      className="img-fluid"
                    />

                  </div>

                </div>

              </div>

              {/* Right Section */}
              <div className="col-lg-8">

                <div className="contact-card">

                  <div className="contact-card-body">

                    <h2>Send us a Message</h2>

                    <form>

                      <div className="row g-3">

                        {/* Full Name */}
                        <div className="col-md-6">

                          <label className="form-label">
                            Full Name <span>*</span>
                          </label>

                          <div className="contact-input-group">

                            <i className="bi bi-person"></i>

                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter your name"
                              required
                            />

                          </div>

                        </div>

                        {/* Email */}
                        <div className="col-md-6">

                          <label className="form-label">
                            Email Address <span>*</span>
                          </label>

                          <div className="contact-input-group">

                            <i className="bi bi-envelope"></i>

                            <input
                              type="email"
                              className="form-control"
                              placeholder="Enter your email"
                              required
                            />

                          </div>

                        </div>

                        {/* Subject */}
                        <div className="col-12">

                          <label className="form-label">
                            Subject <span>*</span>
                          </label>

                          <div className="contact-input-group">

                            <i className="bi bi-list-ul"></i>

                            <select
                              className="form-select"
                              required
                            >
                              <option value="" disabled>
                                Select a subject
                              </option>

                              <option value="general">
                                General Inquiry
                              </option>

                              <option value="support">
                                Technical Support
                              </option>

                              <option value="feedback">
                                Feedback
                              </option>

                              <option value="bug">
                                Report a Bug
                              </option>

                              <option value="other">
                                Other
                              </option>

                            </select>

                          </div>

                        </div>

                        {/* Message */}
                        <div className="col-12">

                          <label className="form-label">
                            Message <span>*</span>
                          </label>

                          <div className="contact-textarea-group">

                            <i className="bi bi-chat"></i>

                            <textarea
                              className="form-control"
                              rows="5"
                              placeholder="Write your message..."
                              required
                            ></textarea>

                          </div>

                        </div>

                        {/* Submit */}
                        <div className="col-12">

                          <div className="contact-submit-wrapper">

                            <button
                              type="submit"
                              className="contact-submit-btn"
                            >
                              <i className="bi bi-send me-2"></i>
                              Send Message
                            </button>

                          </div>

                        </div>

                      </div>

                    </form>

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

export default Contact;