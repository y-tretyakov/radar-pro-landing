import { motion, useScroll, useSpring } from 'motion/react';
import styles from './ScrollProgress.module.scss';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={styles.progress}
      style={{ scaleY }}
      role="progressbar"
      aria-label="Scroll progress"
    />
  );
}
