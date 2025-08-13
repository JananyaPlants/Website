import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import AboutPageBanner from '../assets/images/AboutPageBanner.jpeg';
import AboutPageLastImage from '../assets/images/AboutPageLastImage.jpeg';

const AboutPage = () => {
  const styles = {
  banner: {
  backgroundImage: `url(${AboutPageBanner})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  height: '400px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
  marginTop: '80px',
  borderRadius: '20px', // 👈 Rounded corners
},

    scrollBox: {
      height: '500px',
      overflowY: 'auto',
      padding: '1.5rem',
      backgroundColor: '#f3fdf5',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    },
    image: {
      width: '100%',
      height: '500px',
      objectFit: 'cover',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    },
    paragraph: {
      textAlign: 'center',
      color: '#000',
    },
    paragraph2: {
      color: '#000',
    }
  };

  return (
    <>
      {/* Top Banner */}
      <div style={styles.banner}>
        <h1 className="display-4 fw-bold" style={{ fontSize: '4.3rem' }}>About Jananya</h1>
      </div>

      {/* Introduction Paragraph */}
      <div className="container my-5">
        <h3 className="text-center"><b>About Us</b></h3>
        <p style={styles.paragraph}>
          At Jananya, we believe that every outdoor space holds the potential to become a vibrant, living work of art. Founded on a passion for nature and a commitment to sustainable practices, we specialize in creating lush, inspiring landscapes that thrive for years to come. 
         </p> 
          <p style={styles.paragraph}>
          Whether it’s transforming a blank backyard into a blooming oasis, revitalizing a commercial property with native plantings, or installing seasonal gardens that burst with color, our team brings expertise, creativity, and care to every project.
        </p>
        <p style={styles.paragraph}>
          Our journey began with a simple idea: beautiful landscapes should enhance lives and respect the environment. Today, we continue to honor that mission by using region-appropriate plants, eco-friendly methods, and thoughtful designs tailored to each client’s vision and the local ecosystem. 
          </p>
          <p style={styles.paragraph}>
          We’re more than landscapers — we’re partners in bringing your outdoor dreams to life. From the first consultation to the final planting, we pride ourselves on clear communication, skilled craftsmanship, and a genuine love for what we do.
        </p>

        <h3 className="text-center"><b>Our Approach</b></h3>
        <p style={styles.paragraph}>
          We believe great landscapes begin with listening. We take the time to understand your vision, your site’s unique characteristics, and your goals for the space.
          </p>
          <p style={styles.paragraph}>
          Our designs balance beauty, function, and sustainability — blending color, texture, and structure to create outdoor spaces that feel alive and welcoming. We source healthy, high-quality plants from trusted growers and install them using proven horticultural practices to ensure long-term success.
        </p>

        <h3 className="text-center"><b>Our Commitment to Sustainability</b></h3>

        <p p style={styles.paragraph}>
  We believe in giving back to the earth. That’s why we emphasize:
</p>
<p style={styles.paragraph}>Using native and adaptive plants to support local biodiversity.</p>
<p style={styles.paragraph}>Reducing water usage with smart plant choices and efficient irrigation.</p>
<p style={styles.paragraph}>Avoiding harmful chemicals by using organic soil amendments and natural fertilizers where possible.</p>
<p style={styles.paragraph}>Educating our clients on sustainable gardening practices.</p>
         </div>

      {/* Main Section */}
      <div className="container my-5">
        <div className="row">
          {/* Scrollable Left Box */}
          <div className="col-md-6 mb-4 mb-md-0">
            <div style={styles.scrollBox}>
              <h4 className="mb-3 text-success"><b>Why Choose Us?</b></h4>
              <p style={styles.paragraph2}><strong>Quality Assurance:</strong> We maintain the highest standards using only native, eco-friendly plants.</p>
              <p style={styles.paragraph2}><strong>Creative Landscaping:</strong> Our expert designers tailor unique green spaces to your style and space.</p>
              <p style={styles.paragraph2}><strong>Sustainability First:</strong> Every decision is guided by reducing environmental impact and promoting biodiversity.</p>
              <p style={styles.paragraph2}><strong>Smart Systems:</strong> We use smart irrigation, lighting, and seasonal adaptability for year-round elegance.</p>
              <p style={styles.paragraph2}><strong>Reliable Maintenance:</strong> Enjoy worry-free plant care with our professional maintenance plans.</p>
              <p style={styles.paragraph2}><strong>Competitive Pricing:</strong> Premium designs at affordable rates, custom-fit for your home or business.</p>
              <p style={styles.paragraph2}>Let us turn your outdoor space into a thriving, green sanctuary that brings joy and wellness every day.</p>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="col-md-6 d-flex align-items-center">
            <img
              src={AboutPageLastImage}
              alt="Plants landscape"
              style={styles.image}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
