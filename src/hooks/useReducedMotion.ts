import { useReducedMotion as useMotionReduced } from 'motion/react';

export function useReducedMotion() {
  try {
    return useMotionReduced();
  } catch {
    return false;
  }
}
