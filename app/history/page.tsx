'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Transaction } from '@/lib/types';
import { formatCurrency, formatCrypto, truncateAddress } from '@/lib/utils';
import { ArrowDownLeft, ArrowUpRight, Clock, CheckCircle, XCircle, Filter } from 'lucide-react';

export default function HistoryPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<'all' | 'deposits' | 'withdrawals' | 'bets'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading transaction history
    const timer = setTimeout(() => {
      setTransactions([
        {
          hash: '0x1234567890abcdef1234567890abcdef12345678',
          type: 'deposit',
          amount: 1000,
          asset: 'USDC',
          status: 'confirmed',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        },
        {
          hash: '0x2345678901bcdef12345678901bcdef123456789',
          type: 'bet',
          amount: 50,
          asset: 'USDC',
          status: 'confirmed',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        },
        {
          hash: '0x3456789012cdef123456789012cdef1234567890',
          type: 'payout',
          amount: 125,
          asset: 'USDC',
          status: 'confirmed',
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        },
        {
          hash: '0x4567890123def1234567890123def12345678901',
          type: 'withdrawal',
          amount: 0.5,
          asset: 'ETH',
          status: 'pending',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
        },
        {
          hash: '0x567890124ef1234567890124ef123456789012',
          type: 'deposit',
          amount: 2.0,
          asset: 'ETH',
          status: 'confirmed',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        },
        {
          hash: '0x67890125f1234567890125f1234567890123',
          type: 'bet',
          amount: 75,
          asset: 'USDC',
          status: 'confirmed',
          timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        },
        {
          hash: '0x7890126f1234567890126f12345678901234',
          type: 'withdrawal',
          amount: 200,
          asset: 'USDC',
          status: 'failed',
          timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
        },
      ]);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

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

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'confirmed':
        return 'text-success';
      case 'pending':
        return 'text-accent';
      case 'failed':
        return 'text-danger';
    }
  };

  const filteredTransactions = transactions.filter(tx => {
    if (filter === 'all') return true;
    if (filter === 'deposits') return tx.type === 'deposit';
    if (filter === 'withdrawals') return tx.type === 'withdrawal';
    if (filter === 'bets') return tx.type === 'bet' || tx.type === 'payout';
    return true;
  });

  if (loading) {
    return (
      <AppShell title="Transaction History">
        <div className="p-4 space-y-4">
          <div className="animate-pulse space-y-4">
            <div className="flex space-x-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-10 bg-surface rounded-lg flex-1"></div>
              ))}
            </div>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-20 bg-surface rounded-lg"></div>
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Transaction History">
      <div className="p-4 space-y-6">
        {/* Filter Buttons */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
            className="whitespace-nowrap"
          >
            All
          </Button>
          <Button
            variant={filter === 'deposits' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('deposits')}
            className="whitespace-nowrap"
          >
            Deposits
          </Button>
          <Button
            variant={filter === 'withdrawals' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('withdrawals')}
            className="whitespace-nowrap"
          >
            Withdrawals
          </Button>
          <Button
            variant={filter === 'bets' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('bets')}
            className="whitespace-nowrap"
          >
            Bets
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Total Deposited</p>
              <p className="text-lg font-bold text-success">$6,000.00</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Total Withdrawn</p>
              <p className="text-lg font-bold text-danger">$1,200.00</p>
            </CardContent>
          </Card>
        </div>

        {/* Transactions List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Transactions ({filteredTransactions.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => (
                  <div key={tx.hash} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg hover:bg-surface/70 transition-colors duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        {getTransactionIcon(tx.type)}
                        {getStatusIcon(tx.status)}
                      </div>
                      <div>
                        <p className="font-medium text-white capitalize">{tx.type}</p>
                        <p className="text-xs text-muted-foreground">
                          {truncateAddress(tx.hash)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {tx.timestamp.toLocaleString()}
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
                      <p className={`text-xs capitalize ${getStatusColor(tx.status)}`}>
                        {tx.status}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-white mb-2">No transactions found</h3>
                  <p className="text-muted-foreground text-sm">
                    No transactions match the selected filter.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
