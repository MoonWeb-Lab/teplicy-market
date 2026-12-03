export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 440,
  damping: 36,
  mass: 0.85,
} as const;

export const SPRING_GENTLE = {
  type: 'tween',
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1],
} as const;

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const STAGGER_ITEM = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING_SNAPPY,
  },
};
