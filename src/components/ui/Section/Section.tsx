import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { motion } from 'motion/react';
import styles from './Section.module.scss';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: 'default' | 'alt' | 'highlight';
  spacing?: 'sm' | 'md' | 'lg';
  title?: string;
  subtitle?: string;
  description?: string;
}

export function Section({
  children,
  className,
  id,
  variant = 'default',
  spacing = 'lg',
  title,
  subtitle,
  description,
}: SectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.05 });

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        styles.section,
        styles[`section--${variant}`],
        styles[`section--spacing-${spacing}`],
        className
      )}
    >
      {(title || subtitle || description) && (
        <div className={styles.sectionHeader}>
          {subtitle && (
            <motion.span
              className={styles.sectionSubtitle}
              initial={{ opacity: 0, y: 10 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {subtitle}
            </motion.span>
          )}
          {title && (
            <motion.h2
              className={styles.sectionTitle}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {title}
            </motion.h2>
          )}
          {description && (
            <motion.p
              className={styles.sectionDescription}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {description}
            </motion.p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
