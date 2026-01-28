import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: "Health Data Analyst",
      company: "Epic Systems",
      date: "December 2023 – Present",
      location: "Verona, WI",
      achievements: [
        "Developed comprehensive patient management system reports using SQL and Tableau, providing actionable insights into patient care and hospital performance",
        "Designed and implemented data dashboards to monitor clinical performance, improving access to real-time metrics and enhancing decision-making by 20%",
        "Utilized R and Power BI to create visualizations and predictive models that forecast patient outcomes, reducing wait times by 15%",
        "Developed and maintained automated reports, reducing manual data entry errors and improving data processing time by 25%"
      ]
    },
    {
      title: "Healthcare Data Analyst",
      company: "Cerner Corporation",
      date: "April 2020 – August 2023",
      location: "Remote",
      achievements: [
        "Analyzed EHR data to identify healthcare trends, such as patient demographics, disease prevalence, and treatment efficacy",
        "Developed Power BI dashboards for hospital management, tracking patient care quality and operational performance",
        "Assisted in the development of custom data models to predict patient care outcomes, reducing readmission rates by 18%",
        "Implemented data analytics solutions for tracking healthcare trends, leading to more targeted public health initiatives"
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-subtitle">Building impactful healthcare solutions through data analytics and system optimization</p>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item" style={{animationDelay: `${index * 0.3}s`}}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <span className="timeline-date">{exp.date}</span>
                <span className="timeline-location">{exp.location}</span>
                <ul>
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;