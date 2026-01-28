import React from 'react';

const ProjectsGrid = () => {
  const projects = [
    {
      title: "Patient Management Dashboard",
      company: "Epic Systems",
      description: "Comprehensive reporting system providing actionable insights into patient care and hospital performance using SQL and Tableau.",
      tech: ["SQL", "Tableau", "Python"],
      metrics: "20% decision improvement",
      status: "Active"
    },
    {
      title: "Predictive Analytics Model",
      company: "Epic Systems", 
      description: "R and Power BI visualizations forecasting patient outcomes and optimizing hospital resource allocation.",
      tech: ["R", "Power BI", "Python"],
      metrics: "15% wait time reduction",
      status: "Completed"
    },
    {
      title: "EHR Data Analysis Platform",
      company: "Cerner Corporation",
      description: "Healthcare trends analysis identifying patient demographics, disease prevalence, and treatment efficacy patterns.",
      tech: ["SQL", "Python", "Power BI"],
      metrics: "18% readmission reduction",
      status: "Completed"
    },
    {
      title: "Automated Reporting System",
      company: "Epic Systems",
      description: "Developed automated reports reducing manual data entry errors and improving processing efficiency.",
      tech: ["Python", "SQL", "Automation"],
      metrics: "25% time reduction",
      status: "Active"
    },
    {
      title: "Healthcare KPI Dashboard",
      company: "Cerner Corporation",
      description: "Power BI dashboards tracking patient care quality, resource utilization, and operational performance metrics.",
      tech: ["Power BI", "SQL", "DAX"],
      metrics: "Real-time insights",
      status: "Completed"
    },
    {
      title: "Data Governance Framework",
      company: "Epic Systems",
      description: "Implemented protocols ensuring data quality and consistency across healthcare systems with HIPAA compliance.",
      tech: ["Data Governance", "HIPAA", "Quality"],
      metrics: "100% compliance",
      status: "Ongoing"
    }
  ];

  return (
    <div className="projects-section">
      <h2 className="section-title-dashboard">Portfolio Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-header">
              <div className="project-status">
                <span className={`status-badge ${project.status.toLowerCase()}`}>
                  {project.status}
                </span>
              </div>
              <div className="project-company">{project.company}</div>
            </div>
            
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            
            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i} className="tech-tag">{tech}</span>
              ))}
            </div>
            
            <div className="project-metrics">
              <i className="fas fa-chart-bar"></i>
              <span>{project.metrics}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsGrid;