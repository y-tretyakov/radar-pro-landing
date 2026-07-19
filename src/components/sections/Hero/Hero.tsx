import { motion, useScroll, useTransform } from 'motion/react';
import { Icon } from '@iconify/react';
import { useRef } from 'react';
import { Container } from '@/components/ui/Container/Container';
import { Button } from '@/components/ui/Button/Button';
import { Badge } from '@/components/ui/Badge/Badge';
import styles from './Hero.module.scss';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.heroBackground}>
        <div className={styles.gridPattern} />
        <div className={styles.radarGlow} />
        <div className={styles.scanLine} />
      </div>

      <Container>
        <motion.div className={styles.heroContent} style={{ y, opacity }}>
          <motion.div
            className={styles.heroBadge}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Badge variant="primary" size="md">
              <Icon icon="ph:sparkle" width="14" height="14" />
              Open Source Intelligence
            </Badge>
          </motion.div>

          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover the next
            <br />
            <span className="gradient-text">great open source project</span>
            <br />
            before everyone else
          </motion.h1>

          <motion.p
            className={styles.heroDescription}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Radar PRO continuously analyzes millions of repositories across 12+ intelligence signals
            to detect rising open source projects —{' '}
            <strong>weeks before they trend on GitHub</strong>.
          </motion.p>

          <motion.div
            className={styles.heroActions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button variant="gradient" size="lg" href="#waitlist">
              Join the Waitlist
              <Icon icon="ph:arrow-right" width="18" height="18" />
            </Button>
            <Button variant="secondary" size="lg" href="#architecture">
              How it works
              <Icon icon="ph:code" width="18" height="18" />
            </Button>
          </motion.div>

          <motion.div
            className={styles.heroMetrics}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className={styles.heroMetric}>
              <span className={styles.heroMetricValue}>12+</span>
              <span className={styles.heroMetricLabel}>Intelligence Signals</span>
            </div>
            <div className={styles.heroMetricDivider} />
            <div className={styles.heroMetric}>
              <span className={styles.heroMetricValue}>Real-time</span>
              <span className={styles.heroMetricLabel}>Analysis Pipeline</span>
            </div>
            <div className={styles.heroMetricDivider} />
            <div className={styles.heroMetric}>
              <span className={styles.heroMetricValue}>100%</span>
              <span className={styles.heroMetricLabel}>Open Source</span>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      <div className={styles.heroVisual}>
        <motion.div
          className={styles.radarRing}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          {Array.from({ length: 36 }).map((_, i) => (
            <div
              key={i}
              className={styles.radarDot}
              style={{ transform: `rotate(${i * 10}deg) translateY(-120px)` }}
            />
          ))}
        </motion.div>
        <div className={styles.radarPulse} />
        <div className={styles.radarPulse} style={{ animationDelay: '2s' }} />
        <div className={styles.radarPulse} style={{ animationDelay: '4s' }} />
      </div>
    </section>
  );
}
