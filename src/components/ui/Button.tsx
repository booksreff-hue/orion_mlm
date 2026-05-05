import type { ReactNode } from 'react';
import { colors } from '@/config/colors';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit';
  className?: string;
}

const variantStyles: Record<ButtonVariant, { bg: string; text: string; border: string }> = {
  primary: {
    bg: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.surfaceHover} 100%)`,
    text: colors.textPrimary,
    border: colors.accent,
  },
  secondary: {
    bg: colors.surface,
    text: colors.textPrimary,
    border: colors.border,
  },
  danger: {
    bg: colors.danger,
    text: '#ffffff',
    border: colors.danger,
  },
  ghost: {
    bg: 'transparent',
    text: colors.textMuted,
    border: 'transparent',
  },
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

export const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  type = 'button',
  className = '',
}: ButtonProps) => {
  const style = variantStyles[variant];
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${sizeClasses[size]}
        rounded-xl font-medium
        transition-all duration-150
        hover:brightness-110 hover:-translate-y-0.5
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      style={{
        background: style.bg,
        color: style.text,
        border: `1px solid ${style.border}`,
      }}
    >
      {children}
    </button>
  );
};