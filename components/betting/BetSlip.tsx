'use client';

import { useState } from 'react';
import { SportEvent } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatOdds, calculatePayout, formatCurrency } from '@/lib/utils';
import { X, DollarSign } from 'lucide-react';
import { BET_AMOUNTS } from '@/lib/constants';

interface BetSlipProps {
  event: SportEvent | null;
  selection: string;
  odds: number;
  onClose: () => void;
  onPlaceBet: (stake: number) => void;
  isOpen: boolean;
}

export function BetSlip({ event, selection, odds, onClose, onPlaceBet, isOpen }: BetSlipProps) {
  const [stake, setStake] = useState<number>(25);
  const [customStake, setCustomStake] = useState<string>('');
  const [isPlacing, setIsPlacing] = useState(false);

  if (!isOpen || !event) return null;

  const potentialPayout = calculatePayout(stake, odds);
  const profit = potentialPayout - stake;

  const handlePlaceBet = async () => {
    setIsPlacing(true);
    try {
      await onPlaceBet(stake);
      onClose();
    } catch (error) {
      console.error('Failed to place bet:', error);
    } finally {
      setIsPlacing(false);
    }
  };

  const handleQuickAmount = (amount: number) => {
    setStake(amount);
    setCustomStake('');
  };

  const handleCustomStakeChange = (value: string) => {
    setCustomStake(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      setStake(numValue);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end">
      <div className="w-full bg-background rounded-t-xl animate-slide-up">
        <Card className="border-0 rounded-t-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Place Bet</CardTitle>
            <Button variant="outline" size="sm" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Bet Details */}
            <div className="bg-surface/50 rounded-lg p-3 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Event</span>
                <span className="text-sm font-medium">{event.homeTeam} vs {event.awayTeam}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Selection</span>
                <span className="text-sm font-medium text-accent">{selection}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Odds</span>
                <span className="text-sm font-semibold text-accent">{formatOdds(odds)}</span>
              </div>
            </div>

            {/* Stake Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-white">Stake Amount</label>
              
              {/* Quick Amounts */}
              <div className="grid grid-cols-3 gap-2">
                {BET_AMOUNTS.map((amount) => (
                  <Button
                    key={amount}
                    variant={stake === amount ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => handleQuickAmount(amount)}
                    className="text-sm"
                  >
                    ${amount}
                  </Button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="Custom amount"
                  value={customStake}
                  onChange={(e) => handleCustomStakeChange(e.target.value)}
                  className="pl-10"
                  min="1"
                  step="0.01"
                />
              </div>
            </div>

            {/* Payout Summary */}
            <div className="bg-accent/10 rounded-lg p-3 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Stake</span>
                <span className="text-sm font-medium">{formatCurrency(stake)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Potential Profit</span>
                <span className="text-sm font-medium text-success">{formatCurrency(profit)}</span>
              </div>
              <div className="flex justify-between items-center border-t border-border pt-2">
                <span className="font-medium">Total Payout</span>
                <span className="font-bold text-accent">{formatCurrency(potentialPayout)}</span>
              </div>
            </div>

            {/* Place Bet Button */}
            <Button
              onClick={handlePlaceBet}
              loading={isPlacing}
              className="w-full"
              size="lg"
            >
              {isPlacing ? 'Placing Bet...' : `Place Bet - ${formatCurrency(stake)}`}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
