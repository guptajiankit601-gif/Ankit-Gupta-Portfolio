import { portfolioData } from '../data/portfolioData';
import './ResumeButton.css';

export function ResumeButton() {
  const { resumeUrl } = portfolioData.personalInfo;
  if (!resumeUrl) return null;

  return (
    <a
      id="resumeBtn"
      className="resume-button"
      href={resumeUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Open Resume PDF"
    >
      RESUME
      <span className="resume-button__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <line x1="8" y1="8" x2="16" y2="8" />
          <line x1="8" y1="12" x2="16" y2="12" />
          <line x1="8" y1="16" x2="13" y2="16" />
        </svg>
      </span>
    </a>
  );
}
