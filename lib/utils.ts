import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCrypto(amount: number, symbol: string): string {
  return `${amount.toFixed(6)} ${symbol}`;
}

export function formatOdds(odds: number): string {
  if (odds >= 2) {
    return `+${Math.round((odds - 1) * 100)}`;
  } else {
    return `-${Math.round(100 / (odds - 1))}`;
  }
}

export function calculatePayout(stake: number, odds: number): number {
  return stake * odds;
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function truncateAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function generateMockData() {
  const sports = ['Football', 'Basketball', 'Baseball', 'Soccer', 'Tennis'];
  const teams = [
    'Lakers', 'Warriors', 'Celtics', 'Heat', 'Knicks',
    'Cowboys', 'Patriots', 'Packers', 'Chiefs', 'Bills',
    'Yankees', 'Dodgers', 'Red Sox', 'Giants', 'Cubs'
  ];

  return {
    events: Array.from({ length: 10 }, (_, i) => ({
      eventId: `event-${i}`,
      sport: sports[Math.floor(Math.random() * sports.length)],
      homeTeam: teams[Math.floor(Math.random() * teams.length)],
      awayTeam: teams[Math.floor(Math.random() * teams.length)],
      startTime: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000),
      status: 'upcoming' as const,
      homeOdds: 1.5 + Math.random() * 2,
      awayOdds: 1.5 + Math.random() * 2,
      drawOdds: Math.random() > 0.5 ? 2.5 + Math.random() * 2 : undefined,
    })),
    balance: {
      ETH: 2.5,
      USDC: 1250.75,
      total: 8750.25
    }
  };
}
