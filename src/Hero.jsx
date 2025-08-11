import React from 'react';
import './Hero.css';


const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-left">
        <h1>Ready to Start Your <br /> Adventure?</h1>
        <p>Let us help you create the perfect journey. Our travel experts are ready to craft your dream vacation.</p>
      </div>

      <div className="hero-right">
        <img src="/IMG/img3.png" alt="Traveler" className="hero-img" />
      </div>
    </div>
  );
};

export default Hero;
