import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';

// Images
import TP07 from '../assets/images/TP07.jpg';
import TP08 from '../assets/images/TP08.jpg';
import TP09 from '../assets/images/TP09.jpg';
import TP10 from '../assets/images/TP10.jpg';
import TP11 from '../assets/images/TP11.jpg';
import TP12 from '../assets/images/TP12.jpg';
import TP13 from '../assets/images/TP13.jpg';
import TP14 from '../assets/images/TP14.jpg';
import TP15 from '../assets/images/TP15.jpg';
import TopPicsBanner from '../assets/images/TopPicsBanner.jpeg';

const styles = {
  banner: {
    
    backgroundImage: `url(${TopPicsBanner})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '400px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
    marginTop: '80px',
    borderRadius: '20px',
  },
  image: {
    width: '100%',
    height: '300px', // Increased height
    objectFit: 'cover',
    borderRadius: '10px',
    transition: 'transform 0.3s ease-in-out',
  },
  card: {
    border: 'none',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0, 128, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    backgroundColor: '#fff',
  },
  cardHover: {
    transform: 'translateY(-5px)',
    boxShadow: '0 12px 30px rgba(0, 128, 0, 0.2)',
  },
};

const TopPicksImages = [
  TP07, TP08, TP09, TP10, TP11, TP12, TP13, TP14, TP15,
];

const TopPicks = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Banner Section */}
      <div style={styles.banner}>
        <h1 className="display-4 fw-bold" style={{ fontSize: '4.3rem' }}>
          Top Picks
        </h1>
      </div>

      {/* TopPicks Grid */}
      <div className="container my-5">
        <h2 className="text-center mb-3 fw-bold">Our Green Moments</h2>
        <div className="row g-3">
          {TopPicksImages.map((src, idx) => (
            <div className="col-lg-4 col-md-6" key={idx}>
              <div
                className="animate__animated animate__fadeInUp"
                style={styles.card}
              >
                <img
                  src={src}
                  alt={`Top Pick ${idx + 1}`}
                  style={styles.image}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TopPicks;
