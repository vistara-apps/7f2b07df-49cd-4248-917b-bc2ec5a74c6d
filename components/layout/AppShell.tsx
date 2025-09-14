'use client';

import { ReactNode } from 'react';
import { BottomNavigation } from './BottomNavigation';
import { TopBar } from './TopBar';

interface AppShellProps {
  children: ReactNode;
  title?: string;
  showBackButton?: boolean;
  onBack?: () => void;
}

export function AppShell({ children, title, showBackButton, onBack }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar 
        title={title} 
        showBackButton={showBackButton} 
        onBack={onBack} 
      />
      
      <main className="flex-1 pb-20 overflow-y-auto">
        {children}
      </main>
      
      <BottomNavigation />
    </div>
  );
}
