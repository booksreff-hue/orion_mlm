import { colors } from '@/config/colors';
import { NavItem } from '@/components/ui/NavItem';
import { OrionLogo } from '@/components/ui/OrionLogo';
import { Home, Wallet, Users, Network, FileCheck, Link, LogOut, Plus, Shield, BarChart3 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const memberNavItems = [
  { id: 'dashboard', icon: <Home size={20} />, label: 'Dashboard' },
  { id: 'income', icon: <Wallet size={20} />, label: 'My Income' },
  { id: 'team', icon: <Users size={20} />, label: 'My Team' },
  { id: 'tree', icon: <Network size={20} />, label: 'Network Tree' },
  { id: 'kyc', icon: <FileCheck size={20} />, label: 'My KYC' },
  { id: 'referral', icon: <Link size={20} />, label: 'Referral Link' },
];

const adminNavItems = [
  { id: 'dashboard', icon: <Home size={20} />, label: 'Overview' },
  { id: 'register', icon: <Plus size={20} />, label: 'Register Member' },
  { id: 'kyc-mgmt', icon: <FileCheck size={20} />, label: 'KYC Requests' },
  { id: 'network', icon: <Network size={20} />, label: 'Full Network' },
  { id: 'analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
];

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'admin';
  const navItems = isAdmin ? adminNavItems : memberNavItems;

  return (
    <aside
      className="fixed left-0 top-0 h-full w-56 p-4 flex flex-col"
      style={{
        background: `linear-gradient(180deg, ${colors.surface} 0%, ${colors.background} 100%)`,
        borderRight: `1px solid ${colors.border}`,
      }}
    >
      <div className="flex items-center gap-3 px-2 py-4 mb-6">
        <OrionLogo size="md" />
        <div>
          <h1 className="font-bold text-sm" style={{ color: colors.textPrimary }}>
            ORION
          </h1>
          <p className="text-xs" style={{ color: colors.textMuted }}>
            Marketing
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={activeTab === item.id}
            onClick={() => onTabChange(item.id)}
          />
        ))}
      </nav>

      {isAdmin && (
        <div
          className="mb-3 px-3 py-2 rounded-lg text-xs font-medium text-center"
          style={{
            background: 'rgba(239, 68, 68, 0.15)',
            color: colors.danger,
            border: '1px solid rgba(239, 68, 68, 0.3)',
          }}
        >
          ADMIN MODE
        </div>
      )}

      <button
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors"
        style={{ color: colors.danger }}
        onClick={() => useAuthStore.getState().logout()}
      >
        <LogOut size={20} />
        Log Out
      </button>
    </aside>
  );
};