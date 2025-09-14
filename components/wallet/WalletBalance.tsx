'use client';

import { WalletBalance as WalletBalanceType } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatCurrency, formatCrypto } from '@/lib/utils';
import { ArrowDownLeft, ArrowUpRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

interface WalletBalanceProps {
  balances: WalletBalanceType[];
  totalUsdValue: number;
  onDeposit: () => void;
  onWithdraw: () => void;
}

export function WalletBalance({ balances, totalUsdValue, onDeposit, onWithdraw }: WalletBalanceProps) {
  const [showBalances, setShowBalances] = useState(true);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Wallet Balance</CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowBalances(!showBalances)}
          className="p-2"
        >
          {showBalances ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Total Balance */}
        <div className="text-center py-4">
          <p className="text-sm text-muted-foreground mb-1">Total Balance</p>
          <p className="text-3xl font-bold text-white">
            {showBalances ? formatCurrency(totalUsdValue) : '••••••'}
          </p>
        </div>

        {/* Asset Balances */}
        <div className="space-y-3">
          {balances.map((balance) => (
            <div key={balance.asset} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold">{balance.symbol}</span>
                </div>
                <div>
                  <p className="font-medium text-white">{balance.asset}</p>
                  <p className="text-xs text-muted-foreground">
                    {showBalances ? formatCurrency(balance.usdValue) : '••••'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-white">
                  {showBalances ? formatCrypto(balance.balance, balance.symbol) : '••••••'}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-4">
          <Button onClick={onDeposit} className="flex items-center justify-center space-x-2">
            <ArrowDownLeft className="h-4 w-4" />
            <span>Deposit</span>
          </Button>
          <Button onClick={onWithdraw} variant="outline" className="flex items-center justify-center space-x-2">
            <ArrowUpRight className="h-4 w-4" />
            <span>Withdraw</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
