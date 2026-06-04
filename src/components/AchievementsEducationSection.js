import { achievements, education, Intermediate } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function AchievementsEducationSection() {
  return (
    <section className="content-card split-card" id="education">
      <div data-reveal="column">
        <SectionHeading
          label="Operational Impact"
          eyebrow="Key Achievements."
          title="Building resilient infrastructure with modern DevOps practicesng"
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
        />
        <div className="education-card interactive-card" data-reveal="card">
          <h3>{education.degree}</h3>
          <p>{education.college}</p>
          <span>{education.period}</span>
          <strong>{education.cgpa}</strong>
        </div>
      </div>
    </section>
  );
}

export default AchievementsEducationSection;