import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { Button } from '@/components/ui/Button/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Sponsor.module.scss';

const sponsorTiers = [
  {
    name: 'Bronze',
    amount: '$10',
    benefits: ['Name on README', 'Sponsor badge', 'Community access'],
  },
  {
    name: 'Silver',
    amount: '$50',
    benefits: ['Bronze benefits', 'Priority feature requests', 'Monthly updates call'],
  },
  {
    name: 'Gold',
    amount: '$250',
    benefits: ['Silver benefits', 'Direct maintainer access', 'Roadmap influence', 'Logo on website'],
  },
];

export function Sponsor() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="sponsors"
      subtitle="Sponsorship"
      title="Support open source intelligence"
      description="Your sponsorship directly funds development, infrastructure, and community initiatives. Every contribution matters."
    >
      <Container>
        <div ref={ref} className={styles.sponsorGrid}>
          {sponsorTiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              className={styles.sponsorCard}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={styles.sponsorHeader}>
                <h3 className={styles.sponsorName}>{tier.name}</h3>
                <div className={styles.sponsorAmount}>
                  <span className={styles.sponsorAmountValue}>{tier.amount}</span>
                  <span className={styles.sponsorAmountLabel}>/month</span>
                </div>
              </div>
              <ul className={styles.sponsorBenefits}>
                {tier.benefits.map((b) => (
                  <li key={b} className={styles.sponsorBenefit}>
                    <Icon icon="ph:check-circle" width="16" height="16" />
                    {b}
                  </li>
                ))}
              </ul>
              <Button variant="outline" href="#" className={styles.sponsorButton}>
                <Icon icon="ph:heart" width="16" height="16" />
                Sponsor ${tier.amount}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.sponsorCustom}
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p>
            Interested in corporate sponsorship or custom arrangements?
            <a href="#">Contact us</a>
          </p>
        </motion.div>
      </Container>
    </Section>
  );
}
