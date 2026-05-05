import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatCard } from '@/components/ui/StatCard';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { mockMembers } from '@/data/mockMembers';
import { mockKycRequests } from '@/data/mockKycRequests';
import { getTimeAgo } from '@/utils/format';
import { Users, FileCheck, CheckCircle, DollarSign, Network, AlertTriangle, Plus, BarChart3, Download } from 'lucide-react';

interface AdminDashboardPageProps {
  onNavigate?: (view: string) => void;
}

export const AdminDashboardPage = ({ onNavigate }: AdminDashboardPageProps) => {
  const totalMembers = mockMembers.length;
  const activeMembers = mockMembers.filter((m) => m.status === 'active').length;
  const pendingKyc = mockKycRequests.filter((k) => k.status === 'pending').length;
  const frozenCount = mockMembers.filter((m) => m.status === 'frozen').length;
  const totalRevenue = 840000;

  const recentKyc = mockKycRequests.filter((k) => k.status === 'pending').slice(0, 3);

  const activities = [
    { type: 'join', text: 'OM7158301 joined under OM5285799 — Left — 13 min ago', color: colors.success },
    { type: 'sp', text: 'OM3853522 SP updated: 225 → 450 — 2 hr ago', color: colors.accent },
    { type: 'kyc', text: 'KYC approved: Priya Sharma — 4 hr ago', color: colors.success },
    { type: 'join', text: 'OM8230042 joined under OM5285799 — Right — yesterday', color: colors.success },
  ];

  return (
    <div className="min-h-screen relative">
      <StarField starCount={15} className="pointer-events-none" />
      
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
              Admin Dashboard
            </h1>
            <p className="text-sm" style={{ color: colors.textMuted }}>
              Platform Overview
            </p>
          </div>
          <div
            className="px-3 py-1 rounded-full text-xs font-medium"
            style={{
              background: 'rgba(239, 68, 68, 0.15)',
              color: colors.danger,
              border: '1px solid rgba(239, 68, 68, 0.3)',
            }}
          >
            ADMIN MODE
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <StatCard
            icon={<Users size={18} />}
            label="Total Members"
            value={totalMembers}
            subtext="↑ 47 this month"
          />
          <StatCard
            icon={<FileCheck size={18} />}
            label="KYC Pending"
            value={pendingKyc}
            subtext="Awaiting review"
          />
          <StatCard
            icon={<CheckCircle size={18} />}
            label="Active IDs"
            value={activeMembers}
            subtext="86% activation"
          />
          <StatCard
            icon={<DollarSign size={18} />}
            label="Revenue"
            value="₹8.4L"
            subtext="This month"
          />
          <StatCard
            icon={<Network size={18} />}
            label="Network Depth"
            value={12}
            subtext="Levels deep"
          />
          <StatCard
            icon={<AlertTriangle size={18} />}
            label="Frozen IDs"
            value={frozenCount}
            subtext="Action needed"
          />
        </div>

        <div className="flex gap-3">
          <Button onClick={() => onNavigate?.('register')}>
            <Plus size={16} className="mr-2" />
            Register New Member
          </Button>
          <Button variant="secondary" onClick={() => onNavigate?.('network')}>
            <Network size={16} className="mr-2" />
            View Full Network
          </Button>
          <Button variant="secondary">
            <Download size={16} className="mr-2" />
            Export Report
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                Recent KYC Requests
              </h2>
              <button
                className="text-xs"
                style={{ color: colors.accent }}
                onClick={() => onNavigate?.('kyc-mgmt')}
              >
                View All →
              </button>
            </div>
            <div className="space-y-3">
              {recentKyc.map((kyc) => (
                <div
                  key={kyc.id}
                  className="flex items-center justify-between p-3 rounded-xl"
                  style={{ background: colors.surfaceHover }}
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={kyc.applicantName} size="sm" />
                    <div>
                      <p className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                        {kyc.applicantName}
                      </p>
                      <p className="text-xs" style={{ color: colors.textMuted }}>
                        {kyc.aadhaar.slice(-4)} · {kyc.mobile.slice(-5)}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="px-2 py-1 rounded text-xs"
                      style={{ background: 'rgba(34, 214, 123, 0.15)', color: colors.success }}
                    >
                      ✓ Approve
                    </button>
                    <button
                      className="px-2 py-1 rounded text-xs"
                      style={{ background: 'rgba(239, 68, 68, 0.15)', color: colors.danger }}
                    >
                      ✗ Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h2 className="text-sm font-medium mb-4" style={{ color: colors.textPrimary }}>
              Recent Activity
            </h2>
            <div className="space-y-3">
              {activities.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-2 h-2 rounded-full mt-1.5"
                    style={{ background: activity.color }}
                  />
                  <p className="text-sm" style={{ color: colors.textMuted }}>
                    {activity.text}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};