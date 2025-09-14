'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { 
  User, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  Eye,
  EyeOff,
  Smartphone,
  Mail
} from 'lucide-react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    betUpdates: true,
    deposits: true,
    promotions: false,
    newsletter: true,
  });

  const [showBalance, setShowBalance] = useState(true);

  const settingsGroups = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Profile Settings',
          description: 'Update your personal information',
          action: () => console.log('Profile settings'),
        },
        {
          icon: Shield,
          label: 'Security',
          description: 'Password and 2FA settings',
          action: () => console.log('Security settings'),
        },
        {
          icon: Smartphone,
          label: 'Connected Wallets',
          description: 'Manage your crypto wallets',
          action: () => console.log('Wallet settings'),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: Bell,
          label: 'Notifications',
          description: 'Customize your alerts',
          action: () => console.log('Notification settings'),
        },
        {
          icon: showBalance ? Eye : EyeOff,
          label: 'Privacy',
          description: 'Control what others can see',
          action: () => setShowBalance(!showBalance),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: HelpCircle,
          label: 'Help Center',
          description: 'Get help and support',
          action: () => console.log('Help center'),
        },
        {
          icon: Mail,
          label: 'Contact Us',
          description: 'Reach out to our team',
          action: () => console.log('Contact us'),
        },
      ],
    },
  ];

  return (
    <AppShell title="Settings">
      <div className="p-4 space-y-6">
        {/* User Profile Card */}
        <Card className="bg-gradient-to-r from-accent/20 to-primary/20 border-accent/30">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">John Doe</h2>
                <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                <p className="text-xs text-accent">Premium Member</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Groups */}
        {settingsGroups.map((group) => (
          <Card key={group.title}>
            <CardHeader>
              <CardTitle className="text-lg">{group.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="w-full flex items-center justify-between p-3 bg-surface/50 rounded-lg hover:bg-surface/70 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="h-5 w-5 text-accent" />
                      <div className="text-left">
                        <p className="font-medium text-white">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Quick Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {key === 'betUpdates' && 'Get notified about bet outcomes'}
                      {key === 'deposits' && 'Alerts for successful deposits'}
                      {key === 'promotions' && 'Special offers and bonuses'}
                      {key === 'newsletter' && 'Weekly market insights'}
                    </p>
                  </div>
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                      value ? 'bg-accent' : 'bg-surface border border-border'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-danger/30">
          <CardHeader>
            <CardTitle className="text-lg text-danger">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button
                variant="destructive"
                className="w-full flex items-center justify-center space-x-2"
                onClick={() => {
                  if (confirm('Are you sure you want to sign out?')) {
                    console.log('Sign out');
                  }
                }}
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
