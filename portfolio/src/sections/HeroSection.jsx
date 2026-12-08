import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import './HeroSection.css';

function CyberPortraitPlaceholder({ monogram, degree, graduationYear }) {
  return (
    <div className="landing-holo-bust">
      <svg viewBox="0 0 320 380" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="bustGlow" cx="50%" cy="38%" r="55%">
            <stop offset="0%" stopColor="#eae5ec" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#c2a4ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0b080c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="shoulderFill" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#dcd2ea" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#7f40ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0b080c" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle orbital halo */}
        <circle
          cx="160"
          cy="145"
          r="116"
          stroke="rgba(194, 164, 255, 0.24)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="160"
          cy="145"
          r="92"
          stroke="rgba(194, 164, 255, 0.14)"
          strokeWidth="1"
        />

        {/* Head & shoulders silhouette inspired by the reference 3D centerpiece */}
        <path
          d="M52 365C56 278 96 244 160 244C224 244 264 278 268 365"
          fill="url(#shoulderFill)"
        />
        <rect x="139" y="206" width="42" height="44" rx="18" fill="url(#bustGlow)" />
        <ellipse cx="160" cy="146" rx="56" ry="68" fill="url(#bustGlow)" />
        <path
          d="M104 134C104 94 128 74 160 74C192 74 216 94 216 134C216 112 195 102 160 102C125 102 104 112 104 134Z"
          fill="#191024"
        />
        <text
          x="160"
          y="164"
          textAnchor="middle"
          fill="#0b080c"
          fontFamily="Geist, sans-serif"
          fontSize="34"
          fontWeight="700"
          letterSpacing="3"
        >
          {monogram}
        </text>
      </svg>
      <span className="landing-holo-badge">
        {degree} • {graduationYear}
      </span>
    </div>
  );
}

export function HeroSection() {
  const { personalInfo } = portfolioData;
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const centerpieceY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);
  const centerpieceScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 0.94]);
  const rimScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 1.25]);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="landing-section"
      aria-label="Introduction"
    >
      <div className="landing-stage">
        <motion.div
          className="landing-intro"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="landing-intro__greeting">{personalInfo.greeting}</p>
          <h1>
            <span className="landing-intro__name-line">{personalInfo.firstName}</span>
            <span className="landing-intro__name-line">{personalInfo.lastName}</span>
          </h1>

          <ul className="landing-interests" aria-label="Core areas of interest">
            {personalInfo.interests.map((interest, idx) => (
              <motion.li
                key={interest}
                className="landing-interests__item"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.22 + idx * 0.05 }}
              >
                {interest}
              </motion.li>
            ))}
          </ul>

          <div className="landing-ctas">
            <motion.a
              href="#work"
              className="btn-gradient-primary"
              onClick={(e) => scrollToSection(e, 'work')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View Work <span aria-hidden="true">↓</span>
            </motion.a>
            <motion.a
              href="#contact"
              className="btn-pill-outline"
              onClick={(e) => scrollToSection(e, 'contact')}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Me <span aria-hidden="true">↗</span>
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="landing-centerpiece"
          style={{ y: centerpieceY, scale: centerpieceScale }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <motion.div
            className="character-rim"
            style={{ scale: rimScale }}
            aria-hidden="true"
          />
          <div className="landing-portrait-wrap">
            {personalInfo.profilePhotoUrl ? (
              <img
                src={personalInfo.profilePhotoUrl}
                alt={personalInfo.fullName}
                className="landing-portrait-img"
                fetchPriority="high"
                decoding="async"
              />
            ) : (
              <CyberPortraitPlaceholder
                monogram={personalInfo.monogram}
                degree={personalInfo.degree}
                graduationYear={personalInfo.graduationYear}
              />
            )}
          </div>
        </motion.div>

        <motion.div
          className="landing-info"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="landing-info__prefix">{personalInfo.rolePrefix}</p>
          <p className="landing-info-h2">{personalInfo.primaryRole}</p>
          <p className="landing-h2-info">{personalInfo.secondaryRole}</p>
          <p className="landing-info__subtitle">{personalInfo.roleTitle}</p>
        </motion.div>
      </div>
    </section>
  );
}
