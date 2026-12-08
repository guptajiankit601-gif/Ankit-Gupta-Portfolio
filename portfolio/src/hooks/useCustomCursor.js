import { useEffect, useRef } from 'react';

/**
 * Tracks pointer movement on fine-pointer devices for the custom difference-blend cursor orb.
 * Automatically disables on coarse pointers or when the user prefers reduced motion.
 */
export function useCustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    let rafId = null;
    let nextX = -100;
    let nextY = -100;

    const handlePointerMove = (event) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          cursorEl.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
          rafId = null;
        });
      }
    };

    const handlePointerLeave = () => {
      cursorEl.style.opacity = '0';
    };

    const handlePointerEnter = () => {
      cursorEl.style.opacity = '1';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('mouseenter', handlePointerEnter);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('mouseenter', handlePointerEnter);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return cursorRef;
}
