import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './HowItWorks.module.scss';

const steps = [
  {
    step: '01',
    title: 'Collect',
    description: 'Multi-source data ingestion from GitHub API, package registries, social platforms, and developer communities.',
    icon: 'ph:database',
  },
  {
    step: '02',
    title: 'Analyze',
    description: 'Proprietary signal processing pipeline extracts 12+ intelligence dimensions from raw repository data.',
    icon: 'ph:graph',
  },
  {
    step: '03',
    title: 'Score',
    description: 'Weighted scoring engine combines signals into a unified Growth Potential Score with explainable factors.',
    icon: 'ph:calculator',
  },
  {
    step: '04',
    title: 'Predict',
    description: 'ML models analyze historical patterns to forecast adoption trajectories and identify breakout candidates.',
    icon: 'ph:trend-up',
  },
  {
    step: '05',
    title: 'Alert',
    description: 'Real-time notifications when projects cross intelligence thresholds. Never miss a rising star again.',
    icon: 'ph:bell-ringing',
  },
];

export function HowItWorks() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="how-it-works"
      variant="highlight"
      subtitle="Pipeline"
      title="From raw data to actionable intelligence"
      description="A five-stage pipeline transforms public data into predictive insights."
    >
      <Container variant="narrow">
        <div ref={ref} className={styles.pipeline}>
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              className={styles.pipelineStep}
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className={styles.stepNumber}>{step.step}</div>
              <div className={styles.stepConnector} aria-hidden />
              <div className={styles.stepContent}>
                <div className={styles.stepIcon}>
                  <Icon icon={step.icon} width="20" height="20" />
                </div>
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
