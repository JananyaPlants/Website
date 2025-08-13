
import React, { useRef, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

const Contact = () => {
  const formRef = useRef();
  const [modalMessage, setModalMessage] = useState('');
  const [showModal, setShowModal] = useState(false);

  const styles = `
    .contact-section {
      background: #f1f8f4;
      padding: 4rem 1rem;
      font-family: 'Poppins', sans-serif;
    }

    .contact-info-box {
      background-color: #2e7d32;
      color: #fff;
      padding: 1.5rem;
      border-radius: 20px;
      margin-bottom: 1.5rem;
      display: flex;
      align-items: flex-start;
      gap: 15px;
    }

    .contact-info-wrapper,
    .contact-form-wrapper {
      height: 100%;
    }

    .contact-info-wrapper {
      background-color: #fff;
      padding: 2rem;
      border-radius: 20px;
    }

    .contact-form-wrapper {
      background-color: #fff;
      padding: 2rem;
      border-radius: 20px;
    }

    .contact-form label {
      font-size: 0.95rem;
      margin-bottom: 0.3rem;
    }

    .contact-form input,
    .contact-form textarea {
      width: 100%;
      padding: 0.75rem;
      margin-bottom: 1rem;
      border-radius: 8px;
      border: 1px solid #ccc;
      font-size: 0.95rem;
    }

    .contact-form button {
      background-color: #2e7d32;
      color: white;
      padding: 0.6rem 2rem;
      border: none;
      border-radius: 8px;
      transition: 0.3s ease;
      font-size: 0.95rem;
    }

    .contact-form button:hover {
      background-color: #1b5e20;
    }

    .contact-section h2 {
      font-size: 1.20rem;
    }
    .map-fullscreen {
      width: 100%;
      height: 500px;
      border: none;
      margin: 0;
      padding: 0;
      display: block;
    }
  `;

  const sendEmail = async (e) => {
    e.preventDefault();

    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://jananyawebsitebackend.onrender.com/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (result.success) {
        setModalMessage("✅ Application submitted successfully!");
        setShowModal(true);
        formRef.current.reset();
      } else {
        throw new Error(result.message);
      }
    } catch (err) {
      setModalMessage("❌ Application not submitted. Please try again.");
      setShowModal(true);
    }
  };

  return (
    <>
      <style>{styles}</style>

      <div className="contact-section">
        <div className="container">
          <div className="row align-items-stretch">
            {/* Left Side - Contact Info */}
            <div className="col-lg-6 d-flex">
              <div className="contact-info-wrapper w-100">
                <h5 className="fw-semibold mb-2 text-success">Get in Touch</h5>

                <div className="contact-info-box">
                  <i className="bi bi-geo-alt-fill"></i>
                  <div>
                    <h5>Hyderabad Office</h5>
                    <p className="mb-0">
                      P.211, F201R.N5 VV Towers, Anganeya Nagar, Kukkatpally, Moosapet, Balanagar, Hyderabad, Telangana, 500018
                    </p>
                  </div>
                </div>

                <div className="contact-info-box">
                  <i className="bi bi-telephone-fill"></i>
                  <div>
                    <h5>Phone</h5>
                    <p className="mb-0">+91 8639062701, +91 9885146777</p>
                  </div>
                </div>

                <div className="contact-info-box">
                  <i className="bi bi-envelope-fill"></i>
                  <div>
                    <h5>Email</h5>
                    <p className="mb-0">
                      <a href="mailto:Info@jananyaplants.com" className="text-decoration-none text-white">
                        Info@jananyaplants.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="col-lg-6 d-flex">
              <div className="contact-form-wrapper w-100">
                <form ref={formRef} onSubmit={sendEmail} className="contact-form h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="mb-3">
                      <label className="form-label">Name *</label>
                      <input type="text" name="from_name" required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email *</label>
                      <input type="email" name="user_email" required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Phone *</label>
                      <input type="tel" name="phone" required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Message</label>
                      <textarea name="message" rows="4" />
                    </div>
                  </div>
                  <button type="submit">Submit</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Google Map - GHMC Park Kukatpally */}
      <iframe
        className="map-fullscreen"
        title="GHMC Park Kukatpally"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5719051909215!2d78.39957457515412!3d17.484051783411698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9162d16f9b25%3A0x1f58f7cc8c2f7c39!2sGHMC%20Park%20Kukatpally!5e0!3m2!1sen!2sin!4v1691578234567!5m2!1sen!2sin"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      {/* Modal for Submission Feedback */}
      {showModal && (
        <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Form Submission</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>{modalMessage}</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-success" onClick={() => setShowModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Contact;

