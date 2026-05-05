import type { ReactNode } from 'react';
import { colors } from '@/config/colors';
import { GlassCard } from './GlassCard';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  subtext?: string;
  className?: string;
}

export const StatCard = ({ icon, label, value, subtext, className = '' }: StatCardProps) => {
  return (
    <GlassCard className={`relative overflow-hidden ${className}`}>
      <div className="flex items-start justify-between">
        <div className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
          {label}
        </div>
        <div style={{ color: colors.accent }}>{icon}</div>
      </div>
      <div className="text-2xl font-bold mt-2" style={{ color: colors.textPrimary }}>
        {value}
      </div>
      {subtext && (
        <div className="text-xs mt-1" style={{ color: colors.textMuted }}>
          {subtext}
        </div>
      )}
    </GlassCard>
  );
};