import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Scoring.module.scss';

const stages = [
  {
    title: 'Data Normalization',
    description: 'Raw signals from disparate sources are normalized to a unified scale, accounting for project age, language ecosystem size, and baseline activity.',
    icon: 'ph:arrows-out',
  },
  {
    title: 'Weight Assignment',
    description: 'Each signal receives an adaptive weight based on predictive power. Star velocity and commit consistency carry more weight than raw counts.',
    icon: 'ph:scales',
  },
  {
    title: 'Correlation Engine',
    description: 'Cross-signal correlation detection identifies patterns. A project with high commit velocity AND growing contributor diversity scores higher than either signal alone.',
    icon: 'ph:intersect-three',
  },
  {
    title: 'Growth Potential Score',
    description: 'A unified 0-1000 score combining all signals, calibrated against historical data of projects that achieved breakout success.',
    icon: 'ph:target',
  },
];

export function Scoring() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="scoring"
      subtitle="Scoring Engine"
      title="How we calculate growth potential"
      description="A multi-stage scoring pipeline transforms raw signals into actionable intelligence."
    >
      <Container>
        <div ref={ref} className={styles.scoringGrid}>
          {stages.map((stage, i) => (
            <motion.div
              key={stage.title}
              className={styles.scoringCard}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className={styles.scoringStep}>
                <span className={styles.scoringStepNumber}>0{i + 1}</span>
                <div className={styles.scoringIcon}>
                  <Icon icon={stage.icon} width="24" height="24" />
                </div>
              </div>
              <h3 className={styles.scoringTitle}>{stage.title}</h3>
              <p className={styles.scoringDescription}>{stage.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
