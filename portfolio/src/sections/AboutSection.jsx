import { motion } from 'framer-motion';
import { HudFrame } from '../components/HudFrame';
import { PillTag } from '../components/PillTag';
import { portfolioData } from '../data/portfolioData';
import './AboutSection.css';

export function AboutSection() {
  const { about, personalInfo } = portfolioData;

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <motion.div
        className="about-ambient-left"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <span className="about-ambient-left__tag">
          {personalInfo.degree} // {personalInfo.graduationYear}
        </span>
        <p className="about-ambient-left__quote">
          Engineering fundamentals, <span>AI &amp; ML</span> curiosity, and clean software design.
        </p>
        <p className="about-ambient-left__meta">{personalInfo.college}</p>
      </motion.div>

      <div className="about-container">
        <motion.div
          className="about-monitor-backdrop"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="about-monitor-glow" aria-hidden="true" />

          <HudFrame className="about-hud-wrapper">
            <div className="about-hud-border-h about-hud-border-h--top" aria-hidden="true" />

            <div className="about-hud-header">
              <PillTag variant="accent" showDot>
                {about.badge}
              </PillTag>
              <span className="about-hud-status">{about.statusLabel}</span>
            </div>

            <h2 id="about-heading" className="about-heading">
              {about.heading}
            </h2>

            <div className="about-lines">
              {about.lines.map((line, index) => (
                <motion.p
                  key={index}
                  className="about-line-text"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: [0.2, 0.8, 0.2, 1],
                  }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <div className="about-hud-border-h about-hud-border-h--bottom" aria-hidden="true" />
            <div className="about-hud-footer text-mono-meta">
              <span>{about.footerLeft}</span>
              <span>{about.footerRight}</span>
            </div>
          </HudFrame>
        </motion.div>
      </div>
    </section>
  );
}
