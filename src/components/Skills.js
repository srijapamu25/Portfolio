import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      icon: "fas fa-chart-bar",
      title: "Data Analysis & Statistics",
      skills: ["SQL", "Python", "R", "Excel", "SAS", "SPSS"]
    },
    {
      icon: "fas fa-chart-pie",
      title: "Data Visualization",
      skills: ["Tableau", "Power BI", "Looker", "R Shiny", "D3.js"]
    },
    {
      icon: "fas fa-hospital",
      title: "Healthcare Systems",
      skills: ["Epic Systems", "Cerner", "FHIR", "HL7", "ICD-10", "CPT"]
    },
    {
      icon: "fas fa-cloud",
      title: "Cloud Technologies",
      skills: ["AWS", "Google Cloud", "Azure", "BigQuery", "Docker"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Comprehensive expertise in healthcare data technologies and analytical tools</p>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category" style={{animationDelay: `${index * 0.2}s`}}>
              <h3><i className={category.icon}></i> {category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;