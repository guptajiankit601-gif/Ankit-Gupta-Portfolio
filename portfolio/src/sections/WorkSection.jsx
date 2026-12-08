import { ProjectCard } from '../components/ProjectCard';
import { portfolioData } from '../data/portfolioData';
import './WorkSection.css';

export function WorkSection() {
  const { projects } = portfolioData;

  return (
    <section
      id="work"
      className="work-section section-container"
      aria-labelledby="work-heading"
    >
      <div className="work-section__header">
        <h2 id="work-heading">
          My <span>Work</span>
        </h2>
      </div>

      <div className="work-flex">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} delay={idx * 0.1} />
        ))}
      </div>
    </section>
  );
}
