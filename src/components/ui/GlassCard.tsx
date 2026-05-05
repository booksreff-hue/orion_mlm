import type { ReactNode } from 'react';
import { colors } from '@/config/colors';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

export const GlassCard = ({ children, className = '', glow = false }: GlassCardProps) => {
  return (
    <div
      className={`relative rounded-2xl p-5 ${glow ? 'shadow-lg' : ''} ${className}`}
      style={{
        background: `linear-gradient(135deg, ${colors.surface} 0%, ${colors.surfaceHover} 100%)`,
        border: `1px solid ${colors.border}`,
        boxShadow: glow ? `0 0 20px rgba(8,201,239,0.15)` : undefined,
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
        style={{
          background: `linear-gradient(90deg, transparent, ${colors.accent}, transparent)`,
        }}
      />
      {children}
    </div>
  );
};