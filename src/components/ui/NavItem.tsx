import type { ReactNode } from 'react';
import { colors } from '@/config/colors';

interface NavItemProps {
  icon: ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export const NavItem = ({ icon, label, active = false, onClick, className = '' }: NavItemProps) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl
        transition-all duration-200 cursor-pointer
        ${active ? 'border' : ''}
        ${className}
      `}
      style={{
        background: active ? 'rgba(8,201,239,0.12)' : 'transparent',
        borderColor: active ? 'rgba(8,201,239,0.25)' : 'transparent',
        boxShadow: active ? 'inset 0 0 12px rgba(8,201,239,0.05)' : 'none',
      }}
    >
      <span style={{ color: active ? colors.accent : colors.textMuted }}>
        {icon}
      </span>
      <span
        className="text-sm font-medium"
        style={{ color: active ? colors.textPrimary : colors.textMuted }}
      >
        {label}
      </span>
    </button>
  );
};