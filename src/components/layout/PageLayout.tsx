import { useState, useEffect } from 'react';
import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { Sidebar } from '@/components/layout/Sidebar';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout = ({ children }: PageLayoutProps) => {
  const { user } = useAuthStore();
  const { isMobile, setIsMobile, activeTab, setActiveTab } = useUIStore();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [setIsMobile]);

  if (!user) return <>{children}</>;

  return (
    <div className="min-h-screen" style={{ background: colors.background }}>
      <StarField starCount={isMobile ? 10 : 15} className="pointer-events-none" />
      
      <div className="flex">
        {!isMobile && (
          <Sidebar
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        )}
        
        <main
          className="flex-1 min-h-screen pb-20"
          style={{
            marginLeft: isMobile ? 0 : '224px',
            paddingTop: isMobile ? '56px' : '0',
          }}
        >
          {children}
        </main>
      </div>

      {isMobile && (
        <BottomTabBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      )}
    </div>
  );
};