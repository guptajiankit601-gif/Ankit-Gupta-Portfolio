import { motion } from 'framer-motion';
import './ProjectCard.css';

export function ProjectCard({ project, delay = 0 }) {
  const hasTechnologies = project.technologies && project.technologies.length > 0;
  const primaryLink = project.liveUrl || project.githubUrl;

  return (
    <motion.article
      className="work-box"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="work-title">
        <h3>{project.index}</h3>
        <div className="work-title__meta">
          <h4 className="work-title__name">{project.title}</h4>
          <p className="work-title__category">{project.category}</p>
        </div>
      </div>

      <div className="work-info">
        <h4>Tools and features</h4>
        <p>
          {hasTechnologies
            ? project.technologies.join(', ')
            : 'Actual technologies pending project source inspection'}
        </p>
      </div>

      <div className="work-image-in">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="work-image-placeholder">
            <span className="work-image-placeholder__badge">{project.status}</span>
            <span className="work-image-placeholder__title">{project.title}</span>
            {project.tagline && (
              <span className="work-image-placeholder__sub">{project.tagline}</span>
            )}
          </div>
        )}

        {primaryLink && (
          <a
            href={primaryLink}
            target="_blank"
            rel="noreferrer"
            className="work-link"
            aria-label={`Open ${project.title}`}
          >
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      <p className="work-desc">{project.description}</p>

      <div className="work-actions">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-pill-outline"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-pill-outline"
          >
            Live Demo <span aria-hidden="true">↗</span>
          </a>
        )}

        {!project.githubUrl && !project.liveUrl && (
          <span className="work-status-note">Repository / Demo links not yet added</span>
        )}
      </div>
    </motion.article>
  );
}
