import { motion } from 'framer-motion';
import './AchievementCard.css';

export function AchievementCard({ item, delay = 0 }) {
  return (
    <motion.article
      className="project-feature-col"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="achievement-card__top">
        <span className="achievement-card__code">{item.code}</span>
        <span className="achievement-card__badge">
          <span className="achievement-card__dot" aria-hidden="true" />
          {item.status}
        </span>
      </div>

      <h4 className="achievement-card__title">{item.title}</h4>
      <p className="achievement-card__meta">
        {item.team} • {item.year}
      </p>
      <p className="achievement-card__desc">{item.description}</p>
    </motion.article>
  );
}
