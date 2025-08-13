import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';
import ContactSection from '../components/ContactSection';
import TP01 from '../assets/images/TP01.jpg';
import TP02 from '../assets/images/TP02.jpg';
import TP03 from '../assets/images/TP03.jpg';
import TP04 from '../assets/images/TP04.jpg';
import TP05 from '../assets/images/TP05.jpg';
import TP06 from '../assets/images/TP06.jpg';
import MainPageBanner1 from '../assets/images/MainPageBanner01.jpeg';
import MainPageBanner2 from '../assets/images/MainPageBanner02.jpeg';
import MainPageBanner3 from '../assets/images/MainPageBanner03.jpeg';
import GL01 from '../assets/images/GL01.jpeg';
import FRPD09 from '../assets/images/FRPD12.jpeg';
import VL01 from '../assets/images/VL01.jpeg';
import IPM09 from '../assets/images/IPM09.jpg';
import AboutSideImage from '../assets/images/AboutSideImage.png';


const styles = `
body {
  padding-top: 60px; /* equal or slightly more than navbar height */
}

.hero-section {
  position: relative;
  height: 70vh;
  overflow: hidden;
  padding-top: 70px;
  
}
.hero-slide {
  background-size: cover;
  background-position: center;
  height: 100%;
  width: 100%;
  max-width: 100%;
  border-radius: 20px;
  overflow: hidden;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  transition: opacity 1s ease-in-out;
  opacity: 0;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}
  @media (max-width: 768px) {
  .hero-slide {
    border-radius: 15px;
  }
}


.hero-slide.active {
  opacity: 1;
  z-index: 1;
}
.hero-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
  animation: fadeIn 1s ease-in-out;
}
  /* Reduce gap below hero section */
.metrics-section {
  margin-top: 2rem;
}

/* Smaller slide text */
.hero-overlay h1 {
  font-size: 2rem;
}
  /* Reduce gap below hero section */
.metrics-section {
  margin-top: 2rem;
}

/* Smaller Metrics heading */
.metrics-section h2 {
  font-size: 1.5rem;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translate(-50%, -40%); }
  to { opacity: 1; transform: translate(-50%, -50%); }
}

.styled-heading {
  position: relative;
  display: inline-block;
  font-size: 1.55rem;
  cursor: pointer;
}

.styled-heading::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -5px;
  width: 0;
  height: 2px;
  background-color: #2e7d32; /* underline color */
  transition: width 0.4s ease;
}

.styled-heading:hover::after {
  width: 100%;
}


.info-section {
  background-color: #f7fdf9;
  padding: 60px 0;
}

.info-box {
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 25px;
  text-align: justify;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  height: 100%;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.info-box h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2e7d32;
  margin-bottom: 15px;
  text-align: center;
}

.info-box p {
  // font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif;
  font-size: 0.95rem;
  line-height: 1.6;
  text-align: center; /* or center if you prefer */
  color: #2e7d32;
  word-spacing: normal;
  letter-spacing: 0.5px;
  margin: 0;
}


.info-box:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}




.card-plant {
  border: none;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 128, 0, 0.1);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  background: #ffffff;
}

.card-plant:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 128, 0, 0.25);
}

.card-plant img {
  height: 200px;
  object-fit: cover;
  transition: transform 0.3s ease-in-out;
}

.card-plant:hover img {
  transform: scale(1.05);
}

.card-title {
  transition: color 0.3s ease-in-out;
}

.card-plant:hover .card-title {
  color: #2e7d32;
}
  .info-box h4 {
  font-weight: 700;
  color: #2e7d32;
  margin-bottom: 1rem;
  transition: color 0.3s ease, transform 0.3s ease;
  position: relative;
  display: inline-block;
}

.info-box h4::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background-color: #1b5e20;
  transition: width 0.3s ease-in-out;
}

.info-box h4:hover::after {
  width: 100%;
}
.about-section p {
  font-size: 0.90rem;
  color: #555;
}

.circle-list ul {
  border: 1px solid #ccc;
  border-radius: 50%;
  padding: 30px;
  width: 130px;
  height: 130px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-weight: 500;
  font-size: 0.90rem;
  line-height: 1.6;
}

.progress {
  height: 18px;
  border-radius: 10px;
  background-color: #f0f0f0;
  margin-top: 5px;
}

.progress-bar {
  line-height: 18px;
  font-size: 0.90rem;
  font-weight: 500;
}
  .about-section .col-md-6 img {
  height: 100%;
  object-fit: cover;
}
  .top-picks-heading {
        font-size: 1.2rem;
        font-weight: 700;
        color: #2e7d32;
      }
      .card-plant .card-title {
        font-size: 1rem;
        font-weight: 600;
      }
      .card-plant .card-text {
        font-size: 0.95rem;
        color: #555;
      }
/* Metric number style */
.metric-number { font-size: 2.0rem; line-height: 1; }

@media (max-width: 767px) {
  .about-section .row {
    flex-direction: column-reverse !important;
  }

  .about-section .col-md-6:first-child {
    margin-top: 1.5rem; /* This adds the desired gap */
  }
}


/* Animation */
@keyframes countUpAnim {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.metric-animated { animation: countUpAnim 0.8s ease-in-out; }
.services-section {
  // padding: 4rem 0;
  background-color: #f0fdf4;
}

.service-card {
  background: linear-gradient(to bottom, #a5d6a7, #e8f5e9);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 128, 0, 0.1);
}

.service-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 20px rgba(0, 128, 0, 0.3);
}

.service-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.service-card-title {
  font-weight: bold;
  color: #1b5e20;
  font-size: 1.10rem;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  text-align: center;
}

@keyframes scrollClients {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}

// @media (max-width: 768px) {
//   .client-wrapper {
//     animation-duration: 50s;
//   }

//   .client-card {
//     min-width: 100px;
//     padding: 0.75rem;
//   }

//   .client-card img {
//     width: 50px;
//     height: 50px;
//   }

//   .client-card span {
//     font-size: 0.85rem;
//   }
// }
  @media (max-width: 767px) {
  /* General font size adjustments */
  h1, .display-1, .display-5 {
    font-size: 1.8rem !important;
  }

  h2 {
    font-size: 1.5rem !important;
  }

  h3 {
    font-size: 1.25rem;
  }

  .lead {
    font-size: 0.95rem;
  }

  p {
    font-size: 0.9rem;
  }

  .info-box p {
    font-size: 0.85rem;
  }

  .info-box h4 {
    font-size: 1.1rem;
  }

  .card-title {
    font-size: 1rem;
  }

  .client-section h2 {
    font-size: 1.3rem;
  }

  .metric-number {
    font-size: 2rem;
  }

  .client-card {
    padding: 0.5rem;
  }

  .client-card img {
    width: 40px;
    height: 40px;
  }

  .btn {
    font-size: 0.85rem;
    padding: 0.4rem 0.75rem;
  }

  .hero-overlay h1 {
    font-size: 1.6rem !important;
  }

  .hero-overlay p {
    font-size: 0.95rem !important;
  }

  .top-picks .card-text {
    font-size: 0.85rem;
  }

  .top-picks .card-title {
    font-size: 1rem;
  }

  .about-section p,
  .services-section p {
    font-size: 0.85rem;
  }

  .progress-bar {
    font-size: 0.75rem;
  }
}

`;


