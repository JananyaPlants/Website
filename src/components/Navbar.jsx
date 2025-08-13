import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logopic from '../assets/images/Logopic.jpg';
import Brochure from '../assets/files/Brochure.pdf';
import Collapse from 'bootstrap/js/dist/collapse';


const styles = `
/* Same styles as before (no change) */
@import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700&display=swap');
.navbar-custom {
  background: linear-gradient(to right, #1b5e20, #43a047);
  box-shadow: 0 4px 10px rgba(0, 80, 0, 0.2);
  font-family: 'Nunito Sans', sans-serif;
  min-height: 65px;
  padding: 0.5rem 1rem;
  z-index: 9999;
}
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}
.brand-logo {
  height: 48px;
  width: 48px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #fff;
}
.brand-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-left: 1px;
  line-height: 1.2;
}
.brand-name {
  font-size: 1.5rem;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.5px;
}
.brand-tagline {
  font-size: 0.6rem;
  font-weight: 400;
  color: #e0f2f1;
  letter-spacing: 0.1px;
}
.navbar-nav {
  display: flex;
  gap: 18px;
}
.navbar-nav .nav-item {
  margin: 0 4px;
}
.navbar-nav .nav-link {
  color: #e8f5e9 !important;
  padding: 10px 16px;
  transition: all 0.3s ease;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.05rem;
  letter-spacing: 0.3px;
}
.navbar-nav .nav-link:hover,
.navbar-nav .nav-link.active {
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff !important;
  transform: scale(1.05);
}
.brochure-btn {
  background-color: #006917ff;
  color: white !important;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 700;
  transition: all 0.3s ease;
  border: none;
}
.brochure-btn:hover {
  background-color: #f57c00;
  transform: scale(1.05);
}
.navbar-toggler {
  border: none;
}
.navbar-toggler-icon {
  background-image: url("data:image/svg+xml;charset=utf8,%3Csvg viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath stroke='rgba%28255, 255, 255, 0.9%29' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3E%3C/svg%3E");
}
.dropdown-menu {
  background-color: #2e7d32;
  border: none;
  padding: 0.6rem 0;
  min-width: 240px;
  border-radius: 10px;
}
.dropdown-item {
  color: #e8f5e9;
  font-size: 0.95rem;
  font-weight: 500;
  padding: 0.6rem 1rem;
  transition: background 0.3s ease;
}
.dropdown-item:hover {
  background-color: #388e3c;
  color: #fff;
}
@media (max-width: 576px) {
  .brand-logo {
    height: 36px;
    width: 36px;
  }
  .navbar-nav .nav-link {
    font-size: 1rem;
    padding: 10px 12px;
  }
  .dropdown-menu {
    min-width: 200px;
  }
}
`;

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleServiceClick = (category) => {
    navigate(`/services?category=${encodeURIComponent(category)}`);
    closeMenu(); // close menu after click
  };

  // Menu close function
  const closeMenu = () => {
  const navbarCollapse = document.getElementById('navbarNav');
  if (navbarCollapse && navbarCollapse.classList.contains('show')) {
    new Collapse(navbarCollapse, { toggle: true });
  }
};

  return (
    <>
      <style>{styles}</style>
      <nav className="navbar navbar-expand-lg navbar-custom fixed-top">
        <div className="container">
          <Link className="navbar-brand" to="/" onClick={closeMenu}>
            <img src={Logopic} alt="Jananya Logo" className="brand-logo" />
            <div className="brand-text">
              <div className="brand-name">Jananya</div>
              <div className="brand-tagline">Plants & Landscape</div>
            </div>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto text-center">
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} to="/" onClick={closeMenu}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} to="/about" onClick={closeMenu}>
                  About
                </Link>
              </li>
              <li className="nav-item dropdown">
                <span
                  className={`nav-link dropdown-toggle ${location.pathname === '/services' ? 'active' : ''}`}
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Services
                </span>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <button className="dropdown-item" onClick={() => handleServiceClick("Garden Landscape")}>
                      Garden Landscape
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => handleServiceClick("FRP & Decora Planters")}>
                      FRP & Decora Planters
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => handleServiceClick("Vertical Gardens")}>
                      Vertical Gardens
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => handleServiceClick("Indore Plants Maintenance")}>
                      Indore Plants Maintenance
                    </button>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/TopPicks' ? 'active' : ''}`} to="/TopPicks" onClick={closeMenu}>
                  Top Picks
                </Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`} to="/contact" onClick={closeMenu}>
                  Contact
                </Link>
              </li>
              <li className="nav-item">
                <a
                  href={Brochure}
                  download="Jananya Brochure.pdf"
                  className="nav-link brochure-btn"
                  onClick={closeMenu}
                >
                  📄 Brochure
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
