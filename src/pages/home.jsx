import React from 'react';
import '../styles/main.css';

function Home() {
  return (
    <section className="hero" id="home">
      <p className="eyebrow" data-aos="fade-up">JOHN GARNSEY · DEVELOPER</p>
      <h1 data-aos="fade-up" data-aos-delay="80">Building thoughtful software <span>with security in mind.</span></h1>
      <p className="hero-intro" data-aos="fade-up" data-aos-delay="160">
        I work across software development, information security, and IT infrastructure,
        bringing analytical problem-solving to practical, user-focused applications.
      </p>
      <div className="hero-buttons" data-aos="fade-up" data-aos-delay="240">
        <a href="#projects" className="btn btn-gradient">Explore my work ↘</a>
        <a href="#contact" className="text-link">Get in touch ↗</a>
      </div>
      <p className="hero-note" data-aos="fade-up" data-aos-delay="320"><span className="status-dot" /> Currently learning, building, and improving</p>
    </section>
  );
}
export default Home;
