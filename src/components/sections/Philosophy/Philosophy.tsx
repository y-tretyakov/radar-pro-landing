import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Philosophy.module.scss';

const principles = [
  {
    icon: 'ph:lock-key-open',
    title: 'Open Source by Default',
    description: 'The core platform is MIT-licensed. No open-core bait-and-switch. We build in public because open source intelligence should be open.',
  },
  {
    icon: 'ph:hand-heart',
    title: 'Ethical Intelligence',
    description: 'We analyze public data. We never encourage spam, manipulation, or exploitation of open source communities. Good faith only.',
  },
  {
    icon: 'ph:users-four',
    title: 'Community First',
    description: 'Signals, algorithms, and priorities are shaped by the community. We don\'t extract value from open source — we give back.',
  },
  {
    icon: 'ph:chart-line-up',
    title: 'Sustainable Growth',
    description: 'Open core with Cloud hosting. The free tier is genuinely useful. Paid tiers exist for scale, not to punish open source users.',
  },
  {
    icon: 'ph:translate',
    title: 'Global by Design',
    description: 'Open source is global. We design for diverse time zones, languages, and contribution cultures from day one.',
  },
  {
    icon: 'ph:eye',
    title: 'Transparent Algorithms',
    description: 'Every signal, weight, and score is explainable and auditable. No black boxes. No proprietary data moats.',
  },
];

export function Philosophy() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="philosophy"
      variant="alt"
      subtitle="Open Source Philosophy"
      title="Built for the community, by the community"
      description="Radar PRO exists because we believe open source needs better discovery. Not as a business extraction play, but as a community infrastructure."
    >
      <Container>
        <div ref={ref} className={styles.principlesGrid}>
          {principles.map((principle, i) => (
            <motion.div
              key={principle.title}
              className={styles.principleCard}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className={styles.principleIcon}>
                <Icon icon={principle.icon} width="22" height="22" />
              </div>
              <div>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleDescription}>{principle.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
