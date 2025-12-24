import { resumeData } from '../data/resumeData';
import './Education.css';

const Education = () => {
  const { education, certifications, awards } = resumeData;

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education & Achievements</h2>

        <div className="education-content">
          {/* Education */}
          <div className="education-block">
            <h3 className="subsection-title">Education</h3>
            <div className="education-list">
              {education.map((edu, index) => (
                <div key={index} className="education-item">
                  <div className="edu-header">
                    <h4 className="institution">{edu.institution}</h4>
                    <span className="period">{edu.period}</span>
                  </div>
                  <p className="degree">{edu.degree}</p>
                  {edu.details && <p className="details">{edu.details}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="certifications-block">
            <h3 className="subsection-title">Certifications</h3>
            <div className="certifications-list">
              {certifications.map((cert, index) => (
                <div key={index} className="certification-item">
                  <svg className="cert-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div className="awards-block">
            <h3 className="subsection-title">Awards & Honors</h3>
            <div className="awards-list">
              {awards.map((award, index) => (
                <div key={index} className="award-item">
                  <div className="award-icon">🏆</div>
                  <div className="award-content">
                    <h4 className="award-title">{award.title}</h4>
                    <p className="award-org">{award.organization} • {award.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
