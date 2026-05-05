import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/authStore';
import { maskAadhaar, maskMobile } from '@/utils/security';
import { formatDate } from '@/utils/format';
import { Shield, Lock, CheckCircle } from 'lucide-react';

export const KycStatusPage = () => {
  const { user } = useAuthStore();
  
  if (!user) return null;

  return (
    <div className="min-h-screen relative">
      <StarField starCount={15} className="pointer-events-none" />
      
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
          My KYC
        </h1>

        <div
          className="flex items-center gap-3 p-4 rounded-xl"
          style={{
            background: 'rgba(34, 214, 123, 0.15)',
            border: `1px solid rgba(34, 214, 123, 0.3)`,
          }}
        >
          <CheckCircle size={24} color={colors.success} />
          <div>
            <p className="font-medium" style={{ color: colors.success }}>
              KYC VERIFIED
            </p>
            <p className="text-sm" style={{ color: colors.textMuted }}>
              Your identity has been verified by Orion admin
            </p>
          </div>
        </div>

        <GlassCard>
          <h2 className="text-sm font-medium mb-4" style={{ color: colors.textPrimary }}>
            Personal Details
          </h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: colors.border }}>
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  Full Name
                </p>
                <p className="font-medium mt-1" style={{ color: colors.textPrimary }}>
                  {user.name}
                </p>
              </div>
              <Lock size={16} color={colors.textMuted} />
            </div>
            
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: colors.border }}>
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  Distributor ID
                </p>
                <p className="font-mono mt-1" style={{ color: colors.textPrimary }}>
                  {user.id}
                </p>
              </div>
              <Lock size={16} color={colors.textMuted} />
            </div>
            
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: colors.border }}>
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  Aadhaar
                </p>
                <p className="font-mono mt-1" style={{ color: colors.textPrimary }}>
                  {user.aadhaarMasked}
                </p>
              </div>
              <Lock size={16} color={colors.textMuted} />
            </div>
            
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: colors.border }}>
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  Mobile
                </p>
                <p className="font-mono mt-1" style={{ color: colors.textPrimary }}>
                  {maskMobile(user.mobile)}
                </p>
              </div>
              <Lock size={16} color={colors.textMuted} />
            </div>

            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: colors.border }}>
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  Verified On
                </p>
                <p className="mt-1" style={{ color: colors.textPrimary }}>
                  {formatDate(user.joinDate)}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center py-2">
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  Verified By
                </p>
                <p className="mt-1" style={{ color: colors.textPrimary }}>
                  Admin
                </p>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="text-sm font-medium mb-4" style={{ color: colors.textPrimary }}>
            Documents
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider mb-2" style={{ color: colors.textMuted }}>
                Aadhaar Front
              </p>
              <div
                className="h-32 rounded-xl flex items-center justify-center"
                style={{ background: colors.surfaceHover, filter: 'blur(8px)' }}
              >
                <Shield size={32} color={colors.textMuted} />
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider mb-2" style={{ color: colors.textMuted }}>
                Aadhaar Back
              </p>
              <div
                className="h-32 rounded-xl flex items-center justify-center"
                style={{ background: colors.surfaceHover, filter: 'blur(8px)' }}
              >
                <Shield size={32} color={colors.textMuted} />
              </div>
            </div>
          </div>
          
          <p className="text-xs mt-4 text-center" style={{ color: colors.textMuted }}>
            Documents verified by UIDAI
          </p>
        </GlassCard>

        <p className="text-sm text-center" style={{ color: colors.textMuted }}>
          To update any details, contact your upline admin.
        </p>
      </div>
    </div>
  );
};