import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'nav';
  variant?: 'default' | 'narrow' | 'wide';
}

export function Container({
  children,
  className,
  as: Tag = 'div',
  variant = 'default',
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        'container',
        {
          'container--narrow': variant === 'narrow',
          'container--wide': variant === 'wide',
        },
        className
      )}
    >
      {children}
    </Tag>
  );
}
