import { useEffect, useState } from 'react';
import { colors } from '@/config/colors';
import { Button } from '@/components/ui/Button';
import { AlertTriangle } from 'lucide-react';

interface SessionWarningToastProps {
  isVisible: boolean;
  remainingMs: number;
  onStayLoggedIn: () => void;
  onLogOut: () => void;
}

export const SessionWarningToast = ({ isVisible, remainingMs, onStayLoggedIn, onLogOut }: SessionWarningToastProps) => {
  const minutes = Math.floor(remainingMs / 60000);
  const progress = remainingMs / (5 * 60 * 1000);

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-40 p-4 rounded-xl shadow-lg max-w-sm"
      style={{
        background: `linear-gradient(135deg, ${colors.surface} 0%, ${colors.surfaceHover} 100%)`,
        border: `1px solid ${colors.warning}`,
      }}
    >
      <div className="flex items-start gap-3 mb-3">
        <AlertTriangle size={20} color={colors.warning} />
        <div>
          <p className="font-medium" style={{ color: colors.textPrimary }}>
            Session expiring in {minutes} minutes
          </p>
        </div>
      </div>
      
      <div className="w-full h-1.5 rounded-full mb-3" style={{ background: colors.surfaceHover }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${progress * 100}%`,
            background: colors.warning,
          }}
        />
      </div>

      <div className="flex gap-2">
        <Button variant="secondary" size="sm" onClick={onLogOut}>
          Log Out
        </Button>
        <Button variant="primary" size="sm" onClick={onStayLoggedIn}>
          Stay Logged In
        </Button>
      </div>
    </div>
  );
};