import { motion } from 'framer-motion';
import { Footer } from '../components/Footer';
import { portfolioData } from '../data/portfolioData';
import './ContactSection.css';

export function ContactSection() {
  const { personalInfo, socialLinks } = portfolioData;

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="contact"
      className="contact-section section-container"
      aria-labelledby="contact-heading"
    >
      <motion.h2
        id="contact-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {personalInfo.fullName}
      </motion.h2>

      <div className="contact-flex">
        <div className="contact-box">
          <h3>Email</h3>
          <p>
            <a href={`mailto:${personalInfo.email}`} className="contact-email-link">
              {personalInfo.email}
            </a>
          </p>

          <h3>Location</h3>
          <p>{personalInfo.location}</p>
        </div>

        <div className="contact-box">
          <h3>Social</h3>
          <div className="contact-social-list">
            {socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="contact-social"
              >
                <span>{item.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-box">
          <Footer />
        </div>
      </div>

      <div className="back-to-top-wrap">
        <button type="button" className="btn-pill-ghost" onClick={scrollToTop}>
          ↑ Back to Top
        </button>
      </div>
    </section>
  );
}
