import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { cn } from '@/utils/cn';
import styles from './Button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  href?: string;
}

const variantClass: Record<string, string> = {
  primary: 'button--primary',
  secondary: 'button--secondary',
  ghost: 'button--ghost',
  outline: 'button--outline',
  gradient: 'button--gradient',
};

const sizeClass: Record<string, string> = {
  sm: 'button--sm',
  md: 'button--md',
  lg: 'button--lg',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'left',
      loading,
      children,
      disabled,
      href,
      ...props
    },
    ref
  ) => {
    const loadingClass = loading ? styles['button--loading'] : undefined;
    const classNames = cn(
      styles.button,
      styles[variantClass[variant] || 'button--primary'],
      styles[sizeClass[size] || 'button--md'],
      loadingClass,
      className
    );

    if (href) {
      return (
        <a
          href={href}
          className={classNames}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {icon && iconPosition === 'left' && <span className={styles.buttonIcon}>{icon}</span>}
          {children}
          {icon && iconPosition === 'right' && <span className={styles.buttonIcon}>{icon}</span>}
        </a>
      );
    }

    return (
      <button
        ref={ref}
        className={classNames}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <span className={styles.buttonSpinner} aria-hidden />}
        {icon && iconPosition === 'left' && !loading && <span className={styles.buttonIcon}>{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && !loading && <span className={styles.buttonIcon}>{icon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
