import { useState, useEffect, lazy, Suspense } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { colors } from '@/config/colors';

const LoginPage = lazy(() => import('@/pages/LoginPage').then(m => ({ default: m.LoginPage })));
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const IncomePage = lazy(() => import('@/pages/IncomePage').then(m => ({ default: m.IncomePage })));
const TeamPage = lazy(() => import('@/pages/TeamPage').then(m => ({ default: m.TeamPage })));
const NetworkTreePage = lazy(() => import('@/pages/NetworkTreePage').then(m => ({ default: m.NetworkTreePage })));
const KycStatusPage = lazy(() => import('@/pages/KycStatusPage').then(m => ({ default: m.KycStatusPage })));
const ReferralPage = lazy(() => import('@/pages/ReferralPage').then(m => ({ default: m.ReferralPage })));
const AdminDashboardPage = lazy(() => import('@/pages/admin/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const RegisterMemberPage = lazy(() => import('@/pages/admin/RegisterMemberPage').then(m => ({ default: m.RegisterMemberPage })));
const KycManagementPage = lazy(() => import('@/pages/admin/KycManagementPage').then(m => ({ default: m.KycManagementPage })));

const PageSkeleton = () => (
  <div className="p-6 space-y-4">
    <div className="h-8 w-48 rounded-lg animate-shimmer" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="h-24 rounded-2xl animate-shimmer" />
      ))}
    </div>
    <div className="h-64 rounded-2xl animate-shimmer" />
  </div>
);

function App() {
  const { isAuthenticated, user } = useAuthStore();
  const { activeTab, setActiveTab } = useUIStore();
  const [currentView, setCurrentView] = useState<'login' | 'main'>('login');

  useEffect(() => {
    if (isAuthenticated) {
      setCurrentView('main');
    }
  }, [isAuthenticated]);

  const isAdmin = user?.role === 'admin';

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
  };

  const memberViews: Record<string, React.ReactNode> = {
    dashboard: <DashboardPage onNavigate={handleNavigate} />,
    income: <IncomePage />,
    team: <TeamPage />,
    tree: <NetworkTreePage onBack={() => handleNavigate('dashboard')} />,
    kyc: <KycStatusPage />,
    referral: <ReferralPage />,
  };

  const adminViews: Record<string, React.ReactNode> = {
    dashboard: <AdminDashboardPage onNavigate={handleNavigate} />,
    register: <RegisterMemberPage onBack={() => handleNavigate('dashboard')} onComplete={() => handleNavigate('dashboard')} />,
    'kyc-mgmt': <KycManagementPage onBack={() => handleNavigate('dashboard')} />,
    network: <NetworkTreePage onBack={() => handleNavigate('dashboard')} />,
    analytics: <AdminDashboardPage onNavigate={handleNavigate} />,
  };

  const views = isAdmin ? adminViews : memberViews;

  if (currentView === 'login') {
    return (
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{ background: colors.background }}><PageSkeleton /></div>}>
        <LoginPage onLogin={(role) => {
          if (role === 'admin') {
            setActiveTab('dashboard');
          } else {
            setActiveTab('dashboard');
          }
        }} />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageLayout>
        {views[activeTab] || views.dashboard}
      </PageLayout>
    </Suspense>
  );
}

export default App;