
import React from 'react';
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import TopPicks from './pages/TopPicks';
import Contact from './pages/Contact';
import Navbar from './components/Navbar'; // 👈 Ensure this path is correct
import Footer from './components/Footer'; // 👈 Ensure this path is correct
import ScrollToTop from './components/ScrollToTop';
import 'bootstrap/dist/js/bootstrap.bundle.min'; // includes Popper

function App() {
 
  useEffect(() => {
    const backendUrl = "https://jananyawebsitebackend.onrender.com"; // 👈 Replace with your backend URL

    const pingServer = () => {
      fetch(backendUrl).catch(() => {
        /* silently ignore errors */
      });
    };

    pingServer(); // Initial ping
    const interval = setInterval(pingServer, 10 * 60 * 1000); // Every 10 minutes

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora&family=Poppins:wght@400;600&display=swap');

        body {
          margin: 0;
          padding: 0;
          font-family: 'Poppins', sans-serif;
          background-color: #f3fff3;
          color: #2e7d32;
        }

        h1, h2, h3, h4, h5, h6, .navbar-brand {
          font-family: 'Lora', serif;
        }

        .container {
          max-width: 1350px;
        }

        a {
          text-decoration: none;
        }

        ::selection {
          background: #a5d6a7;
          color: white;
        }

      `}</style>

      <Router>
        <Navbar />
        <ScrollToTop />
        <div className="container my-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/TopPicks" element={<TopPicks />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </>
  );
}

export default App;


