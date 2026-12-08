import './PillTag.css';

export function PillTag({ children, variant = 'default', showDot = false, className = '' }) {
  const variantClass = variant === 'accent' ? 'pill-tag--accent' : '';
  return (
    <span className={`pill-tag ${variantClass} ${className}`.trim()}>
      {showDot && <span className="pill-tag__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
