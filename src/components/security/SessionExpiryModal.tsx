import { useEffect } from 'react';
import { colors } from '@/config/colors';
import { Button } from '@/components/ui/Button';
import { Lock } from 'lucide-react';

interface SessionExpiryModalProps {
  isOpen: boolean;
  onRelogin: () => void;
}

export const SessionExpiryModal = ({ isOpen, onRelogin }: SessionExpiryModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(8, 14, 42, 0.95)', backdropFilter: 'blur(10px)' }}
    >
      <div
        className="max-w-sm mx-4 p-8 rounded-2xl text-center"
        style={{
          background: `linear-gradient(135deg, ${colors.surface} 0%, ${colors.surfaceHover} 100%)`,
          border: `1px solid ${colors.border}`,
        }}
      >
        <div className="flex justify-center mb-6">
          <div
            className="p-4 rounded-full"
            style={{ background: 'rgba(239, 68, 68, 0.15)' }}
          >
            <Lock size={48} color={colors.danger} />
          </div>
        </div>
        <h2 className="text-xl font-bold mb-3" style={{ color: colors.textPrimary }}>
          Session Expired
        </h2>
        <p className="mb-6" style={{ color: colors.textMuted }}>
          For your security, you've been logged out after 30 minutes of inactivity.
        </p>
        <Button onClick={onRelogin} fullWidth>
          Log In Again
        </Button>
      </div>
    </div>
  );
};