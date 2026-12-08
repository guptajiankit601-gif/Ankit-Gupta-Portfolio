import { portfolioData } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  const { creditPrefix, creditName, copyrightYear } = portfolioData.footer;

  return (
    <footer className="site-footer-inline">
      <p className="site-footer-inline__credit">
        {creditPrefix} <span className="site-footer-inline__name">{creditName}</span>
      </p>
      <p className="site-footer-inline__copy">© {copyrightYear}</p>
    </footer>
  );
}
