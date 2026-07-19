import { motion } from 'motion/react';
import { useCountUp } from '@/hooks/useCountUp';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './AnimatedMetric.module.scss';

interface AnimatedMetricProps {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export function AnimatedMetric({ value, label, prefix = '', suffix = '', duration = 2000 }: AnimatedMetricProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.5 });
  const display = useCountUp({ end: value, duration, enabled: isVisible, prefix, suffix });

  return (
    <div ref={ref} className={styles.metric}>
      <motion.span
        className={styles.metricValue}
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {display}
      </motion.span>
      <span className={styles.metricLabel}>{label}</span>
    </div>
  );
}
