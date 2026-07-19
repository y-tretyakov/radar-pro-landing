import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Solution.module.scss';

const features = [
  {
    icon: 'ph:radar',
    title: 'Multi-signal analysis',
    description: '12+ signals across code, community, growth, technology, and market dimensions — not just stars.',
  },
  {
    icon: 'ph:bell-ringing',
    title: 'Early detection alerts',
    description: 'Get notified when a project shows leading indicators of explosive growth. Be first, not late.',
  },
  {
    icon: 'ph:chart-bar',
    title: 'Trend visualization',
    description: 'Interactive dashboards showing growth trajectories, community health, and technology adoption curves.',
  },
  {
    icon: 'ph:git-fork',
    title: 'Ecosystem mapping',
    description: 'Understand how projects relate through dependencies, contributors, and technology adjacency.',
  },
  {
    icon: 'ph:brain',
    title: 'Prediction engine',
    description: 'Machine learning models that identify projects with high growth probability based on historical patterns.',
  },
  {
    icon: 'ph:code-block',
    title: 'Open source引擎',
    description: 'Fully open source under MIT. Deploy your own instance, contribute signals, extend the platform.',
  },
];

export function Solution() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="solution"
      subtitle="The Solution"
      title="Radar PRO is the intelligence layer for open source"
      description="We process terabytes of public data to surface projects that matter — before they trend."
    >
      <Container>
        <div ref={ref} className={styles.solutionGrid}>
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className={styles.featureCard}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className={styles.featureIcon}>
                <Icon icon={feature.icon} width="24" height="24" />
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
