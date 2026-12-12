import type { SpringOptions } from 'framer-motion';

export type SpringPreset = SpringOptions & { type: 'spring' };

/**
 * Shared motion tokens & spring presets aligned with ECC motion-foundations.
 * Only transform and opacity properties should be animated.
 */
export const motionTokens = {
  duration: {
    instant: 0.08,
    fast: 0.18,
    normal: 0.35,
    slow: 0.6,
    crawl: 0.9,
  },
  easing: {
    smooth: [0.22, 1, 0.36, 1] as const,
    sharp: [0.4, 0, 0.2, 1] as const,
    linear: [0, 0, 1, 1] as const,
  },
  distance: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
  },
  scale: {
    subtle: 0.98,
    press: 0.96,
    pop: 1.03,
  },
  stagger: {
    tight: 0.05,
    normal: 0.08,
  },
};

export const springs: Record<'snappy' | 'gentle' | 'cursor' | 'release', SpringPreset> = {
  snappy: { type: 'spring', stiffness: 320, damping: 28 },
  gentle: { type: 'spring', stiffness: 120, damping: 16 },
  cursor: { type: 'spring', stiffness: 260, damping: 24, mass: 0.4 },
  release: { type: 'spring', stiffness: 200, damping: 22 },
};
