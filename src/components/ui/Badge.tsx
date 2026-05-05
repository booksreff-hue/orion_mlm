import type { ReactNode } from 'react';
import { colors } from '@/config/colors';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'default';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, { bg: string; text: string; border: string }> = {
  success: {
    bg: 'rgba(34, 214, 123, 0.15)',
    text: colors.success,
    border: 'rgba(34, 214, 123, 0.3)',
  },
  warning: {
    bg: 'rgba(245, 166, 35, 0.15)',
    text: colors.warning,
    border: 'rgba(245, 166, 35, 0.3)',
  },
  danger: {
    bg: 'rgba(239, 68, 68, 0.15)',
    text: colors.danger,
    border: 'rgba(239, 68, 68, 0.3)',
  },
  info: {
    bg: 'rgba(8, 201, 239, 0.15)',
    text: colors.accent,
    border: 'rgba(8, 201, 239, 0.3)',
  },
  default: {
    bg: 'rgba(123, 146, 204, 0.15)',
    text: colors.textMuted,
    border: 'rgba(123, 146, 204, 0.3)',
  },
};

export const Badge = ({ children, variant = 'default', className = '' }: BadgeProps) => {
  const style = variantStyles[variant];
  
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}
      style={{
        backgroundColor: style.bg,
        color: style.text,
        border: `1px solid ${style.border}`,
      }}
    >
      {children}
    </span>
  );
};