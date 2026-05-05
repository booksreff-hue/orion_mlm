import { useState } from 'react';
import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { mockKycRequests } from '@/data/mockKycRequests';
import { formatDate, getTimeAgo } from '@/utils/format';
import { Search, Filter, Eye, Check, X, AlertTriangle } from 'lucide-react';

type FilterStatus = 'all' | 'pending' | 'verified' | 'rejected';

interface KycManagementPageProps {
  onBack?: () => void;
}

export const KycManagementPage = ({ onBack }: KycManagementPageProps) => {
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [search, setSearch] = useState('');
  const [selectedKyc, setSelectedKyc] = useState<string | null>(null);

  const filteredKyc = mockKycRequests.filter((kyc) => {
    if (filter !== 'all' && kyc.status !== filter) return false;
    if (search) {
      const searchLower = search.toLowerCase();
      return (
        kyc.applicantName.toLowerCase().includes(searchLower) ||
        kyc.id.toLowerCase().includes(searchLower) ||
        kyc.aadhaar.includes(search)
      );
    }
    return true;
  });

  const filterCounts = {
    all: mockKycRequests.length,
    pending: mockKycRequests.filter((k) => k.status === 'pending').length,
    verified: mockKycRequests.filter((k) => k.status === 'verified').length,
    rejected: mockKycRequests.filter((k) => k.status === 'rejected').length,
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'verified': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'danger';
      default: return 'default';
    }
  };

  return (
    <div className="min-h-screen relative">
      <StarField starCount={15} className="pointer-events-none" />
      
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} style={{ color: colors.textMuted }}>
              ← Back
            </button>
            <h1 className="text-xl font-bold" style={{ color: colors.textPrimary }}>
              KYC Management
            </h1>
          </div>
        </div>

        <div className="flex gap-2">
          {(['all', 'pending', 'verified', 'rejected'] as FilterStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className="px-4 py-2 rounded-full text-sm capitalize transition-all"
              style={{
                background: filter === status ? colors.accent : colors.surface,
                color: filter === status ? colors.background : colors.textMuted,
                border: `1px solid ${filter === status ? colors.accent : colors.border}`,
              }}
            >
              {status} ({filterCounts[status]})
            </button>
          ))}
        </div>

        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" color={colors.textMuted} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, OM ID, Aadhaar..."
            className="w-full pl-10 pr-4 py-3 rounded-xl"
            style={{
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              color: colors.textPrimary,
            }}
          />
        </div>

        <div className="space-y-4">
          {filteredKyc.map((kyc) => (
            <GlassCard key={kyc.id}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={kyc.applicantName} size="lg" />
                  <div>
                    <p className="font-medium" style={{ color: colors.textPrimary }}>
                      {kyc.applicantName}
                    </p>
                    <p className="text-sm font-mono" style={{ color: colors.textMuted }}>
                      {kyc.id}
                    </p>
                    <div className="flex gap-3 mt-1 text-xs" style={{ color: colors.textMuted }}>
                      <span>Aadhaar: {kyc.aadhaar}</span>
                      <span>Mobile: +91 {kyc.mobile.slice(-5)}</span>
                    </div>
                  </div>
                </div>
                <Badge variant={getStatusVariant(kyc.status)}>
                  {kyc.status}
                </Badge>
              </div>

              <div className="mt-4 pt-4 border-t flex items-center justify-between" style={{ borderColor: colors.border }}>
                <div className="text-xs" style={{ color: colors.textMuted }}>
                  Submitted {getTimeAgo(kyc.submittedAt)}
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm">
                    <Eye size={14} className="mr-1" />
                    View Docs
                  </Button>
                  {kyc.status === 'pending' && (
                    <>
                      <Button size="sm">
                        <Check size={14} className="mr-1" />
                        Approve
                      </Button>
                      <Button variant="danger" size="sm">
                        <X size={14} className="mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {kyc.status === 'rejected' && kyc.rejectionReason && (
                <div
                  className="mt-3 p-3 rounded-lg text-sm"
                  style={{ background: 'rgba(239, 68, 68, 0.1)', color: colors.danger }}
                >
                  <AlertTriangle size={14} className="inline mr-1" />
                  {kyc.rejectionReason}
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};