import { useState } from 'react';
import { motion } from 'framer-motion';
import { HudFrame } from '../components/HudFrame';
import { PillTag } from '../components/PillTag';
import { portfolioData } from '../data/portfolioData';
import './WhatIDoSection.css';

export function WhatIDoSection() {
  const { whatIDo } = portfolioData;
  const [activeId, setActiveId] = useState(whatIDo.cards[0]?.id ?? null);

  return (
    <section id="what-i-do" className="whatIDO" aria-labelledby="what-i-do-heading">
      <div className="what-desk-glow" aria-hidden="true" />

      <div className="what-box-title">
        <motion.h2
          id="what-i-do-heading"
          className="what-title-kinetic"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span>{whatIDo.titleLines[0]}</span>
          <span>{whatIDo.titleLines[1]}</span>
          <span className="what-title-kinetic__accent">{whatIDo.titleLines[2]}</span>
        </motion.h2>
      </div>

      <div className="what-box-cards">
        <div className="what-box-in">
          {whatIDo.cards.map((card, index) => {
            const isActive = activeId === card.id;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <HudFrame variant="white">
                  <button
                    type="button"
                    className={`what-content ${isActive ? 'what-content-active' : ''}`.trim()}
                    aria-expanded={isActive}
                    onClick={() => setActiveId(isActive ? null : card.id)}
                  >
                    <h3 className="what-content__title">{card.title}</h3>
                    <p className="what-content__subtitle">{card.subtitle}</p>
                    <p className="what-content__desc">{card.description}</p>

                    <span className="what-content__label">SKILLSET &amp; TOOLS</span>

                    <div className="what-content__footer">
                      <div className="what-content__tags">
                        {card.tags.map((tag) => (
                          <PillTag key={tag}>{tag}</PillTag>
                        ))}
                      </div>
                      <span className="what-arrow" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </div>
                  </button>
                </HudFrame>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
