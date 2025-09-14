'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { WalletBalance } from '@/components/wallet/WalletBalance';
import { DepositModal } from '@/components/wallet/DepositModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { WalletBalance as WalletBalanceType, Transaction } from '@/lib/types';
import { formatCurrency, formatCrypto, truncateAddress } from '@/lib/utils';
import { ArrowDownLeft, ArrowUpRight, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function WalletPage() {
  const [balances, setBalances] = useState<WalletBalanceType[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading wallet data
    const timer = setTimeout(() => {
      setBalances([
        { asset: 'Ethereum', balance: 2.5, usdValue: 5000, symbol: 'ETH' },
        { asset: 'USD Coin', balance: 1250.75, usdValue: 1250.75, symbol: 'USDC' },
        { asset: 'Wrapped Ethereum', balance: 1.2, usdValue: 2400, symbol: 'WETH' },
      ]);

      setTransactions([
        {
          hash: '0x1234...5678',
          type: 'deposit',
          amount: 1000,
          asset: 'USDC',
          status: 'confirmed',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        },
        {
          hash: '0x2345...6789',
          type: 'bet',
          amount: 50,
          asset: 'USDC',
          status: 'confirmed',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        },
        {
          hash: '0x3456...7890',
          type: 'payout',
          amount: 125,
          asset: 'USDC',
          status: 'confirmed',
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        },
        {
          hash: '0x4567...8901',
          type: 'withdrawal',
          amount: 0.5,
          asset: 'ETH',
          status: 'pending',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
        },
      ]);

      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const totalUsdValue = balances.reduce((sum, balance) => sum + balance.usdValue, 0);

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft className="h-4 w-4 text-success" />;
      case 'withdrawal':
        return <ArrowUpRight className="h-4 w-4 text-danger" />;
      case 'bet':
        return <ArrowUpRight className="h-4 w-4 text-accent" />;
      case 'payout':
        return <ArrowDownLeft className="h-4 w-4 text-success" />;
    }
  };

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-accent" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-danger" />;
    }
  };

  if (loading) {
    return (
      <AppShell title="Wallet">
        <div className="p-4 space-y-4">
          <div className="animate-pulse space-y-4">
            <div className="h-48 bg-surface rounded-lg"></div>
            <div className="h-64 bg-surface rounded-lg"></div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Wallet">
      <div className="p-4 space-y-6">
        {/* Wallet Balance */}
        <WalletBalance
          balances={balances}
          totalUsdValue={totalUsdValue}
          onDeposit={() => setShowDepositModal(true)}
          onWithdraw={() => {
            // TODO: Implement withdraw modal
            console.log('Withdraw clicked');
          }}
        />

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div key={tx.hash} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      {getTransactionIcon(tx.type)}
                      {getStatusIcon(tx.status)}
                    </div>
                    <div>
                      <p className="font-medium text-white capitalize">{tx.type}</p>
                      <p className="text-xs text-muted-foreground">
                        {truncateAddress(tx.hash)} • {tx.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium ${
                      tx.type === 'deposit' || tx.type === 'payout' 
                        ? 'text-success' 
                        : 'text-white'
                    }`}>
                      {tx.type === 'deposit' || tx.type === 'payout' ? '+' : '-'}
                      {formatCrypto(tx.amount, tx.asset)}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {tx.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deposit Modal */}
      <DepositModal
        isOpen={showDepositModal}
        onClose={() => setShowDepositModal(false)}
      />
    </AppShell>
  );
}
