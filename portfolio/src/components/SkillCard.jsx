import { motion } from 'framer-motion';
import { SkillIcon } from './SkillIcon';
import './SkillCard.css';

export function SkillCard({ name, icon, delay = 0 }) {
  return (
    <motion.div
      className="techstack-item"
      role="listitem"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <span className="techstack-item__icon">
        <SkillIcon id={icon} />
      </span>
      <span className="techstack-item__label">{name}</span>
    </motion.div>
  );
}
