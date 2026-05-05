import { colors } from '@/config/colors';

interface OrionLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizes = {
  sm: 24,
  md: 32,
  lg: 48,
  xl: 64,
};

export const OrionLogo = ({ size = 'md', className = '' }: OrionLogoProps) => {
  const dimension = sizes[size];
  
  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="32" cy="32" r="30" stroke={colors.accent} strokeWidth="2" fill="none" />
      <circle cx="32" cy="32" r="20" stroke={colors.accent} strokeWidth="1.5" fill="none" opacity="0.6" />
      <circle cx="32" cy="32" r="10" fill={colors.accent} opacity="0.8" />
      <path
        d="M32 4 L32 12 M32 52 L32 60 M4 32 L12 32 M52 32 L60 32"
        stroke={colors.accent}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10.86 10.86 L16.49 16.49 M47.51 47.51 L53.14 53.14 M53.14 10.86 L47.51 16.49 M16.49 47.51 L10.86 53.14"
        stroke={colors.accent}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
};