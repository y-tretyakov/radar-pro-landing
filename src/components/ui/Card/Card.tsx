import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Card.module.scss';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'surface' | 'glass' | 'elevated' | 'bordered';
  padding?: 'sm' | 'md' | 'lg' | 'none';
  hover?: boolean;
  as?: 'div' | 'article' | 'section';
  href?: string;
}

const variantClass: Record<string, string> = {
  surface: 'card--surface',
  glass: 'card--glass',
  elevated: 'card--elevated',
  bordered: 'card--bordered',
};

const paddingClass: Record<string, string> = {
  sm: 'card--padding-sm',
  md: 'card--padding-md',
  lg: 'card--padding-lg',
  none: 'card--padding-none',
};

export function Card({
  children,
  className,
  variant = 'surface',
  padding = 'md',
  hover = false,
  as: Tag = 'div',
  href,
}: CardProps) {
  const Component = href ? 'a' : Tag;
  const hoverClass = hover ? styles['card--hover'] : undefined;

  const classNames = cn(
    styles.card,
    styles[variantClass[variant] || 'card--surface'],
    styles[paddingClass[padding] || 'card--padding-md'],
    hoverClass,
    className
  );

  const linkProps = href
    ? { href, target: '_blank' as const, rel: 'noopener noreferrer' as const }
    : {};

  return (
    <Component className={classNames} {...linkProps}>
      {children}
    </Component>
  );
}
