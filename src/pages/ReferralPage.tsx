import { useState } from 'react';
import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { secureCopy } from '@/utils/security';
import { Link, Copy, Share2, Download, QrCode } from 'lucide-react';

export const ReferralPage = () => {
  const { user } = useAuthStore();
  const [copiedLeft, setCopiedLeft] = useState(false);
  const [copiedRight, setCopiedRight] = useState(false);
  
  if (!user) return null;

  const leftLink = `https://orion.marketing/ref/${user.id}/org1`;
  const rightLink = `https://orion.marketing/ref/${user.id}/org2`;

  const handleCopy = async (link: string, setCopied: (v: boolean) => void) => {
    await secureCopy(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen relative">
      <StarField starCount={15} className="pointer-events-none" />
      
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
          Referral Link
        </h1>

        <GlassCard>
          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                Org 1 Link (Left Leg)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={leftLink}
                  readOnly
                  className="flex-1 px-4 py-2 rounded-xl text-sm font-mono"
                  style={{
                    background: colors.surfaceHover,
                    border: `1px solid ${colors.border}`,
                    color: colors.textPrimary,
                  }}
                />
                <Button
                  variant="secondary"
                  onClick={() => handleCopy(leftLink, setCopiedLeft)}
                >
                  {copiedLeft ? '✓ Copied' : <Copy size={16} />}
                </Button>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider mb-2 block" style={{ color: colors.textMuted }}>
                Org 2 Link (Right Leg)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={rightLink}
                  readOnly
                  className="flex-1 px-4 py-2 rounded-xl text-sm font-mono"
                  style={{
                    background: colors.surfaceHover,
                    border: `1px solid ${colors.border}`,
                    color: colors.textPrimary,
                  }}
                />
                <Button
                  variant="secondary"
                  onClick={() => handleCopy(rightLink, setCopiedRight)}
                >
                  {copiedRight ? '✓ Copied' : <Copy size={16} />}
                </Button>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-2 gap-4">
          <GlassCard>
            <div className="text-center">
              <QrCode size={48} className="mx-auto mb-3" color={colors.accent} />
              <p className="text-xs uppercase tracking-wider mb-3" style={{ color: colors.textMuted }}>
                Left Leg QR
              </p>
              <Button variant="secondary" size="sm" fullWidth>
                <Download size={14} className="mr-2" />
                Download PNG
              </Button>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="text-center">
              <QrCode size={48} className="mx-auto mb-3" color={colors.purpleAccent} />
              <p className="text-xs uppercase tracking-wider mb-3" style={{ color: colors.textMuted }}>
                Right Leg QR
              </p>
              <Button variant="secondary" size="sm" fullWidth>
                <Download size={14} className="mr-2" />
                Download PNG
              </Button>
            </div>
          </GlassCard>
        </div>

        <GlassCard>
          <h3 className="text-sm font-medium mb-3" style={{ color: colors.textPrimary }}>
            How it works
          </h3>
          <ul className="space-y-2 text-sm" style={{ color: colors.textMuted }}>
            <li className="flex items-start gap-2">
              <span style={{ color: colors.accent }}>1.</span>
              Share these links with your prospects
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: colors.accent }}>2.</span>
              When someone registers using your link, they will be placed under your specified leg
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: colors.accent }}>3.</span>
              Contact admin to complete their registration
            </li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
};