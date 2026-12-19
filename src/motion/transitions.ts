import type { MotionProps } from 'framer-motion';
import { easeOut } from './preferences';

export function collectionMotion(enabled: boolean, index: number, direction = 0): MotionProps {
  if (!enabled)
    return {
      initial: false,
      animate: 'visible',
      variants: { visible: { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 } },
      transition: { duration: 0 },
    };
  return {
    layout: true,
    initial: 'waiting',
    animate: 'waiting',
    whileInView: 'visible',
    viewport: { once: true, margin: '0px 0px -4% 0px' },
    variants: {
      waiting: { opacity: 0, scale: 0.93, y: 44, rotate: direction * 1.4, x: direction * 22 },
      visible: { opacity: 1, scale: 1, y: 0, rotate: 0, x: 0 },
    },
    exit: { scale: 0.94, opacity: 0, transition: { duration: 0.18 } },
    transition: {
      duration: 0.78,
      ease: easeOut,
      delay: (index % 3) * 0.065,
      layout: { type: 'spring', stiffness: 240, damping: 29 },
    },
  };
}

export function dialogMotion(enabled: boolean): MotionProps {
  if (!enabled) return { initial: false };
  return {
    initial: { opacity: 0, y: 34, scale: 0.91, rotateX: 7, transformPerspective: 900 },
    animate: { opacity: 1, y: 0, scale: 1, rotateX: 0 },
    exit: { opacity: 0, y: 15, scale: 0.97, transition: { duration: 0.18 } },
    transition: { duration: 0.52, ease: easeOut },
  };
}

export function overlayMotion(enabled: boolean): MotionProps {
  return enabled
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.22 },
      }
    : { initial: false };
}
