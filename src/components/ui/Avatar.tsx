import { colors } from '@/config/colors';
import { getInitials } from '@/utils/format';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
};

export const Avatar = ({ name, size = 'md', className = '' }: AvatarProps) => {
  const initials = getInitials(name);
  
  return (
    <div
      className={`rounded-full flex items-center justify-center font-semibold ${sizeClasses[size]} ${className}`}
      style={{
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.surfaceHover} 100%)`,
        color: colors.textPrimary,
        border: `1px solid ${colors.border}`,
      }}
    >
      {initials}
    </div>
  );
};