import { resumeData } from '../data/resumeData';
import './Experience.css';

const Experience = () => {
  const { experience } = resumeData;

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>

        <div className="timeline">
          {experience.map((job, jobIndex) => (
            <div key={jobIndex} className="timeline-item">
              <div className="timeline-content">
                <div className="company-header">
                  <h3 className="company-name">{job.company}</h3>
                  <span className="company-location">{job.location}</span>
                </div>

                {job.positions.map((position, posIndex) => (
                  <div key={posIndex} className="position">
                    <div className="position-header">
                      <h4 className="position-title">{position.title}</h4>
                      <span className="position-period">{position.period}</span>
                    </div>

                    <ul className="achievements">
                      {position.achievements.map((achievement, achIndex) => (
                        <li key={achIndex}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
