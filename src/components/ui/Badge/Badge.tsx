import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Badge.module.scss';

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
}

export function Badge({ children, className, variant = 'default', size = 'sm' }: BadgeProps) {
  return (
    <span className={cn(styles.badge, styles[`badge--${variant}`], styles[`badge--${size}`], className)}>
      {children}
    </span>
  );
}
