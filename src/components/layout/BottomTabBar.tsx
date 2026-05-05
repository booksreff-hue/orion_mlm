import { colors } from '@/config/colors';
import { Home, Wallet, Users, Network, FileCheck, Plus, Shield, BarChart3 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

interface BottomTabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const memberTabs = [
  { id: 'dashboard', icon: Home, label: 'Home' },
  { id: 'income', icon: Wallet, label: 'Income' },
  { id: 'team', icon: Users, label: 'Team' },
  { id: 'tree', icon: Network, label: 'Tree' },
  { id: 'kyc', icon: FileCheck, label: 'KYC' },
];

const adminTabs = [
  { id: 'dashboard', icon: Home, label: 'Overview' },
  { id: 'register', icon: Plus, label: 'Register' },
  { id: 'kyc-mgmt', icon: FileCheck, label: 'KYC' },
  { id: 'network', icon: Network, label: 'Network' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
];

export const BottomTabBar = ({ activeTab, onTabChange }: BottomTabBarProps) => {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'admin';
  const tabs = isAdmin ? adminTabs : memberTabs;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 pb-safe"
      style={{
        background: 'rgba(8, 14, 42, 0.95)',
        borderTop: `1px solid ${colors.border}`,
        backdropFilter: 'blur(20px)',
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center justify-center p-2 min-w-[64px] transition-all"
          >
            {isActive && (
              <div
                className="w-1 h-1 rounded-full mb-1"
                style={{ background: colors.accent }}
              />
            )}
            <Icon
              size={22}
              color={isActive ? colors.accent : colors.textMuted}
            />
            <span
              className="text-[10px] mt-0.5"
              style={{ color: isActive ? colors.accent : colors.textMuted }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};