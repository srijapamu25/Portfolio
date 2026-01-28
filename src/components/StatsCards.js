import React from 'react';

const StatsCards = () => {
  const stats = [
    {
      title: "Years of Experience",
      value: "5+",
      subtitle: "Healthcare Data Analytics",
      icon: "fas fa-calendar-alt",
      description: "Epic Systems & Cerner Corp"
    },
    {
      title: "Process Efficiency",
      value: "25%",
      subtitle: "Faster Data Processing",
      icon: "fas fa-chart-line",
      description: "Automated reporting systems"
    },
    {
      title: "Decision Support",
      value: "20%",
      subtitle: "Improved Decision Making",
      icon: "fas fa-brain",
      description: "Real-time clinical dashboards"
    },
    {
      title: "Patient Outcomes",
      value: "18%",
      subtitle: "Reduced Readmissions",
      icon: "fas fa-hospital",
      description: "Predictive analytics models"
    }
  ];

  return (
    <div className="stats-section">
      <h2 className="section-title-dashboard">Professional Impact & Achievements</h2>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <div className="stat-icon">
                <i className={stat.icon}></i>
              </div>
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-subtitle">{stat.subtitle}</p>
              <p className="stat-title">{stat.title}</p>
              <p className="stat-description">{stat.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCards;