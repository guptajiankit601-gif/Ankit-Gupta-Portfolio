import { motion } from 'framer-motion';
import { SkillCard } from '../components/SkillCard';
import { portfolioData } from '../data/portfolioData';
import './TechStackSection.css';

function WireframeVortexBackdrop() {
  return (
    <div className="techstack-vortex" aria-hidden="true">
      <div className="techstack-vortex__glow" />
      <svg
        className="techstack-vortex__svg"
        viewBox="0 0 1200 600"
        fill="none"
      >
        <g stroke="#c2a4ff" strokeOpacity="0.34" strokeWidth="1">
          <ellipse cx="600" cy="340" rx="540" ry="185" />
          <ellipse cx="600" cy="360" rx="430" ry="145" />
          <ellipse cx="600" cy="380" rx="320" ry="108" />
          <ellipse cx="600" cy="400" rx="215" ry="74" />
          <ellipse cx="600" cy="422" rx="115" ry="40" />
          <line x1="60" y1="340" x2="485" y2="422" />
          <line x1="1140" y1="340" x2="715" y2="422" />
          <line x1="220" y1="210" x2="520" y2="422" />
          <line x1="980" y1="210" x2="680" y2="422" />
          <line x1="410" y1="165" x2="565" y2="422" />
          <line x1="790" y1="165" x2="635" y2="422" />
          <line x1="600" y1="155" x2="600" y2="462" />
        </g>
      </svg>
    </div>
  );
}

export function TechStackSection() {
  const { skillGroups } = portfolioData;

  return (
    <section id="tech" className="techstack-new" aria-labelledby="tech-heading">
      <WireframeVortexBackdrop />
      <div className="techstack-edge-fade" aria-hidden="true" />

      <div className="techstack-content">
        <motion.h2
          id="tech-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
        >
          TECH STACK
        </motion.h2>

        <div className="techstack-pyramid">
          {skillGroups.map((group, groupIndex) => (
            <div key={group.id} className="techstack-group">
              <h3 className="techstack-group__label">{group.category}</h3>
              <div
                className="techstack-row"
                role="list"
                aria-label={`${group.category} skills`}
              >
                {group.items.map((skill, itemIndex) => (
                  <SkillCard
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                    delay={groupIndex * 0.08 + itemIndex * 0.04}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