function Home() {
  const slides = [
    {
      image: MainPageBanner1,
      text: 'Breathe Life Into Your Home',
      subtext: 'Discover beautiful and easy-to-maintain indoor plants with PlantLife.'
    },
    {
      image: MainPageBanner2,
      text: 'Greenery That Inspires',
      subtext: 'Our premium indoor collection brings peace and freshness to your home.'
    },
    {
      image: MainPageBanner3,
      text: 'Nature Meets Design',
      subtext: 'Give your space a vibrant, healthy look with our plant collections.'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const section = document.getElementById('metrics-section');
    const nums = document.querySelectorAll('.metric-number');

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          nums.forEach(el => {
            const end = parseInt(el.getAttribute('data-end'));
            const suffix = el.getAttribute('data-suffix') || '';
            let current = 0;
            const step = Math.ceil(end / 100);
            const interval = setInterval(() => {
              current += step;
              if (current >= end) {
                el.innerText = end + suffix;
                clearInterval(interval);
              } else {
                el.innerText = current + suffix;
              }
            }, 20);
            el.classList.add('metric-animated');
          });
          obs.unobserve(section);
        }
      });
    }, { threshold: 0.3 });

    if (section) obs.observe(section);
    return () => obs.disconnect();
  }, []);

  const plants = [
    TP01,
    TP02,
    TP03,
    TP04,
    TP05,
    TP06,
  ];

  const services = [
    {
      title: 'Garden Landscape',
      image: GL01,
    },
    {
      title: 'FRP & Decora Planters',
      image: FRPD09,
    },
    {
      title: 'Vertical Gardens',
      image: VL01,
    },
    {
      title: 'Indore Plants Maintenance',
      image: IPM09,
    },
  ];

  return (
    <div>
      <style>{styles}</style>

      {/* Hero Section */}
      <section className="hero-section position-relative">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
        ))}
        <div className="hero-overlay animate__animated animate__fadeInUp">
          <h1 className="display-5 fw-bold" style={{ fontSize: '50px' }}>{slides[currentSlide].text}</h1>
          <p className="lead mt-3 ">{slides[currentSlide].subtext}</p>
        </div>
      </section>


      {/* Metrics Section */}
      <section className="container my-5 text-center" id="metrics-section">
        <h2 className="fw-bold mb-4 styled-heading"style={{ fontSize: '30px' }}>
          Creating Green & Lively <span className="text-success">Workspaces!</span>
        </h2>



        <div className="row g-4 justify-content-center">
          {[
            { end: 5, suffix: 'MN+', label: ['Sq.ft. of', 'Workspaces Transformed'], color: '#00bcd4' },
            { end: 24000, suffix: '+', label: ['No. of Plants', 'Installed'], color: '#4cd4b0' },
            { end: 80, suffix: '+', label: ['No. of Projects', 'Delivered'], color: '#66cc66' },
            { end: 130, suffix: '+', label: ['Unique Product', 'Designs'], color: '#60e19b' }
          ].map((metric, i) => (
            <div className="col-6 col-md-3" key={i}>
              <div className="d-flex flex-column align-items-center">
                <h3 className="fw-bold mt-2" style={{ color: metric.color }}>
                  <span className="metric-number" data-end={metric.end} data-suffix={metric.suffix}>0</span>
                </h3>
                {metric.label.map((line, idx) => (
                  <p key={idx} className="text-muted fst-italic mb-0 small">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-muted col-lg-8 mx-auto mt-4">
          Indoor plants at office space reduce stress, fatigue and dry air; improves cognitive tasks, focus & productivity of employees!
        </p>
      </section>

      {/* About Section */}
      <section className="container my-5 about-section">
        <div className="row align-items-stretch flex-column-reverse flex-md-row">
          <div className="col-md-6 d-flex flex-column justify-content-between">
            <div>
              <h2 className="fw-bold mb-3 styled-heading" style={{ fontSize: '1.55rem' }}>
                About <span className="text-success">Jananya</span>
              </h2>
              <p>
                At Jananya Plants and Landscape Pvt Ltd, we are dedicated to transforming outdoor spaces into breathtaking landscapes that blend beauty, functionality, and sustainability. With years of expertise in horticulture, landscape design, and environmental stewardship, we
                provide top-tier landscaping solutions tailored to residential, commercial, and institutional needs.
              </p>
              <p>Our team of skilled professionals brings creativity and precision to every project, ensuring that each landscape we design is not only visually stunning but also environmentally responsible. From lush gardens and serene green spaces to large-scale commercial
                landscapes, we specialize in crafting outdoor environments that thrive for years to come.</p>

              <div className="d-flex align-items-center justify-content-center mt-5">
                <div className="text-center">
                  <h1 className="display-1 fw-bold text-success" style={{ fontSize: '3srem', lineHeight: '1' }}>05+</h1>
                  <p className="mb-0 fs-5">Years of Experience</p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="fw-bold styled-heading">Our Success</h4>
              <p>We continuously thrive on passion, quality, and service. Our satisfied clients and the growth we’ve seen over the years speak volumes about our commitment.</p>
              <div className="text-start mt-3 mb-4">
                <button className="btn btn-outline-success btn-sm" onClick={() => window.location.href = '/about'}>
                  See More
                </button>
              </div>
              {['Projects Delivered', 'Satisfied Clients', 'Our Company Growth'].map((label, idx) => (
                <div className="mb-2" key={idx}>
                  <strong>{label}</strong>
                  <div className="progress">
                    <div className="progress-bar bg-success" style={{ width: idx === 0 ? '72%' : idx === 1 ? '93%' : '77%' }}>
                      {idx === 0 ? '68%' : idx === 1 ? '93%' : '77%'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-md-6 p-0">
  <img
    src={AboutSideImage}
    className="img-fluid rounded ms-md-5" // margin start (left) only for md+
    style={{
      width: '70%',
      height: 'auto',
      objectFit: 'cover',
      borderRadius: '10px',
    }}
    alt="About PlantLife"
  />
</div>


        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container text-center">
          <h2
            className="mt-5 mb-4 fw-bold text-success styled-heading"
            style={{ fontSize: '30px' }}
          >
            Our Services
          </h2>
          {/* Services Grid */}
          <div className="row g-4">
            {services.map((service, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="service-card">
                  <img src={service.image} alt={service.title} />
                  <div className="p-3">
                    <h5 className="service-card-title">{service.title}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Moved Button Here */}
          <div className="text-center mt-5">
            <button
              className="btn btn-outline-success btn-sm px-4 py-2"
              style={{ minWidth: '200px' }}
              onClick={() => window.location.href = '/services'}
            >
              More Info
            </button>
          </div>
        </div>
      </section>


      {/* Info Section */}
      <section className="info-section">
        <div className="container">
          <div className="row g-4">
            {[
              { title: "OUR VISION", text: "To be a leading innovator in sustainable landscaping, transforming outdoor spaces into thriving, eco-friendly environments that inspire and enhance the well-being of communities while preserving natures beauty for future generations." },
              { title: "OUR MISSION", text: "We create beautiful, sustainable landscapes using native plants and eco-friendly methods. We value quality, trust, and community, and innovate constantly to deliver tailored outdoor spaces that inspire green living." },
              { title: "WHAT WE DO?", text: "We bring unique landscapes with custom designs, quality plants, garden care, hardscaping, green walls, smart irrigation, turf, eco-friendly solutions, outdoor lighting, and seasonal themes for any space." },
              { title: "WHY CHOOSE US?", text: "We design beautiful, sustainable landscapes with top-quality plants, creative custom solutions, expert care, and reliable maintenance — all at competitive prices to suit your style, space, and budget." }
            ].map((item, idx) => (
              <div className="col-md-6 col-lg-3" key={idx}>
                <div className="info-box h-100">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* TopPicks Section */}
<section className="container my-5 text-center">
  <h2
    className="mb-4 fw-bold text-success styled-heading"
    style={{ fontSize: '30px' }}
  >
    Top Picks
  </h2>
  <div className="row g-4">
    {plants.map((plant, index) => (
      <div className="col-lg-4 col-md-6" key={index}>
        <div className="card card-plant h-[1000px] animate__animated animate__fadeInUp">
          <img
  src={plant}
  alt={`Top Pick ${index + 1}`}
  className="img-fluid"
  style={{ height: '300px', objectFit: 'cover' }}
/>

        </div>
      </div>
    ))}
  </div>
</section>

      {/* Move Button Below Section */}
      <div className="text-center mt-5 mb-5">
        <button
          className="btn btn-outline-success btn-sm px-4 py-2"
          style={{ minWidth: '200px' }}
          onClick={() => window.location.href = '/TopPicks'}
        >
          More Info
        </button>
      </div>

      <ContactSection />

    </div>
  );
}

export default Home;
