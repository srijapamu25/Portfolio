import React, { useState, useEffect } from 'react';
import './App.css';

// Components
import SidebarProfile from './components/SidebarProfile';
import StatsCards from './components/StatsCards';
import Skills from './components/Skills';
import ProjectsGrid from './components/ProjectsGrid';
import Experience from './components/Experience';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`App dashboard-layout ${isLoaded ? 'loaded' : ''}`}>
      {/* Floating Data Elements */}
      <div className="floating-data-element data-dot-1"></div>
      <div className="floating-data-element data-dot-2"></div>
      <div className="floating-data-element data-dot-3"></div>
      <div className="floating-data-element data-dot-4"></div>
      
      <div className="dashboard-container">
        <SidebarProfile />
        <main className="main-content">
          <div className="content-header">
            <h1>Data Analytics Portfolio</h1>
            <p>Transforming healthcare through data-driven insights</p>
          </div>
          <StatsCards />
          <Skills />
          <ProjectsGrid />
          <Experience />
        </main>
      </div>
    </div>
  );
}

export default App;