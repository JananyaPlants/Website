import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const footerStyles = `
.footer {
  background-color: #0c0b23;
  color: white;
  padding: 3rem 1rem 1rem;
  font-family: 'Segoe UI', sans-serif;
}
.footer h5 {
  color: white;
  font-weight: 600;
  margin-bottom: 1rem;
}
.footer a {
  color: #d1d1d1;
  text-decoration: none;
  margin: 0.3rem 0;
  display: block;
  transition: all 0.3s ease;
}
.footer a:hover {
  color: #ffffff;
  text-decoration: underline;
}
.footer .contact-info i {
  margin-right: 8px;
}
.footer .social-icons img {
  width: 40px;
  height: 40px;
  margin: 8px;
  border-radius: 5px;
  transition: transform 0.3s ease;
}
.footer .social-icons img:hover {
  transform: scale(1.1);
}
.footer-bottom {
  border-top: 1px solid #333;
  margin-top: 2rem;
  padding-top: 1rem;
  font-size: 0.875rem;
  color: #aaa;
  text-align: center;
}
.footer-bottom a {
  color: #aaa;
  margin: 0 0.5rem;
}
.footer-bottom a:hover {
  color: white;
}
@media (max-width: 768px) {
  .footer .row {
    text-align: center;
  }
  .footer .social-icons {
    justify-content: center;
  }
}
`;

const Footer = () => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <style>{footerStyles}</style>
      <footer className="footer">
        <div className="container">
          <div className="row">
            {/* Left Column - Logo and Contact Info */}
            <div className="col-md-4 mb-4">
              <h4><b>Jananya Plants</b></h4>
              
              <div className="contact-info mt-3">
                <p><i className="bi bi-telephone-fill"></i> +91 8639062701, +91 9885146777</p>
                <p><i className="bi bi-envelope-fill"></i> Info@jananyaplants.com</p>
                <p><i className="bi bi-geo-alt-fill"></i> P.211, F201R.N5 VV Towers, Anganeya Nagar, Kukkatpally, Moosapet, Balanagar, Hyderabad, Telangana, 500018</p>
              </div>
            </div>

            {/* Center Column - Navigation */}
            <div className="col-md-4 mb-4">
              <h5>Our Navigation</h5>
              <Link to="/" onClick={handleScrollTop}>Home</Link>
              <Link to="/about" onClick={handleScrollTop}>About</Link>
              <Link to="/services" onClick={handleScrollTop}>Services</Link>
              <Link to="/TopPicks" onClick={handleScrollTop}>Top Picks</Link>
              <Link to="/contact" onClick={handleScrollTop}>Contact</Link>
            </div>

            {/* Right Column - Social Media Icons */}
            <div className="col-md-4 mb-4">
              <h5>Our Social Media</h5>
              <div className="d-flex flex-wrap social-icons">
                <a href="https://www.facebook.com/share/1AqUxMFq27/?mibextid=wwXIfr"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" /></a>
                <a href="https://www.instagram.com/jananya.plants.landscape"><img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" /></a>
                <a href="https://www.linkedin.com/in/jananya-plants-and-landscape-private-limited-4aab85378/"><img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" /></a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <p>Copyright © 2025 <span style={{ color: '#4dd0e1' }}>Jananya Plants & Landscape</span> All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
