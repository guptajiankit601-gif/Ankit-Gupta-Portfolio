import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import './Preloader.css';

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReduced);
  const [progress, setProgress] = useState(26);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return undefined;
    }

    const step1 = window.setTimeout(() => setProgress(78), 260);
    const step2 = window.setTimeout(() => {
      setProgress(100);
      setReady(true);
    }, 580);
    const done = window.setTimeout(() => setVisible(false), 1050);

    return () => {
      window.clearTimeout(step1);
      window.clearTimeout(step2);
      window.clearTimeout(done);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="loading-header">
            <span className="loader-title">{portfolioData.personalInfo.fullName}</span>
            <div className="loaderGame-container">
              <span className="loaderGame-bar" />
              <span className="loaderGame-bar" />
              <span className="loaderGame-bar" />
              <span className="loaderGame-bar" />
              <span className="loaderGame-ball" />
            </div>
          </div>

          <div className="loading-marquee-wrap">
            <div className="loading-marquee-row loading-marquee-row--right">
              <span>SOFTWARE DEVELOPER • B.TECH CSE-AIML • SOFTWARE DEVELOPER • </span>
              <span>SOFTWARE DEVELOPER • B.TECH CSE-AIML • SOFTWARE DEVELOPER • </span>
            </div>
            <div className="loading-marquee-row loading-marquee-row--left">
              <span>C++ • PYTHON • JAVASCRIPT • REACT • DSA • C++ • PYTHON • </span>
              <span>C++ • PYTHON • JAVASCRIPT • REACT • DSA • C++ • PYTHON • </span>
            </div>
          </div>

          <div className="loading-wrap">
            <button
              type="button"
              className="loading-button"
              tabIndex={-1}
              onClick={() => setVisible(false)}
            >
              <span>{ready ? 'WELCOME' : `LOADING ${progress}%`}</span>
              <span className="loading-cursor" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
