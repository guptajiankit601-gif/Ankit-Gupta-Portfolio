import './HudFrame.css';

export function HudFrame({ children, className = '', variant = 'accent', ...rest }) {
  const variantClass = variant === 'white' ? 'hud-frame--white' : '';
  return (
    <div className={`hud-frame ${variantClass} ${className}`.trim()} {...rest}>
      <span className="hud-corner hud-corner-tl" aria-hidden="true" />
      <span className="hud-corner hud-corner-tr" aria-hidden="true" />
      <span className="hud-corner hud-corner-bl" aria-hidden="true" />
      <span className="hud-corner hud-corner-br" aria-hidden="true" />
      {children}
    </div>
  );
}
