import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Problem.module.scss';

const problems = [
  {
    icon: 'ph:chart-line-down',
    title: 'Signal saturation',
    description: 'GitHub hosts 200M+ repositories. Finding quality projects requires filtering through overwhelming noise.',
  },
  {
    icon: 'ph:clock-countdown',
    title: 'Latency',
    description: 'By the time a project hits GitHub Trending, the early adopter advantage is already gone.',
  },
  {
    icon: 'ph:star',
    title: 'Superficial metrics',
    description: 'Star counts favor established projects. Real quality signals — code velocity, community health — are invisible.',
  },
  {
    icon: 'ph:funnel-simple',
    title: 'Discovery fragmentation',
    description: 'Developers rely on scattered sources: Twitter, newsletters, Reddit, word of mouth. No unified intelligence layer exists.',
  },
];

export function Problem() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="problem"
      variant="alt"
      subtitle="The Problem"
      title="Open source discovery is broken"
      description="The open source ecosystem has a signal-to-noise problem. Valuable projects are buried under information overload."
    >
      <Container>
        <div ref={ref} className={styles.problemGrid}>
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              className={styles.problemCard}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={styles.problemIcon}>
                <Icon icon={problem.icon} width="24" height="24" />
              </div>
              <h3 className={styles.problemTitle}>{problem.title}</h3>
              <p className={styles.problemDescription}>{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
