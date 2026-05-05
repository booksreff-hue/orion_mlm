import { useState } from 'react';
import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { OTPInput } from '@/components/ui/OTPInput';
import { mockMembers, getMemberById, isSlotAvailable } from '@/data/mockMembers';
import { generateMemberId, generateTempPassword, formatAadhaarInput, formatMobileInput, maskAadhaar } from '@/utils/security';
import { ChevronLeft, ChevronRight, Check, Upload, Camera, RefreshCw } from 'lucide-react';

interface RegisterMemberPageProps {
  onBack?: () => void;
  onComplete?: () => void;
}

type Step = 1 | 2 | 3 | 4 | 5;

export const RegisterMemberPage = ({ onBack, onComplete }: RegisterMemberPageProps) => {
  const [step, setStep] = useState<Step>(1);
  const [parentId, setParentId] = useState('');
  const [position, setPosition] = useState<'left' | 'right'>('left');
  const [formData, setFormData] = useState({
    name: '',
    aadhaar: '',
    dob: '',
    mobile: '',
  });
  const [otpVerified, setOtpVerified] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<'starter' | 'growth' | 'premium'>('growth');
  const [tempPassword, setTempPassword] = useState(() => generateTempPassword());
  const [showConfirmation, setShowConfirmation] = useState(false);

  const packages = [
    { id: 'starter', name: 'Starter', amount: 5000, sp: 30 },
    { id: 'growth', name: 'Growth', amount: 10000, sp: 60 },
    { id: 'premium', name: 'Premium', amount: 25000, sp: 120 },
  ];

  const parent = parentId ? getMemberById(parentId) : null;
  const canSelectLeft = parent ? isSlotAvailable(parent.id, 'left') : true;
  const canSelectRight = parent ? isSlotAvailable(parent.id, 'right') : true;

  const newMemberId = generateMemberId();

  const handleNext = () => {
    if (step < 5) setStep((step + 1) as Step);
  };

  const handleBack = () => {
    if (step > 1) setStep((step - 1) as Step);
  };

  const handleOTPComplete = (otp: string) => {
    if (otp === '123456') {
      setOtpVerified(true);
    }
  };

  const handleComplete = () => {
    setShowConfirmation(true);
  };

  const steps = [
    { num: 1, label: 'Placement' },
    { num: 2, label: 'Identity' },
    { num: 3, label: 'OTP' },
    { num: 4, label: 'Package' },
    { num: 5, label: 'Confirm' },
  ];

  return (
    <div className="min-h-screen relative">
      <StarField starCount={15} className="pointer-events-none" />
      
      <div className="p-6 max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={onBack} style={{ color: colors.textMuted }}>
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold" style={{ color: colors.textPrimary }}>
            Register New Member
          </h1>
        </div>

        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium"
                style={{
                  background: step >= s.num ? colors.accent : colors.surface,
                  color: step >= s.num ? colors.background : colors.textMuted,
                  border: `1px solid ${step >= s.num ? colors.accent : colors.border}`,
                }}
              >
                {step > s.num ? <Check size={16} /> : s.num}
              </div>
              {i < steps.length - 1 && (
                <div
                  className="w-12 h-0.5 mx-1"
                  style={{ background: step > s.num ? colors.accent : colors.border }}
                />
              )}
            </div>
          ))}
        </div>

        <GlassCard glow={step === 1}>
          <h2 className="text-lg font-medium mb-4" style={{ color: colors.textPrimary }}>
            Step 1: Placement
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                Search by Name or OM ID
              </label>
              <input
                type="text"
                value={parentId}
                onChange={(e) => setParentId(e.target.value.toUpperCase())}
                placeholder="e.g. OM5285799"
                className="w-full px-4 py-3 rounded-xl"
                style={{
                  background: colors.surfaceHover,
                  border: `1px solid ${colors.border}`,
                  color: colors.textPrimary,
                }}
              />
            </div>

            {parent && (
              <div className="p-3 rounded-xl" style={{ background: colors.surfaceHover }}>
                <p className="text-sm" style={{ color: colors.textPrimary }}>
                  Placing under: {parent.name} ({parent.id})
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => setPosition('left')}
                disabled={!canSelectLeft}
                className="flex-1 p-4 rounded-xl border-2 transition-all"
                style={{
                  background: position === 'left' ? 'rgba(8, 201, 239, 0.15)' : colors.surface,
                  borderColor: position === 'left' ? colors.accent : colors.border,
                  opacity: !canSelectLeft ? 0.5 : 1,
                }}
              >
                <p className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                  LEFT LEG
                </p>
                <p className="text-xs" style={{ color: colors.textMuted }}>
                  {canSelectLeft ? 'Available' : 'Occupied'}
                </p>
              </button>

              <button
                onClick={() => setPosition('right')}
                disabled={!canSelectRight}
                className="flex-1 p-4 rounded-xl border-2 transition-all"
                style={{
                  background: position === 'right' ? 'rgba(168, 85, 247, 0.15)' : colors.surface,
                  borderColor: position === 'right' ? colors.purpleAccent : colors.border,
                  opacity: !canSelectRight ? 0.5 : 1,
                }}
              >
                <p className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                  RIGHT LEG
                </p>
                <p className="text-xs" style={{ color: colors.textMuted }}>
                  {canSelectRight ? 'Available' : 'Occupied'}
                </p>
              </button>
            </div>
          </div>
        </GlassCard>

        <GlassCard glow={step === 2}>
          <h2 className="text-lg font-medium mb-4" style={{ color: colors.textPrimary }}>
            Step 2: Identity Collection
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                Full Legal Name (as per Aadhaar)
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                disabled={otpVerified}
                placeholder="Enter full name"
                className="w-full px-4 py-3 rounded-xl"
                style={{
                  background: colors.surfaceHover,
                  border: `1px solid ${colors.border}`,
                  color: colors.textPrimary,
                }}
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                Aadhaar Number
              </label>
              <input
                type="tel"
                value={formData.aadhaar}
                onChange={(e) => setFormData({ ...formData, aadhaar: formatAadhaarInput(e.target.value) })}
                placeholder="XXXX-XXXX-XXXX"
                maxLength={14}
                className="w-full px-4 py-3 rounded-xl font-mono"
                style={{
                  background: colors.surfaceHover,
                  border: `1px solid ${colors.border}`,
                  color: colors.textPrimary,
                }}
                autoComplete="off"
                data-lpignore="true"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl"
                  style={{
                    background: colors.surfaceHover,
                    border: `1px solid ${colors.border}`,
                    color: colors.textPrimary,
                  }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: formatMobileInput(e.target.value) })}
                  placeholder="XXXXX XXXXX"
                  maxLength={11}
                  className="w-full px-4 py-3 rounded-xl font-mono"
                  style={{
                    background: colors.surfaceHover,
                    border: `1px solid ${colors.border}`,
                    color: colors.textPrimary,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                  Aadhaar Front
                </label>
                <div
                  className="h-32 rounded-xl flex flex-col items-center justify-center cursor-pointer"
                  style={{ background: colors.surfaceHover, border: `1px dashed ${colors.border}` }}
                >
                  <Upload size={24} color={colors.textMuted} />
                  <span className="text-xs mt-2" style={{ color: colors.textMuted }}>Upload</span>
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                  Aadhaar Back
                </label>
                <div
                  className="h-32 rounded-xl flex flex-col items-center justify-center cursor-pointer"
                  style={{ background: colors.surfaceHover, border: `1px dashed ${colors.border}` }}
                >
                  <Upload size={24} color={colors.textMuted} />
                  <span className="text-xs mt-2" style={{ color: colors.textMuted }}>Upload</span>
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                  Live Photo
                </label>
                <div
                  className="h-32 rounded-xl flex flex-col items-center justify-center cursor-pointer"
                  style={{ background: colors.surfaceHover, border: `1px dashed ${colors.border}` }}
                >
                  <Camera size={24} color={colors.textMuted} />
                  <span className="text-xs mt-2" style={{ color: colors.textMuted }}>Capture</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard glow={step === 3}>
          <h2 className="text-lg font-medium mb-4" style={{ color: colors.textPrimary }}>
            Step 3: OTP Verification
          </h2>

          {otpVerified ? (
            <div
              className="p-4 rounded-xl flex items-center gap-3"
              style={{ background: 'rgba(34, 214, 123, 0.15)', border: `1px solid rgba(34, 214, 123, 0.3)` }}
            >
              <Check size={24} color={colors.success} />
              <div>
                <p className="font-medium" style={{ color: colors.success }}>
                  UIDAI Verified ✓
                </p>
                <p className="text-sm" style={{ color: colors.textMuted }}>
                  Name confirmed: {formData.name}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm" style={{ color: colors.textMuted }}>
                OTP sent to +91 {formData.mobile.slice(0, 5)} {formData.mobile.slice(5)} (Aadhaar linked number)
              </p>
              <OTPInput onComplete={handleOTPComplete} />
            </div>
          )}
        </GlassCard>

        <GlassCard glow={step === 4}>
          <h2 className="text-lg font-medium mb-4" style={{ color: colors.textPrimary }}>
            Step 4: Package Selection
          </h2>

          <div className="grid grid-cols-3 gap-4">
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg.id as 'starter' | 'growth' | 'premium')}
                className="p-4 rounded-xl border-2 transition-all"
                style={{
                  background: selectedPackage === pkg.id ? 'rgba(8, 201, 239, 0.15)' : colors.surface,
                  borderColor: selectedPackage === pkg.id ? colors.accent : colors.border,
                }}
              >
                <p className="font-medium" style={{ color: colors.textPrimary }}>{pkg.name}</p>
                <p className="text-xl font-bold mt-2" style={{ color: colors.accent }}>₹{pkg.amount.toLocaleString()}</p>
                <p className="text-xs mt-1" style={{ color: colors.textMuted }}>{pkg.sp} SP</p>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
              Temporary Password
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={tempPassword}
                readOnly
                className="flex-1 px-4 py-3 rounded-xl font-mono"
                style={{
                  background: colors.surfaceHover,
                  border: `1px solid ${colors.border}`,
                  color: colors.textPrimary,
                }}
              />
              <Button variant="secondary" onClick={() => setTempPassword(generateTempPassword())}>
                <RefreshCw size={16} />
              </Button>
            </div>
          </div>
        </GlassCard>

        <GlassCard glow={step === 5}>
          <h2 className="text-lg font-medium mb-4" style={{ color: colors.textPrimary }}>
            Step 5: Confirmation
          </h2>

          <div
            className="p-6 rounded-xl text-center"
            style={{
              background: `linear-gradient(135deg, ${colors.surface} 0%, ${colors.surfaceHover} 100%)`,
              border: `1px solid ${colors.accent}`,
            }}
          >
            <h3 className="text-xl font-bold mb-4" style={{ color: colors.textPrimary }}>
              ORION MARKETING
            </h3>
            <div className="h-0.5 w-full mb-4" style={{ background: colors.accent }} />
            <p className="text-lg font-medium mb-4" style={{ color: colors.textPrimary }}>
              Welcome to the Network!
            </p>

            <div className="text-left space-y-2 mb-6">
              <p><span style={{ color: colors.textMuted }}>Name:</span> <span style={{ color: colors.textPrimary }}>{formData.name}</span></p>
              <p><span style={{ color: colors.textMuted }}>OM ID:</span> <span className="font-mono" style={{ color: colors.accent }}>{newMemberId}</span></p>
              <p><span style={{ color: colors.textMuted }}>Password:</span> <span className="font-mono" style={{ color: colors.textPrimary }}>{tempPassword}</span></p>
              <p><span style={{ color: colors.textMuted }}>Position:</span> <span style={{ color: colors.textPrimary }}>Under {parentId || 'Admin'} ({position.toUpperCase()} Leg)</span></p>
              <p><span style={{ color: colors.textMuted }}>Package:</span> <span style={{ color: colors.textPrimary }}>{packages.find((p) => p.id === selectedPackage)?.name} — {packages.find((p) => p.id === selectedPackage)?.sp} SP</span></p>
              <p><span style={{ color: colors.textMuted }}>Joined:</span> <span style={{ color: colors.textPrimary }}>{new Date().toLocaleDateString('en-IN')}</span></p>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => window.print()}>
                Print Summary
              </Button>
              <Button onClick={onComplete}>
                Register Another
              </Button>
            </div>
          </div>
        </GlassCard>

        {step < 5 && (
          <div className="flex justify-between">
            <Button variant="ghost" onClick={handleBack} disabled={step === 1}>
              <ChevronLeft size={16} className="mr-2" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={step === 3 && !otpVerified}
            >
              Next
              <ChevronRight size={16} className="ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};