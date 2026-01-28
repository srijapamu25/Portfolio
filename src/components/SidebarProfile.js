import React from 'react';

const SidebarProfile = () => {
  return (
    <div className="sidebar-profile">
      <div className="profile-card">
        <div className="profile-image-container">
          <img src="/images/srijaimage.png" alt="Srija Pamu" className="sidebar-profile-image" />
        </div>
        <h2>Srija Pamu</h2>
        <p className="profile-title">Health Data Analyst</p>
        <p className="profile-location">St Louis, MO</p>
        
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-number">5+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">25%</span>
            <span className="stat-label">Process Improvement</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">20%</span>
            <span className="stat-label">Decision Enhancement</span>
          </div>
        </div>
        
        <div className="profile-contact">
          <div className="contact-item">
            <i className="fas fa-envelope"></i>
            <span>srisaiweb25@gmail.com</span>
          </div>
          <div className="contact-item">
            <i className="fas fa-phone"></i>
            <span>+1 636-406-2040</span>
          </div>
          <div className="contact-item">
            <i className="fab fa-linkedin"></i>
            <a href="https://www.linkedin.com/in/srija-pamu12" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
          </div>
        </div>
        
        <button className="contact-btn">
          <i className="fas fa-paper-plane"></i>
          Get In Touch
        </button>
      </div>
    </div>
  );
};

export default SidebarProfile;