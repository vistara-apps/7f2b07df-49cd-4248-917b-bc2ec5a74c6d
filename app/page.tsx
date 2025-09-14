'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { EventCard } from '@/components/betting/EventCard';
import { BetSlip } from '@/components/betting/BetSlip';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SportEvent } from '@/lib/types';
import { generateMockData, formatCurrency } from '@/lib/utils';
import { TrendingUp, Zap, Target, DollarSign } from 'lucide-react';

export default function HomePage() {
  const [events, setEvents] = useState<SportEvent[]>([]);
  const [selectedBet, setSelectedBet] = useState<{
    event: SportEvent;
    selection: string;
    odds: number;
  } | null>(null);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      const mockData = generateMockData();
      setEvents(mockData.events);
      setBalance(mockData.balance.total);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleBet = (event: SportEvent, selection: string, odds: number) => {
    setSelectedBet({ event, selection, odds });
  };

  const handlePlaceBet = async (stake: number) => {
    // Simulate placing bet
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update balance (subtract stake)
    setBalance(prev => prev - stake);
    
    // In real app, this would create a bet record
    console.log('Bet placed:', { event: selectedBet?.event, selection: selectedBet?.selection, stake });
  };

  if (loading) {
    return (
      <AppShell>
        <div className="p-4 space-y-4">
          <div className="animate-pulse space-y-4">
            <div className="h-32 bg-surface rounded-lg"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-20 bg-surface rounded-lg"></div>
              <div className="h-20 bg-surface rounded-lg"></div>
            </div>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-40 bg-surface rounded-lg"></div>
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="p-4 space-y-6">
        {/* Welcome Section */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-white">
            Welcome to <span className="text-accent">CryptoBetr</span>
          </h1>
          <p className="text-muted-foreground">
            Bet on sports with crypto. Fast, secure, and rewarding.
          </p>
        </div>

        {/* Balance & Quick Stats */}
        <Card className="bg-gradient-to-r from-accent/20 to-primary/20 border-accent/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available Balance</p>
                <p className="text-2xl font-bold text-accent">{formatCurrency(balance)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Active Bets</p>
                <p className="text-xl font-semibold text-white">3</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="hover:bg-surface/80 transition-colors duration-200">
            <CardContent className="p-4 text-center">
              <Zap className="h-8 w-8 text-accent mx-auto mb-2" />
              <h3 className="font-semibold text-white mb-1">Quick Bet</h3>
              <p className="text-xs text-muted-foreground">Place instant bets</p>
            </CardContent>
          </Card>
          
          <Card className="hover:bg-surface/80 transition-colors duration-200">
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-success mx-auto mb-2" />
              <h3 className="font-semibold text-white mb-1">AI Predictions</h3>
              <p className="text-xs text-muted-foreground">Smart insights</p>
            </CardContent>
          </Card>
        </div>

        {/* Featured Events */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-accent" />
              Trending Events
            </h2>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>

          <div className="space-y-3">
            {events.slice(0, 5).map((event) => (
              <EventCard
                key={event.eventId}
                event={event}
                onBet={handleBet}
              />
            ))}
          </div>
        </div>

        {/* Promotional Banner */}
        <Card className="bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <DollarSign className="h-8 w-8 text-accent" />
              <div>
                <h3 className="font-semibold text-white">New User Bonus</h3>
                <p className="text-sm text-muted-foreground">
                  Get 50% bonus on your first deposit up to $100
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bet Slip Modal */}
      <BetSlip
        event={selectedBet?.event || null}
        selection={selectedBet?.selection || ''}
        odds={selectedBet?.odds || 0}
        onClose={() => setSelectedBet(null)}
        onPlaceBet={handlePlaceBet}
        isOpen={!!selectedBet}
      />
    </AppShell>
  );
}
