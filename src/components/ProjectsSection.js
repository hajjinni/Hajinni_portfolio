import { projects } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function ProjectsSection() {
  return (
    <section className="content-card" id="projects">
      <SectionHeading
        label="Projects"
        eyebrow="Featured Projects."
        title="Real-world projects driven by scalability and clean architecture"
        intro="A collection of full-stack projects showcasing real-time application architecture, secure authentication systems, API integration, responsive frontend development, and scalable backend engineering."
      />
      <div className="project-grid">
        {projects.map((project, index) => (
          <article
            className="project-card interactive-card"
            key={project.title}
            data-reveal="card"
            style={{ '--delay': `${index * 0.1}s` }}
          >
            <div className="project-preview">
              <div className="project-preview-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="project-preview-body">
                <strong>{project.preview}</strong>
                <p>{project.title}</p>
              </div>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="detail-list">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            {project.link ? (
              <a
                className="text-link interactive-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                {project.linkLabel}
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;