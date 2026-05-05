import { useState } from 'react';
import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { useAuthStore } from '@/store/authStore';
import { getMembersBySponsorId } from '@/data/mockMembers';
import { toINR, formatDate } from '@/utils/format';
import { Users, ChevronDown, ChevronUp, Network } from 'lucide-react';

export const TeamPage = () => {
  const { user } = useAuthStore();
  const [showLevel2, setShowLevel2] = useState(false);
  
  if (!user) return null;

  const directMembers = getMembersBySponsorId(user.id);
  const level2Members = directMembers.flatMap((m) => getMembersBySponsorId(m.id));

  return (
    <div className="min-h-screen relative">
      <StarField starCount={15} className="pointer-events-none" />
      
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
            My Team
          </h1>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <GlassCard>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
              Left SP
            </p>
            <p className="text-xl font-bold" style={{ color: colors.accent }}>
              {user.leftSP}
            </p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
              Right SP
            </p>
            <p className="text-xl font-bold" style={{ color: colors.purpleAccent }}>
              {user.rightSP}
            </p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
              Total
            </p>
            <p className="text-xl font-bold" style={{ color: colors.textPrimary }}>
              {directMembers.length + level2Members.length}
            </p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
              Direct
            </p>
            <p className="text-xl font-bold" style={{ color: colors.textPrimary }}>
              {directMembers.length}
            </p>
          </GlassCard>
        </div>

        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users size={18} color={colors.accent} />
              <span className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                Direct Downline ({directMembers.length})
              </span>
            </div>
          </div>
          
          <div className="space-y-3">
            {directMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-3 rounded-xl"
                style={{ background: colors.surfaceHover }}
              >
                <div className="flex items-center gap-3">
                  <Avatar name={member.name} size="md" />
                  <div>
                    <p className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                      {member.name}
                    </p>
                    <p className="text-xs font-mono" style={{ color: colors.textMuted }}>
                      {member.id}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={member.status === 'active' ? 'success' : 'warning'}>
                    {member.status}
                  </Badge>
                  <p className="text-xs mt-1" style={{ color: colors.textMuted }}>
                    {member.position?.toUpperCase()} · SP: {member.selfSP}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <button
          onClick={() => setShowLevel2(!showLevel2)}
          className="w-full flex items-center justify-between p-4 rounded-xl"
          style={{
            background: `linear-gradient(135deg, ${colors.surface} 0%, ${colors.surfaceHover} 100%)`,
            border: `1px solid ${colors.border}`,
          }}
        >
          <div className="flex items-center gap-2">
            <Users size={18} color={colors.textMuted} />
            <span className="text-sm font-medium" style={{ color: colors.textMuted }}>
              Level 2 Downline ({level2Members.length})
            </span>
          </div>
          {showLevel2 ? <ChevronUp size={20} color={colors.textMuted} /> : <ChevronDown size={20} color={colors.textMuted} />}
        </button>

        {showLevel2 && (
          <GlassCard>
            <div className="space-y-3">
              {level2Members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-3 rounded-xl opacity-75"
                  style={{ background: colors.surfaceHover }}
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={member.name} size="sm" />
                    <div>
                      <p className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                        {member.name}
                      </p>
                      <p className="text-xs font-mono" style={{ color: colors.textMuted }}>
                        {member.id}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="default">{member.status}</Badge>
                    <p className="text-xs mt-1" style={{ color: colors.textMuted }}>
                      SP: {member.selfSP}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        <button
          className="w-full py-3 rounded-xl flex items-center justify-center gap-2"
          style={{
            background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.surfaceHover} 100%)`,
            color: colors.textPrimary,
            border: `1px solid ${colors.accent}`,
          }}
        >
          <Network size={18} />
          View Full Network Tree →
        </button>
      </div>
    </div>
  );
};