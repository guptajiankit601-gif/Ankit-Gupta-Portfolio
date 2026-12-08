import './HoverRollLink.css';

export function HoverRollLink({
  href,
  label,
  className = '',
  isActive = false,
  onClick,
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={isActive ? 'location' : undefined}
      className={`hover-link ${isActive ? 'hover-link--active' : ''} ${className}`.trim()}
    >
      <span className="hover-in">
        <span>{label}</span>
        <span className="hover-in-clone" aria-hidden="true">
          {label}
        </span>
      </span>
    </a>
  );
}
