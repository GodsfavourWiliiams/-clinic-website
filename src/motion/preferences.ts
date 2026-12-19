import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: no-preference)';

function listen(update: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}

export function useMotionAllowed() {
  return useSyncExternalStore(
    listen,
    () => window.matchMedia(query).matches,
    () => false
  );
}

export const easeOut = [0.16, 1, 0.3, 1] as const;
