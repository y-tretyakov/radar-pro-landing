import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Container } from '@/components/ui/Container/Container';
import { Button } from '@/components/ui/Button/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './CTA.module.scss';

export function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section id="waitlist" className={styles.cta}>
      <div className={styles.ctaBackground}>
        <div className={styles.ctaGlow} />
      </div>

      <Container variant="narrow">
        <motion.div
          ref={ref}
          className={styles.ctaContent}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.ctaSubtitle}>Get Early Access</span>
          <h2 className={styles.ctaTitle}>
            Join the waitlist
          </h2>
          <p className={styles.ctaDescription}>
            Be among the first to experience Radar PRO. Early adopters get lifetime access to our premium tier.
          </p>

          {submitted ? (
            <motion.div
              className={styles.ctaSuccess}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Icon icon="ph:check-circle" width="48" height="48" />
              <h3>You're on the list!</h3>
              <p>We'll notify you when Radar PRO is ready. Early access batches start soon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.ctaForm}>
              <div className={styles.ctaInputGroup}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={styles.ctaInput}
                  required
                  aria-label="Email address"
                />
                <Button type="submit" variant="gradient" size="lg">
                  Get Early Access
                </Button>
              </div>
              <p className={styles.ctaDisclaimer}>
                No spam. Unsubscribe anytime. Your data is never shared.
              </p>
            </form>
          )}

          <div className={styles.ctaBenefits}>
            <div className={styles.ctaBenefit}>
              <Icon icon="ph:lightning" width="16" height="16" />
              <span>Early adopter pricing</span>
            </div>
            <div className={styles.ctaBenefit}>
              <Icon icon="ph:heart" width="16" height="16" />
              <span>Shape the product</span>
            </div>
            <div className={styles.ctaBenefit}>
              <Icon icon="ph:users" width="16" height="16" />
              <span>Community access</span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
