import { resumeData } from '../data/resumeData';
import './Skills.css';

const Skills = () => {
  const { skills } = resumeData;

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>

        <div className="skills-grid">
          {Object.entries(skills).map(([category, items], index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category}</h3>
              <div className="skill-tags">
                {items.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">{skill}</span>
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
