import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { Card } from '@/components/ui/Card/Card';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Testimonials.module.scss';

const testimonials = [
  {
    quote: 'Radar PRO caught a rising infrastructure project three weeks before it hit GitHub Trending. That\'s the difference between being early and being late.',
    author: 'Alex Chen',
    role: 'CTO, ScaleTech',
    avatar: 'AC',
  },
  {
    quote: 'As an open source maintainer, Radar PRO helps me discover complementary projects I should integrate with. It\'s reshaped my ecosystem awareness.',
    author: 'Sarah Williams',
    role: 'OSS Maintainer, WebAuthn',
    avatar: 'SW',
  },
  {
    quote: 'We use Radar PRO to track emerging technologies for our investment thesis. The signal diversity beats any other tool we\'ve tried.',
    author: 'Marcus Johnson',
    role: 'Partner, OSS Capital',
    avatar: 'MJ',
  },
  {
    quote: 'The commit velocity and contributor diversity signals alone are worth it. Finally, intelligence that goes beyond star counts.',
    author: 'Priya Patel',
    role: 'Engineering Lead, DevTools Inc',
    avatar: 'PP',
  },
];

export function Testimonials() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      variant="highlight"
      subtitle="Testimonials"
      title="Trusted by developers, maintainers, and investors"
      description="Early users across the open source ecosystem rely on Radar PRO for intelligence."
    >
      <Container>
        <div ref={ref} className={styles.testimonialsGrid}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Card variant="surface" padding="lg" hover>
                <div className={styles.testimonialQuote}>
                  <Icon icon="ph:quotes" width="20" height="20" />
                </div>
                <p className={styles.testimonialText}>{t.quote}</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className={styles.testimonialName}>{t.author}</div>
                    <div className={styles.testimonialRole}>{t.role}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
