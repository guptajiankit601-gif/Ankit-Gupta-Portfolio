import { motion } from 'framer-motion';
import './SectionHeading.css';

export function SectionHeading({ children, className = '' }) {
  return (
    <motion.h2
      className={`section-heading-gradient ${className}`.trim()}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.h2>
  );
}
