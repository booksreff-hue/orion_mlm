import { useMemo, memo } from 'react';
import { colors } from '@/config/colors';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  delay: number;
  isCyan: boolean;
}

const generateStars = (count: number): Star[] => {
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2,
      delay: Math.random() * 3,
      isCyan: Math.random() > 0.7,
    });
  }
  return stars;
};

interface StarFieldProps {
  starCount?: number;
  className?: string;
}

const StarFieldComponent = ({ starCount = 80, className = '' }: StarFieldProps) => {
  const stars = useMemo(() => generateStars(starCount), [starCount]);

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {stars.map((star, index) => (
          <circle
            key={index}
            cx={`${star.x}%`}
            cy={`${star.y}%`}
            r={star.size}
            fill={star.isCyan ? colors.accent : '#ffffff'}
            style={{
              opacity: star.opacity,
              animation: `twinkle ${3 + star.delay}s ease-in-out infinite`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </svg>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.3); }
        }
      `}</style>
    </div>
  );
};

export const StarField = memo(StarFieldComponent);

StarField.displayName = 'StarField';