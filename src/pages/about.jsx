import React from 'react';
import '../styles/about.css';

function About() {
  return (
    <section className="about-page" id="about">
      <div className="about-mark" data-aos="fade-right">
        <span>Curious</span><strong>by<br />nature.</strong><span>Careful by design.</span>
      </div>
      <div className="about-content" data-aos="fade-up">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2>Learning never really stops.</h2>
        <p>I’m John Garnsey, a technology professional focused on growing my skills in cybersecurity and software development. I enjoy understanding how systems fit together, solving practical problems, and making things clearer and safer to use.</p>
        <p>This portfolio is a living record of that work: projects, lessons, and the ideas I’m exploring next.</p>
        <a href="/Resume-John Garnsey.pdf" download="Resume-John Garnsey.pdf" className="btn btn-outline">Download my resume ↓</a>
      </div>
    </section>
  );
}
export default About;
