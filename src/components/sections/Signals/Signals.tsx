import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { Badge } from '@/components/ui/Badge/Badge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { signals } from '@/content/signals';
import styles from './Signals.module.scss';

const categoryColors: Record<string, 'primary' | 'accent' | 'success' | 'warning'> = {
  code: 'primary',
  community: 'accent',
  growth: 'success',
  technology: 'warning',
};

export function Signals() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="signals"
      variant="alt"
      subtitle="Intelligence Signals"
      title="12 dimensions of open source intelligence"
      description="We don't just count stars. Our engine analyzes multiple signal categories to build a complete picture of project health and trajectory."
    >
      <Container>
        <div ref={ref} className={styles.signalsGrid}>
          {signals.map((signal, i) => (
            <motion.div
              key={signal.id}
              className={styles.signalCard}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <div className={styles.signalHeader}>
                <div className={styles.signalIcon}>
                  <Icon icon={signal.icon} width="20" height="20" />
                </div>
                <Badge variant={categoryColors[signal.category] || 'default'} size="sm">
                  {signal.category}
                </Badge>
              </div>
              <h3 className={styles.signalName}>{signal.name}</h3>
              <p className={styles.signalDescription}>{signal.description}</p>
              <div className={styles.signalWeight}>
                <div className={styles.signalWeightBar}>
                  <div
                    className={styles.signalWeightFill}
                    style={{ width: `${signal.weight}%` }}
                  />
                </div>
                <span className={styles.signalWeightLabel}>Impact: {signal.weight}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
