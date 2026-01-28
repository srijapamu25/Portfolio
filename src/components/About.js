import React from 'react';

const About = () => {
  const highlights = [
    {
      icon: "fas fa-chart-line",
      title: "Data Analytics Excellence",
      description: "Proficient in analyzing complex healthcare datasets using SQL, Excel, and Python for predictive analytics and decision support."
    },
    {
      icon: "fas fa-database",
      title: "Healthcare Systems Integration",
      description: "Expertise in integrating and managing healthcare data systems, including EHR/EMR systems like Epic and Cerner."
    },
    {
      icon: "fas fa-shield-alt",
      title: "Compliance & Governance",
      description: "Strong background in data governance and ensuring compliance with HIPAA and healthcare regulatory standards."
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Professional Summary</h2>
        <p className="section-subtitle">Transforming healthcare through data-driven insights and advanced analytics</p>
        <div className="about-content">
          <div className="about-text">
            <p>Experienced Health Data Analyst with around 5 years of expertise in healthcare data analysis, statistical modelling, and data visualization to improve healthcare delivery and operational efficiency.</p>
            
            <div className="highlights">
              {highlights.map((highlight, index) => (
                <div key={index} className="highlight-item" style={{animationDelay: `${index * 0.2}s`}}>
                  <i className={highlight.icon}></i>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;