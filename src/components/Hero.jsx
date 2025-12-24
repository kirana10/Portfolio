import { resumeData } from '../data/resumeData';
import profileImage from '../assets/kirana-profile.jpeg';
import './Hero.css';

const Hero = () => {
  const { personal, summary } = resumeData;

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-image-container">
          <div className="hero-image-wrapper">
            <img src={profileImage} alt="Kirana JP" className="hero-image" />
          </div>
        </div>

        <h1 className="hero-title">
          <span className="greeting">Hi, I'm</span>
          <span className="name">{personal.name}</span>
        </h1>
        <h2 className="hero-subtitle">Software engineer - DevOps</h2>
        <p className="hero-description">{summary}</p>

        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary">Get In Touch</a>
          <a href="#experience" className="btn btn-secondary">View My Work</a>
        </div>

        <div className="hero-links">
          <a href={`mailto:${personal.email}`} className="hero-link" aria-label="Email">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </a>
          <a href={`https://${personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="hero-link" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
        </div>
      </div>

      <div className="hero-background">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
        <div className="gradient-sphere sphere-3"></div>
      </div>
    </section>
  );
};

export default Hero;
