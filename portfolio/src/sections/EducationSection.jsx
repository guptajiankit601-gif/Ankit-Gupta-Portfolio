import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { AchievementCard } from '../components/AchievementCard';
import { portfolioData } from '../data/portfolioData';
import './EducationSection.css';

export function EducationSection() {
  const { educationHeading, education, achievementsHeading, achievements } =
    portfolioData;
  const timelineRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [prefersReduced ? 1 : 0.15, 1]);

  return (
    <section
      id="education"
      className="career-section section-container"
      aria-labelledby="education-heading"
    >
      <div className="career-section__header">
        <motion.h2
          id="education-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {educationHeading}
        </motion.h2>
      </div>

      <div ref={timelineRef} className="career-info">
        <motion.div
          className="career-timeline"
          style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
          aria-hidden="true"
        >
          <div className="career-dot" />
        </motion.div>

        {education.map((entry, idx) => (
          <motion.article
            key={entry.id}
            className="career-info-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="career-info-in">
              <div>
                <h4>{entry.title}</h4>
                <h5>{entry.institution}</h5>
              </div>
              <h3>{entry.year}</h3>
            </div>
            <p>{entry.description}</p>
          </motion.article>
        ))}
      </div>

      {achievements.length > 0 && (
        <div id="achievements" className="achievements-subblock">
          <div className="achievements-subblock__header">
            <h3 className="achievements-subblock__title">{achievementsHeading}</h3>
          </div>
          <div className="achievements-grid">
            {achievements.map((item, idx) => (
              <AchievementCard key={item.id} item={item} delay={idx * 0.08} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
