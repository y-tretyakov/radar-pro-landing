import { Container } from '@/components/ui/Container/Container';
import { AnimatedMetric } from '@/components/ui/AnimatedMetric/AnimatedMetric';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Metrics.module.scss';

const metrics = [
  { value: 200, suffix: 'M+', label: 'Repositories Analyzed' },
  { value: 12, label: 'Intelligence Signals' },
  { value: 48, suffix: 'h', label: 'Detection Lead Time' },
  { value: 100, suffix: '%', label: 'Open Source' },
];

export function Metrics() {
  useScrollReveal({ threshold: 0.3 });

  return (
    <section className={styles.metrics}>
      <Container>
        <div className={styles.metricsGrid}>
          {metrics.map((metric) => (
            <AnimatedMetric
              key={metric.label}
              value={metric.value}
              label={metric.label}
              suffix={metric.suffix || ''}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
