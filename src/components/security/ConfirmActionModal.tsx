import { useState } from 'react';
import { colors } from '@/config/colors';
import { Button } from '@/components/ui/Button';

interface ConfirmActionModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmActionModal = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  onConfirm,
  onCancel,
}: ConfirmActionModalProps) => {
  const [confirmation, setConfirmation] = useState('');

  if (!isOpen) return null;

  const isConfirmed = confirmation.toUpperCase() === 'CONFIRM';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(8, 14, 42, 0.9)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="max-w-md mx-4 p-6 rounded-2xl"
        style={{
          background: `linear-gradient(135deg, ${colors.surface} 0%, ${colors.surfaceHover} 100%)`,
          border: `1px solid ${colors.danger}`,
        }}
      >
        <h3 className="text-lg font-bold mb-2" style={{ color: colors.danger }}>
          {title}
        </h3>
        <p className="mb-4" style={{ color: colors.textMuted }}>
          {message}
        </p>
        
        <div className="mb-4">
          <label className="block text-sm mb-2" style={{ color: colors.textMuted }}>
            Type "CONFIRM" to proceed:
          </label>
          <input
            type="text"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border"
            style={{
              background: colors.surface,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
            placeholder="CONFIRM"
          />
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={onCancel} fullWidth>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={onConfirm}
            disabled={!isConfirmed}
            fullWidth
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};