import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { HoverRollLink } from './HoverRollLink';
import './Navbar.css';

export function Navbar() {
  const { personalInfo, navLinks } = portfolioData;
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.href.replace('#', ''));
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navLinks]);

  const handleNavClick = (event, href) => {
    if (!href.startsWith('#')) return;
    const targetId = href.slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    event.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    targetEl.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', href);
    setActiveSection(href);
  };

  return (
    <header className="header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <a
        href="#top"
        className="navbar-title"
        aria-label={`${personalInfo.fullName} — Home`}
        onClick={(e) => handleNavClick(e, '#top')}
      >
        {personalInfo.monogram}
      </a>

      <a href={`mailto:${personalInfo.email}`} className="navbar-connect">
        {personalInfo.email}
      </a>

      <nav aria-label="Primary">
        <ul>
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href} className="nav-list-item">
                <HoverRollLink
                  href={link.href}
                  label={link.label}
                  isActive={isActive}
                  onClick={(e) => handleNavClick(e, link.href)}
                />
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="nav-active-indicator"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
