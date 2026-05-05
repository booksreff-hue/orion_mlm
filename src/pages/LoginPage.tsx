import { useState, useEffect, useCallback } from 'react';
import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { OrionLogo } from '@/components/ui/OrionLogo';
import { Button } from '@/components/ui/Button';
import { OTPInput } from '@/components/ui/OTPInput';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAuthStore } from '@/store/authStore';
import { mockMembers } from '@/data/mockMembers';
import { Lock, Eye, EyeOff } from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: 'admin' | 'member') => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [memberId, setMemberId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockoutEnd, setLockoutEnd] = useState(0);
  const { login } = useAuthStore();

  const isLocked = lockoutEnd > Date.now();

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleCredentialsSubmit = () => {
    if (isLocked) return;

    setError('');

    if (memberId === 'OM0000001' && password === 'admin123') {
      const admin = mockMembers.find((m) => m.role === 'admin');
      if (admin) {
        login(admin, 'mock-token', 'session-1');
        setStep('otp');
        setCountdown(60);
      }
      return;
    }

    const member = mockMembers.find((m) => m.id === memberId && m.status !== 'frozen');
    if (member && password === 'member123') {
      login(member, 'mock-token', 'session-1');
      setStep('otp');
      setCountdown(60);
      return;
    }

    setAttempts(attempts + 1);
    if (attempts >= 4) {
      setLockoutEnd(Date.now() + 15 * 60 * 1000);
      setError('Too many failed attempts. Please wait 15 minutes.');
    } else {
      setError('Invalid Distributor ID or Password');
    }
  };

  const handleOTPComplete = (otp: string) => {
    if (otp === '123456') {
      const { user } = useAuthStore.getState();
      if (user?.role === 'admin') {
        onLogin('admin');
      } else {
        onLogin('member');
      }
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  const formatLockout = () => {
    const remaining = Math.ceil((lockoutEnd - Date.now()) / 1000);
    const mins = Math.floor(remaining / 60);
    const secs = remaining % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <StarField starCount={80} />
      
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <OrionLogo size="xl" />
          </div>
          <h1 className="text-2xl font-bold tracking-wide" style={{ color: colors.textPrimary }}>
            ORION MARKETING
          </h1>
          <p className="text-sm mt-1 tracking-widest" style={{ color: colors.textMuted }}>
            NETWORK MARKETING PLATFORM
          </p>
        </div>

        <GlassCard glow>
          {step === 'credentials' ? (
            <div className="space-y-5">
              <div>
                <label
                  className="block text-xs uppercase tracking-wider mb-2"
                  style={{ color: colors.textMuted }}
                >
                  Distributor ID
                </label>
                <input
                  type="text"
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value.toUpperCase())}
                  placeholder="e.g. OM5285799"
                  disabled={isLocked}
                  className="w-full px-4 py-3 rounded-xl border text-sm"
                  style={{
                    background: colors.surface,
                    borderColor: colors.border,
                    color: colors.textPrimary,
                  }}
                />
              </div>

              <div>
                <label
                  className="block text-xs uppercase tracking-wider mb-2"
                  style={{ color: colors.textMuted }}
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    disabled={isLocked}
                    className="w-full px-4 py-3 pr-12 rounded-xl border text-sm"
                    style={{
                      background: colors.surface,
                      borderColor: colors.border,
                      color: colors.textPrimary,
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    style={{ color: colors.textMuted }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  className="p-3 rounded-lg text-sm"
                  style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    color: colors.danger,
                    border: `1px solid rgba(239, 68, 68, 0.3)`,
                  }}
                >
                  {isLocked ? (
                    <div className="flex items-center gap-2">
                      <Lock size={16} />
                      <span>Locked. Try again in {formatLockout()}</span>
                    </div>
                  ) : (
                    error
                  )}
                </div>
              )}

              <Button
                onClick={handleCredentialsSubmit}
                fullWidth
                disabled={isLocked || !memberId || !password}
              >
                Continue →
              </Button>

              <p className="text-center text-xs" style={{ color: colors.textMuted }}>
                For demo: admin = OM0000001 / admin123, member = OM5285799 / member123
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-center mb-4">
                <p className="text-sm" style={{ color: colors.textMuted }}>
                  OTP sent to your registered mobile
                </p>
                <p className="text-xs mt-1" style={{ color: colors.textMuted }}>
                  Valid for 10 minutes
                </p>
              </div>

              <OTPInput onComplete={handleOTPComplete} />

              {countdown > 0 && (
                <p className="text-center text-sm" style={{ color: colors.textMuted }}>
                  Resend in {countdown}s
                </p>
              )}

              {countdown === 0 && (
                <button
                  onClick={() => setCountdown(60)}
                  className="block w-full text-center text-sm"
                  style={{ color: colors.accent }}
                >
                  Resend OTP
                </button>
              )}

              <button
                onClick={() => {
                  setStep('credentials');
                  setCountdown(0);
                  useAuthStore.getState().logout();
                }}
                className="block w-full text-center text-sm"
                style={{ color: colors.textMuted }}
              >
                ← Back
              </button>
            </div>
          )}
        </GlassCard>

        <p className="text-center text-xs mt-6" style={{ color: colors.textMuted }}>
          Forgot password? Contact your upline admin.
        </p>
      </div>
    </div>
  );
};