import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Data Analyst &<br />
          Financial Reporting Specialist
        </h1>
        <p className="hero-subtitle">
          Transforming complex data into actionable insights through 
          advanced analysis, automation, and visualization
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary">Get in Touch</a>
          <a href="#experience" className="btn btn-secondary">View Work</a>
        </div>
      </div>
      <div className="hero-decoration">
        <div className="decoration-circle">
          <img src="gallery/first-img.jpg"/>
        </div>
      </div>
    </section>
  );
};

export default Hero;
