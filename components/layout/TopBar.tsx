'use client';

import { ArrowLeft, Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface TopBarProps {
  title?: string;
  showBackButton?: boolean;
  onBack?: () => void;
}

export function TopBar({ title, showBackButton, onBack }: TopBarProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-3">
          {showBackButton && (
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="p-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          {title && (
            <h1 className="text-lg font-semibold text-white">{title}</h1>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="p-2">
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="p-2">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
