'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Bet, SportEvent } from '@/lib/types';
import { formatCurrency, formatOdds, formatTime, formatDate } from '@/lib/utils';
import { Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

export default function BetsPage() {
  const [activeBets, setActiveBets] = useState<Bet[]>([]);
  const [settledBets, setSettledBets] = useState<Bet[]>([]);
  const [activeTab, setActiveTab] = useState<'active' | 'settled'>('active');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading bets data
    const timer = setTimeout(() => {
      const mockEvent1: SportEvent = {
        eventId: 'event-1',
        sport: 'Football',
        homeTeam: 'Chiefs',
        awayTeam: 'Bills',
        startTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
        status: 'upcoming',
        homeOdds: 1.85,
        awayOdds: 2.15,
      };

      const mockEvent2: SportEvent = {
        eventId: 'event-2',
        sport: 'Basketball',
        homeTeam: 'Lakers',
        awayTeam: 'Warriors',
        startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: 'finished',
        homeOdds: 2.1,
        awayOdds: 1.8,
        homeScore: 108,
        awayScore: 112,
      };

      setActiveBets([
        {
          betId: 'bet-1',
          userId: 'user-1',
          event: mockEvent1,
          selection: 'Chiefs',
          stake: 50,
          odds: 1.85,
          status: 'pending',
          createdAt: new Date(Date.now() - 30 * 60 * 1000),
        },
        {
          betId: 'bet-2',
          userId: 'user-1',
          event: {
            ...mockEvent1,
            eventId: 'event-3',
            homeTeam: 'Celtics',
            awayTeam: 'Heat',
            sport: 'Basketball',
          },
          selection: 'Heat',
          stake: 25,
          odds: 2.4,
          status: 'pending',
          createdAt: new Date(Date.now() - 60 * 60 * 1000),
        },
      ]);

      setSettledBets([
        {
          betId: 'bet-3',
          userId: 'user-1',
          event: mockEvent2,
          selection: 'Warriors',
          stake: 75,
          odds: 1.8,
          status: 'won',
          payout: 135,
          createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
          settledAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        },
        {
          betId: 'bet-4',
          userId: 'user-1',
          event: {
            ...mockEvent2,
            eventId: 'event-4',
            homeTeam: 'Cowboys',
            awayTeam: 'Giants',
            sport: 'Football',
            homeScore: 21,
            awayScore: 14,
          },
          selection: 'Giants',
          stake: 40,
          odds: 2.5,
          status: 'lost',
          createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
          settledAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
        },
      ]);

      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getBetStatusIcon = (status: Bet['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-accent" />;
      case 'won':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'lost':
        return <XCircle className="h-4 w-4 text-danger" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getBetStatusColor = (status: Bet['status']) => {
    switch (status) {
      case 'pending':
        return 'text-accent';
      case 'won':
        return 'text-success';
      case 'lost':
        return 'text-danger';
      case 'cancelled':
        return 'text-muted-foreground';
    }
  };

  const renderBetCard = (bet: Bet) => (
    <Card key={bet.betId} className="hover:bg-surface/80 transition-colors duration-200">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-accent">{bet.event.sport}</span>
            {getBetStatusIcon(bet.status)}
            <span className={`text-sm font-medium capitalize ${getBetStatusColor(bet.status)}`}>
              {bet.status}
            </span>
          </div>
          <div className="text-right text-xs text-muted-foreground">
            {formatTime(bet.createdAt)} • {formatDate(bet.createdAt)}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-white text-sm">
            {bet.event.homeTeam} vs {bet.event.awayTeam}
          </h3>
          
          {bet.event.status === 'finished' && bet.event.homeScore !== undefined && bet.event.awayScore !== undefined && (
            <div className="text-sm text-muted-foreground">
              Final Score: {bet.event.homeScore} - {bet.event.awayScore}
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Selection</p>
              <p className="font-medium text-white">{bet.selection}</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-sm text-muted-foreground">Odds</p>
              <p className="font-medium text-accent">{formatOdds(bet.odds)}</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Stake</p>
              <p className="font-medium text-white">{formatCurrency(bet.stake)}</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-sm text-muted-foreground">
                {bet.status === 'pending' ? 'Potential Payout' : 'Payout'}
              </p>
              <p className={`font-medium ${bet.status === 'won' ? 'text-success' : bet.status === 'lost' ? 'text-danger' : 'text-accent'}`}>
                {formatCurrency(bet.payout || bet.stake * bet.odds)}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <AppShell title="My Bets">
        <div className="p-4 space-y-4">
          <div className="animate-pulse space-y-4">
            <div className="flex space-x-2">
              <div className="h-10 bg-surface rounded-lg flex-1"></div>
              <div className="h-10 bg-surface rounded-lg flex-1"></div>
            </div>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-32 bg-surface rounded-lg"></div>
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  const currentBets = activeTab === 'active' ? activeBets : settledBets;

  return (
    <AppShell title="My Bets">
      <div className="p-4 space-y-6">
        {/* Tab Navigation */}
        <div className="flex space-x-2">
          <Button
            variant={activeTab === 'active' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('active')}
            className="flex-1"
          >
            Active Bets ({activeBets.length})
          </Button>
          <Button
            variant={activeTab === 'settled' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('settled')}
            className="flex-1"
          >
            Settled Bets ({settledBets.length})
          </Button>
        </div>

        {/* Bets List */}
        <div className="space-y-3">
          {currentBets.length > 0 ? (
            currentBets.map(renderBetCard)
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-white mb-2">
                  No {activeTab} bets found
                </h3>
                <p className="text-muted-foreground text-sm">
                  {activeTab === 'active' 
                    ? 'Place your first bet to get started!' 
                    : 'Your settled bets will appear here.'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
