import React from 'react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        {/* Animated Data Points */}
        <div className="data-point"></div>
        <div className="data-point"></div>
        <div className="data-point"></div>
        <div className="data-point"></div>
        <div className="data-point"></div>
        
        {/* Floating Charts */}
        <div className="floating-chart chart-1">
          <div className="chart-bar" style={{height: '20px', animationDelay: '0s'}}></div>
          <div className="chart-bar" style={{height: '35px', animationDelay: '0.5s'}}></div>
          <div className="chart-bar" style={{height: '25px', animationDelay: '1s'}}></div>
          <div className="chart-bar" style={{height: '40px', animationDelay: '1.5s'}}></div>
        </div>
        
        <div className="floating-chart chart-2">
          <div className="chart-line"></div>
        </div>
        
        <div className="data-visualization"></div>
        
        {/* Network Connection Lines */}
        <div className="network-line network-line-1"></div>
        <div className="network-line network-line-2"></div>
        <div className="network-line network-line-3"></div>
        
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-image">
              <img src="/images/srijaimage.png" alt="Srija Pamu" className="profile-image" />
            </div>
          </div>
          <div className="hero-right">
            <h1>Srija Pamu</h1>
            <h2>Health Data Analyst</h2>
            <p>Transforming healthcare through data-driven insights and analytics</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => scrollToSection('contact')}>Get In Touch</button>
              <button className="btn-secondary" onClick={() => scrollToSection('experience')}>View Experience</button>
            </div>
            <div className="hero-contact">
              <span><i className="fas fa-map-marker-alt"></i> St Louis, MO</span>
              <span><i className="fas fa-phone"></i> +1 636-406-2040</span>
              <span><i className="fas fa-envelope"></i> srisaiweb25@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;