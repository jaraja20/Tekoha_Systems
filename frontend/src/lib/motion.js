// Shared framer-motion variants used across sections.
// Keep durations/easing consistent with the rest of the site's editorial feel.

export const EASE = [0.16, 1, 0.3, 1]; // matches the CSS cubic-bezier already used in index.css

export const viewportOnce = { once: true, margin: "-80px" };

export function fadeUp(delay = 0) {
  return {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: EASE, delay },
    },
  };
}

export const staggerContainer = (stagger = 0.09, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE },
  },
};

// Duration/offset multiplier to pass into transitions when the user prefers
// reduced motion — collapses movement to near-instant without breaking layout.
export function reducedMotionScale(prefersReduced) {
  return prefersReduced ? 0.01 : 1;
}
