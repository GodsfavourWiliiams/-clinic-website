import { useEffect, useRef } from 'react';
import type Lenis from 'lenis';
import { useMotionAllowed } from './preferences';

export function usePageMotion() {
  const root = useRef<HTMLDivElement>(null);
  const scroll = useRef<Lenis | null>(null);
  const enabled = useMotionAllowed();

  useEffect(() => {
    if (!enabled) return;
    let disposed = false;
    let teardown: (() => void) | undefined;
    import('./scene-controller').then(({ startScenes }) => {
      if (!root.current || disposed) return;
      const controller = startScenes(root.current);
      scroll.current = controller.lenis;
      teardown = controller.destroy;
    });
    return () => {
      disposed = true;
      scroll.current = null;
      teardown?.();
    };
  }, [enabled]);

  function scrollToBooking() {
    // Measure after closing the menu or dialog and rendering the selected department.
    requestAnimationFrame(() => {
      const target = document.getElementById('contact');
      if (!target) return;
      if (scroll.current) {
        const offset = Math.min(0, (target.offsetHeight - window.innerHeight) / 2);
        scroll.current.scrollTo(target, { offset, duration: 1.15, force: true });
      } else {
        target.scrollIntoView({ behavior: enabled ? 'smooth' : 'instant', block: 'center' });
      }
    });
  }
  return { root, enabled, scrollToBooking };
}
