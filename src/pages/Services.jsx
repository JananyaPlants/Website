import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Services.css';
import FRPD1 from '../assets/images/FRPD1.jpeg';
import FRPD2 from '../assets/images/FRPD2.jpeg';
import FRPD3 from '../assets/images/FRPD3.jpeg';
import FRPD4 from '../assets/images/FRPD4.jpeg';
import FRPD5 from '../assets/images/FRPD5.jpeg';
import FRPD6 from '../assets/images/FRPD6.jpeg';
import FRPD7 from '../assets/images/FRPD7.jpeg';
import FRPD8 from '../assets/images/FRPD8.jpeg';
import FRPD9 from '../assets/images/FRPD9.jpeg';
import FRPD10 from '../assets/images/FRPD10.jpeg';
import FRPD11 from '../assets/images/FRPD11.jpeg';
import FRPD12 from '../assets/images/FRPD12.jpeg';
import IPM01 from '../assets/images/IPM01.jpg';
import IPM02 from '../assets/images/IPM02.jpg';
import IPM03 from '../assets/images/IPM03.jpg';
import IPM04 from '../assets/images/IPM04.jpg';
import IPM05 from '../assets/images/IPM05.jpg';
import IPM06 from '../assets/images/IPM06.jpg';
import IPM07 from '../assets/images/IPM07.jpg';
import IPM08 from '../assets/images/IPM08.jpg';
import IPM09 from '../assets/images/IPM09.jpg';
import IPM10 from '../assets/images/IPM10.jpeg';
import IPM11 from '../assets/images/IPM11.jpeg';
import IPM12 from '../assets/images/IPM12.jpeg';
import VL01 from '../assets/images/VL01.jpeg';
import VL02 from '../assets/images/VL02.jpeg';
import VL03 from '../assets/images/VL03.jpeg';
import VL04 from '../assets/images/VL04.jpeg';
import VL05 from '../assets/images/VL05.jpeg';
import VL06 from '../assets/images/VL06.jpeg';
import VL07 from '../assets/images/VL07.jpeg';
import VL08 from '../assets/images/VL08.jpeg';
import VL09 from '../assets/images/VL09.jpeg';
import VL10 from '../assets/images/VL10.jpeg';
import VL11 from '../assets/images/VL11.jpeg';
import VL12 from '../assets/images/VL12.jpeg';
import GL01 from '../assets/images/GL01.jpeg';
import GL02 from '../assets/images/GL02.jpeg';
import GL03 from '../assets/images/GL03.jpeg';
import GL04 from '../assets/images/GL04.jpeg';
import GL05 from '../assets/images/GL05.jpeg';
import GL06 from '../assets/images/GL06.jpeg';
import GL07 from '../assets/images/GL07.jpeg';
import GL08 from '../assets/images/GL08.jpeg';
import GL09 from '../assets/images/GL09.jpeg';

const servicesData = {
  "Garden Landscape": {
    title: "Garden Landscape",
    description: "Transform indoor environments with vibrant greenery. Our interior landscaping solutions integrate natural beauty into corporate, commercial, and residential interiors to improve air quality and aesthetic value.",
    images: [
      GL01,GL02,GL03,GL04,GL05,GL06,GL07,GL08,GL09,
    ]
  },
  "FRP & Decora Planters": {
    title: "FRP & Decora Planters", // ✅ Added missing title
    description: "Discover our unique collection of pottery and planters, blending traditional craftsmanship with modern design. Perfect for enhancing your garden, balcony, or indoor plant decor.",
    images: [
      FRPD1,FRPD12,FRPD2,FRPD6,FRPD4,FRPD5,FRPD7,FRPD3,FRPD8,FRPD9,FRPD10,FRPD11,
      ]
  },
  "Vertical Gardens": {
    title: "Vertical Gardens",
    description: "Maximize space and style with our stunning vertical garden systems. A perfect solution for urban spaces, offering beauty, insulation, and improved air quality.",
    images: [
     VL01,VL02,VL03,VL04,VL06,VL05,VL07,VL08,VL09,VL10,VL11,VL12,
    ]
  },
  "Indore Plants Maintenance": {
    title: "Indore Plants Maintenance",
    description: "Keep your plants healthy and thriving year-round with our professional maintenance services. We handle everything from watering and pruning to pest control and soil health.",
    images: [
      IPM10,IPM11,IPM12,IPM01,IPM02,IPM03,IPM04,IPM05,IPM06,IPM07,IPM08,IPM09,
    ]
  }
};
 
const Services = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const category = params.get('category') || Object.keys(servicesData)[0]; // ✅ Use first key as default
  const service = servicesData[category];

  const handleChange = (selectedCategory) => {
    navigate(`/services?category=${encodeURIComponent(selectedCategory)}`);
  };

  // If invalid category, redirect to default
  if (!service) {
    navigate(`/services?category=${encodeURIComponent(Object.keys(servicesData)[0])}`);
    return null;
  }

  return (
    <div className="container pt-5 mt-5">
      {/* Buttons to switch categories */}
      <div className="text-center mb-4">
        {Object.keys(servicesData).map((cat) => (
          <button
            key={cat}
            className={`btn mx-2 mb-2 ${cat === category ? 'btn-success' : 'btn-outline-success'}`}
            onClick={() => handleChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <h2 className="text-center mb-3 fw-bold text-success">{service.title}</h2>
      <p className="text-center text-muted mb-4">{service.description}</p>

      <div className="row g-4">
        {service.images.map((url, index) => (
          <div className="col-md-4" key={index}>
            <img src={url} alt={service.title + index} className="service-img" />
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <a href="/contact" className="btn btn-outline-success px-4 py-2">
          Contact Us for {service.title}
        </a>
      </div>
    </div>
  );
};

export default Services;
