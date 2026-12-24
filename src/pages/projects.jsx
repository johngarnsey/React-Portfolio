import React, { useEffect, useState } from 'react';
import ProjectCard from '../components/projectCard';
import '../styles/projects.css';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [selectedTech, setSelectedTech] = useState('all');
  useEffect(() => {
    fetch('/data/projects.json')
      .then((response) => { if (!response.ok) throw new Error('Could not load projects'); return response.json(); })
      .then(setProjects)
      .catch((error) => console.error('Error loading projects:', error));
  }, []);
  const techs = ['all', ...new Set(projects.flatMap((project) => project.techStack || []))];
  const visible = selectedTech === 'all' ? projects : projects.filter((project) => (project.techStack || []).includes(selectedTech));
  return (
    <section className="projects-page" id="projects">
      <div className="projects-intro" data-aos="fade-up">
        <div><p className="eyebrow">SELECTED WORK <span className="section-index">/ 01—03</span></p>
          <h2>Built to explore.<br /><span>Made to be useful.</span></h2></div>
        <p className="projects-lede">A selection of projects shaped by curiosity, practical problem-solving, and a growing interest in secure software.</p>
      </div>
      {projects.length > 0 && <div className="project-filters" aria-label="Filter projects by technology">
        <button type="button" className={selectedTech === 'all' ? 'project-filter active' : 'project-filter'} onClick={() => setSelectedTech('all')}>All work <span>{projects.length}</span></button>
        {techs.filter((tech) => tech !== 'all').map((tech) => <button key={tech} type="button" className={selectedTech === tech ? 'project-filter active' : 'project-filter'} onClick={() => setSelectedTech(tech)}>{tech}</button>)}
      </div>}
      <div className="projects-list">{visible.map((project, index) => (
        <div className="project-reveal" key={project.id} data-aos="fade-up" data-aos-delay={index * 70}>
          <ProjectCard index={index + 1} title={project.title} description={project.description} techStack={project.techStack} github={project.github} image={project.image} />
        </div>
      ))}</div>
      {projects.length === 0 && <p className="projects-loading">Loading projects…</p>}
      <div className="projects-outro" data-aos="fade-up"><span>MORE IN PROGRESS</span><i aria-hidden="true" /></div>
    </section>
  );
}
export default Projects;
