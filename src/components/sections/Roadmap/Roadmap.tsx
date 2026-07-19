import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { Badge } from '@/components/ui/Badge/Badge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { roadmap } from '@/content/roadmap';
import styles from './Roadmap.module.scss';

const statusConfig = {
  completed: { label: 'Completed', variant: 'success' as const, icon: 'ph:check-circle' },
  'in-progress': { label: 'In Progress', variant: 'primary' as const, icon: 'ph:spinner' },
  planned: { label: 'Planned', variant: 'default' as const, icon: 'ph:clock' },
};

export function RoadmapSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="roadmap"
      subtitle="Roadmap"
      title="What's coming next"
      description="Radar PRO is evolving rapidly. Here's what we're building."
    >
      <Container variant="narrow">
        <div ref={ref} className={styles.roadmap}>
          {roadmap.map((phase, i) => {
            const config = statusConfig[phase.status];
            return (
              <motion.div
                key={phase.phase}
                className={styles.phaseCard}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className={styles.phaseHeader}>
                  <div>
                    <span className={styles.phaseLabel}>{phase.phase}</span>
                    <h3 className={styles.phaseTitle}>{phase.title}</h3>
                  </div>
                  <Badge variant={config.variant} size="md">
                    <Icon icon={config.icon} width="12" height="12" />
                    {config.label}
                  </Badge>
                </div>
                <p className={styles.phaseDescription}>{phase.description}</p>
                <ul className={styles.phaseItems}>
                  {phase.items.map((item) => (
                    <li key={item} className={styles.phaseItem}>
                      <Icon icon="ph:check" width="16" height="16" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className={styles.phaseQuarter}>
                  <Icon icon="ph:calendar" width="14" height="14" />
                  {phase.quarter}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
