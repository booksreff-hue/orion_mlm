import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatCard } from '@/components/ui/StatCard';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { useAuthStore } from '@/store/authStore';
import { getCommissionsByMemberId } from '@/data/mockCommissions';
import { toINR, formatDate, getInitials } from '@/utils/format';
import { Wallet, TrendingUp, Users, Star, ArrowRight, Gift, Zap, Award, DollarSign } from 'lucide-react';

interface DashboardPageProps {
  onNavigate?: (view: string) => void;
}

export const DashboardPage = ({ onNavigate }: DashboardPageProps) => {
  const { user } = useAuthStore();
  
  if (!user) return null;

  const commissions = getCommissionsByMemberId(user.id);
  const recentCommissions = commissions.slice(0, 4);
  const thisMonthEarnings = commissions
    .filter((c) => c.status === 'paid')
    .reduce((sum, c) => sum + c.amount, 0);

  const weakerLeg = user.leftSP < user.rightSP ? 'left' : 'right';
  const weakerSP = weakerLeg === 'left' ? user.leftSP : user.rightSP;
  const strongerSP = weakerLeg === 'left' ? user.rightSP : user.leftSP;

  const getCommissionIcon = (type: string) => {
    switch (type) {
      case 'binary': return <Zap size={16} />;
      case 'direct': return <Users size={16} />;
      case 'level': return <Award size={16} />;
      case 'performance': return <Gift size={16} />;
      case 'product_fund': return <DollarSign size={16} />;
      default: return <DollarSign size={16} />;
    }
  };

  const typeLabels: Record<string, string> = {
    binary: 'Binary Bonus',
    direct: 'Direct Referral',
    level: 'Level Bonus',
    performance: 'Perf. Bonus',
    product_fund: 'Product Fund',
  };

  return (
    <div className="min-h-screen relative">
      <StarField starCount={20} className="pointer-events-none" />
      
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
              Welcome, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-sm" style={{ color: colors.textMuted }}>
              Distributor ID: {user.id}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-semibold"
              style={{
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.surfaceHover} 100%)`,
                color: colors.textPrimary,
                border: `1px solid ${colors.border}`,
              }}
            >
              {getInitials(user.name)}
            </div>
          </div>
        </div>

        <GlassCard glow>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
                Wallet Balance
              </p>
              <p className="text-3xl font-bold" style={{ color: colors.textPrimary }}>
                {toINR(user.wallet)}
              </p>
            </div>
            <button
              className="px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2"
              style={{
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.surfaceHover} 100%)`,
                color: colors.textPrimary,
                border: `1px solid ${colors.accent}`,
              }}
            >
              Withdraw →
            </button>
          </div>
        </GlassCard>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={<DollarSign size={18} />}
            label="Total Earned"
            value={toINR(user.totalEarned)}
            subtext="All time income"
          />
          <StatCard
            icon={<TrendingUp size={18} />}
            label="This Month"
            value={toINR(thisMonthEarnings)}
            subtext="+18% vs last"
          />
          <StatCard
            icon={<Users size={18} />}
            label="Team Size"
            value={47}
            subtext="2 direct refs"
          />
          <StatCard
            icon={<Star size={18} />}
            label="SP Points"
            value={user.leftSP + user.rightSP}
            subtext={`L: ${user.leftSP} · R: ${user.rightSP}`}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                Binary SP Balance
              </span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span style={{ color: colors.textMuted }}>LEFT LEG</span>
                  <span style={{ color: colors.textPrimary }}>{user.leftSP} SP</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: colors.surfaceHover }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(user.leftSP / strongerSP) * 100}%`,
                      background: colors.accent,
                    }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span style={{ color: colors.textMuted }}>RIGHT LEG</span>
                  <span style={{ color: colors.textPrimary }}>{user.rightSP} SP</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: colors.surfaceHover }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: '100%',
                      background: colors.purpleAccent,
                    }}
                  />
                </div>
              </div>
              {weakerLeg === 'left' ? (
                <p className="text-xs" style={{ color: colors.warning }}>
                  ← Weaker leg
                </p>
              ) : (
                <p className="text-xs" style={{ color: colors.warning }}>
                  Weaker leg →
                </p>
              )}
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
                Account Status
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm" style={{ color: colors.textMuted }}>Status</span>
                <Badge variant={user.status === 'active' ? 'success' : 'warning'}>
                  ● {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm" style={{ color: colors.textMuted }}>Rank</span>
                <span className="text-sm" style={{ color: colors.accent }}>
                  {user.rank.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())} ★
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm" style={{ color: colors.textMuted }}>Validity</span>
                <span className="text-sm" style={{ color: colors.textPrimary }}>
                  {formatDate(user.validityDate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm" style={{ color: colors.textMuted }}>Member ID</span>
                <span className="text-sm font-mono" style={{ color: colors.textPrimary }}>
                  {user.id}
                </span>
              </div>
            </div>
          </GlassCard>
        </div>

        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-wider" style={{ color: colors.textMuted }}>
              Recent Commissions
            </span>
            <button
              className="text-sm flex items-center gap-1"
              style={{ color: colors.accent }}
              onClick={() => onNavigate?.('income')}
            >
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {recentCommissions.map((commission) => (
              <div
                key={commission.id}
                className="flex items-center justify-between py-2 border-b"
                style={{ borderColor: colors.border }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(8, 201, 239, 0.15)', color: colors.accent }}
                  >
                    {getCommissionIcon(commission.type)}
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                      {typeLabels[commission.type] || commission.type}
                    </p>
                    <p className="text-xs" style={{ color: colors.textMuted }}>
                      {formatDate(commission.date)} · {commission.transactionId}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium" style={{ color: colors.success }}>
                    +{toINR(commission.amount)}
                  </p>
                  <Badge variant={commission.status === 'paid' ? 'success' : 'warning'}>
                    {commission.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};