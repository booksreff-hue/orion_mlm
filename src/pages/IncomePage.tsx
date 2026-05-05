import { useState } from 'react';
import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/authStore';
import { getCommissionsByMemberId, getTotalEarned, getPendingAmount } from '@/data/mockCommissions';
import { toINR, formatDate } from '@/utils/format';
import { Zap, Users, Award, Gift, DollarSign, Filter } from 'lucide-react';

type FilterType = 'all' | 'binary' | 'direct' | 'level' | 'performance';

export const IncomePage = () => {
  const { user } = useAuthStore();
  const [filter, setFilter] = useState<FilterType>('all');
  
  if (!user) return null;

  const allCommissions = getCommissionsByMemberId(user.id);
  const filteredCommissions = filter === 'all' 
    ? allCommissions 
    : allCommissions.filter((c) => c.type === filter);

  const totalEarned = getTotalEarned(user.id);
  const pendingAmount = getPendingAmount(user.id);
  const withdrawnAmount = 8340;

  const getIcon = (type: string) => {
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
    performance: 'Performance Bonus',
    product_fund: 'Product Fund',
  };

  const filterButtons: { id: FilterType; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'binary', label: 'Binary' },
    { id: 'direct', label: 'Direct' },
    { id: 'level', label: 'Level' },
    { id: 'performance', label: 'Performance' },
  ];

  return (
    <div className="min-h-screen relative">
      <StarField starCount={15} className="pointer-events-none" />
      
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
            My Income
          </h1>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <GlassCard>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
              Total Earned
            </p>
            <p className="text-xl font-bold" style={{ color: colors.success }}>
              {toINR(totalEarned)}
            </p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
              Pending
            </p>
            <p className="text-xl font-bold" style={{ color: colors.warning }}>
              {toINR(pendingAmount)}
            </p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
              Withdrawn
            </p>
            <p className="text-xl font-bold" style={{ color: colors.textPrimary }}>
              {toINR(withdrawnAmount)}
            </p>
          </GlassCard>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className="px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all"
              style={{
                background: filter === btn.id ? colors.accent : colors.surface,
                color: filter === btn.id ? colors.background : colors.textMuted,
                border: `1px solid ${filter === btn.id ? colors.accent : colors.border}`,
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <GlassCard>
          <div className="space-y-3">
            {filteredCommissions.map((commission) => (
              <div
                key={commission.id}
                className="flex items-center justify-between py-3 border-b last:border-0"
                style={{ borderColor: colors.border }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(8, 201, 239, 0.15)', color: colors.accent }}
                  >
                    {getIcon(commission.type)}
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                      {typeLabels[commission.type] || commission.type}
                    </p>
                    <p className="text-xs" style={{ color: colors.textMuted }}>
                      {formatDate(commission.date)} · {commission.transactionId}
                    </p>
                    {commission.fromMemberId && (
                      <p className="text-xs" style={{ color: colors.textMuted }}>
                        From: {commission.fromMemberId}
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold" style={{ color: colors.success }}>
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