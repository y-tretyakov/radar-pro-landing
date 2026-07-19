import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { Badge } from '@/components/ui/Badge/Badge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Investor.module.scss';

const highlights = [
  {
    icon: 'ph:users-three',
    title: 'Massive TAM',
    description: '100M+ developers, 200M+ repositories, and growing 30% YoY. Open source is the new infrastructure.',
  },
  {
    icon: 'ph:trend-up',
    title: 'Proven Model',
    description: 'Open-core with Cloud hosting. Enterprise SaaS for organizations. API platform for ecosystem play.',
  },
  {
    icon: 'ph:handshake',
    title: 'Community Moat',
    description: 'OSS projects contribute signals. The more users, the better the intelligence. Network effects compound.',
  },
  {
    icon: 'ph:lock-simple',
    title: 'Defensible IP',
    description: 'Proprietary scoring algorithms, ML models trained on historical data, and accumulated signal history.',
  },
];

const tiers = [
  {
    name: 'Open Source',
    price: 'Free',
    description: 'For individual developers and small teams',
    features: ['Personal dashboard', '50 tracked projects', 'Weekly digests', 'Community support'],
    badge: 'Current',
  },
  {
    name: 'Cloud Pro',
    price: '$12',
    period: '/month',
    description: 'For professionals and serious researchers',
    features: ['Unlimited projects', 'Real-time alerts', 'Historical trends', 'API access (1000 req/day)', 'Priority support'],
    badge: 'Coming Soon',
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'For organizations and investors',
    features: ['Everything in Pro', 'Unlimited API', 'Custom signals', 'Team collaboration', 'SSO & RBAC', 'SLA support'],
    badge: 'Coming Soon',
  },
];

export function Investor() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="investor"
      variant="alt"
      subtitle="Business Model"
      title="Sustainable open source, premium intelligence"
      description="Open-core model that keeps the platform free for the community while providing advanced capabilities for professionals."
    >
      <Container>
        <div ref={ref} className={styles.investorGrid}>
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              className={styles.highlightCard}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className={styles.highlightIcon}>
                <Icon icon={h.icon} width="22" height="22" />
              </div>
              <h3 className={styles.highlightTitle}>{h.title}</h3>
              <p className={styles.highlightDescription}>{h.description}</p>
            </motion.div>
          ))}
        </div>

        <div className={styles.pricingGrid}>
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              className={styles.pricingCard}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <div className={styles.pricingHeader}>
                <div className={styles.pricingNameRow}>
                  <h3 className={styles.pricingName}>{tier.name}</h3>
                  <Badge variant={i === 0 ? 'success' : 'default'} size="sm">{tier.badge}</Badge>
                </div>
                <div className={styles.pricingPrice}>
                  <span className={styles.pricingAmount}>{tier.price}</span>
                  {tier.period && <span className={styles.pricingPeriod}>{tier.period}</span>}
                </div>
                <p className={styles.pricingDescription}>{tier.description}</p>
              </div>
              <ul className={styles.pricingFeatures}>
                {tier.features.map((f) => (
                  <li key={f} className={styles.pricingFeature}>
                    <Icon icon="ph:check-circle" width="16" height="16" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
