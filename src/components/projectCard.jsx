import React, { useState } from 'react';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import '../styles/projects.css';

function ProjectCard({ index, title, description, techStack = [], github, image }) {
  const [hasError, setHasError] = useState(false);
  return (
    <article className="project-card">
      <div className="project-visual">
        {!hasError && image ? (
          <img src={image} alt={title + ' project preview'} className="project-image" onError={() => setHasError(true)} />
        ) : (
          <div className="project-image-fallback" aria-hidden="true"><span>{title}</span></div>
        )}
        <span className="project-number">{String(index).padStart(2, '0')}</span>
        <span className="project-visual-glow" aria-hidden="true" />
      </div>
      <div className="project-info">
        <div className="project-title-row">
          <div><p className="project-kicker">FEATURED PROJECT · {String(index).padStart(2, '0')}</p><h3>{title}</h3></div>
          {github && <a className="project-link-icon" href={github} target="_blank" rel="noopener noreferrer" aria-label={'View ' + title + ' on GitHub'}><FaArrowUpRightFromSquare /></a>}
        </div>
        <p className="project-description">{description}</p>
        <div className="tech-stack" aria-label="Technologies used">
          {techStack.map((tech) => <span key={tech} className="tech">{tech}</span>)}
        </div>
        {github && <a className="project-github-link" href={github} target="_blank" rel="noopener noreferrer"><FaGithub /> View source <span aria-hidden="true">↗</span></a>}
      </div>
    </article>
  );
}

export default ProjectCard;
