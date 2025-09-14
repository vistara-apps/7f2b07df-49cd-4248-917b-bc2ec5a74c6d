export interface User {
  userId: string;
  walletAddress: string;
  betHistory: Bet[];
  tokenHoldings: TokenAllocation[];
  balance: number;
  displayName?: string;
  avatar?: string;
}

export interface Bet {
  betId: string;
  userId: string;
  event: SportEvent;
  selection: string;
  stake: number;
  odds: number;
  status: 'pending' | 'won' | 'lost' | 'cancelled';
  payout?: number;
  transactionHash?: string;
  createdAt: Date;
  settledAt?: Date;
}

export interface SportEvent {
  eventId: string;
  sport: string;
  homeTeam: string;
  awayTeam: string;
  startTime: Date;
  status: 'upcoming' | 'live' | 'finished';
  homeOdds: number;
  awayOdds: number;
  drawOdds?: number;
  homeScore?: number;
  awayScore?: number;
}

export interface TokenOutcome {
  tokenId: string;
  eventId: string;
  outcome: string;
  currentOdds: number;
  marketCap: number;
  price: number;
  volume24h: number;
}

export interface TokenAllocation {
  tokenId: string;
  userId: string;
  amount: number;
  averagePrice: number;
  currentValue: number;
}

export interface PredictionInsight {
  eventId: string;
  prediction: string;
  confidence: number;
  reasoning: string;
  suggestedBet?: {
    selection: string;
    stake: number;
    expectedValue: number;
  };
}

export interface WalletBalance {
  asset: string;
  balance: number;
  usdValue: number;
  symbol: string;
}

export interface Transaction {
  hash: string;
  type: 'deposit' | 'withdrawal' | 'bet' | 'payout';
  amount: number;
  asset: string;
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: Date;
}
