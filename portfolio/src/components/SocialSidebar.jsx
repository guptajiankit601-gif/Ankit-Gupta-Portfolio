import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import './SocialSidebar.css';

function SocialIcon({ id }) {
  switch (id) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.07 3.79-2.07 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94V21h-4V9Z" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.48 2.72a1 1 0 0 1 1.41 0l1.29 1.3a1 1 0 1 1-1.42 1.41l-.58-.58-5.94 5.95a2.75 2.75 0 0 0 0 3.89l3.2 3.2a2.75 2.75 0 0 0 3.89 0l2.9-2.9a1 1 0 0 1 1.42 1.41l-2.9 2.9a4.75 4.75 0 0 1-6.72 0l-3.2-3.2a4.75 4.75 0 0 1 0-6.72l6.65-6.66Zm2.22 6.08a1 1 0 0 1 1.41 0l3.08 3.08a2.5 2.5 0 0 1 0 3.54l-2.1 2.1a1 1 0 1 1-1.42-1.42l2.1-2.1a.5.5 0 0 0 0-.7L15.7 10.2a1 1 0 0 1 0-1.4Zm-3.7 3.2h6.5a1 1 0 1 1 0 2H12a1 1 0 1 1 0-2Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

export function SocialSidebar() {
  const { socialLinks } = portfolioData;

  return (
    <div className="icons-section">
      <div className="social-icons" role="list" aria-label="Social links">
        {socialLinks.map((item) => (
          <span className="social-icons__item" key={item.id} role="listitem">
            <motion.a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            >
              <SocialIcon id={item.id} />
            </motion.a>
          </span>
        ))}
      </div>
    </div>
  );
}
