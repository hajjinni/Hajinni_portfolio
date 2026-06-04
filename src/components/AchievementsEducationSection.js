import { achievements, education, Intermediate } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function AchievementsEducationSection() {
  return (
    <section className="content-card split-card" id="education">
      <div data-reveal="column">
        <SectionHeading
          label="Operational Impact"
          eyebrow="Key Achievements."
          title="Driven by scalable engineering and real-world problem solving"
        />
        <ul className="detail-list">
          {achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
        </ul>
      </div>

      <div data-reveal="column">
        <SectionHeading
          label="Academic Journey"
          eyebrow="Education & Certifications."
          title="Information Technology Graduated"
        />
        <div className="education-card interactive-card" data-reveal="card">
          <h3>{education.degree}</h3>
          <p>{education.college}</p>
          <span>{education.period}</span>
          <strong>{education.cgpa}</strong>

          <h3>{Intermediate.degree}</h3>
          <p>{Intermediate.college}</p>
          <span>{Intermediate.period}</span>
          <strong>{Intermediate.cgpa}</strong>
        </div>
      </div>
    </section>
  );
}

export default AchievementsEducationSection;