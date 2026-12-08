import { useCustomCursor } from '../hooks/useCustomCursor';

export function CustomCursor() {
  const cursorRef = useCustomCursor();
  return <div ref={cursorRef} className="cursor-main" aria-hidden="true" />;
}
