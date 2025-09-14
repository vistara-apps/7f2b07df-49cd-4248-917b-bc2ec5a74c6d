export const SUPPORTED_ASSETS = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    decimals: 18,
    icon: '⟠',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    icon: '💵',
  },
  {
    symbol: 'WETH',
    name: 'Wrapped Ethereum',
    decimals: 18,
    icon: '⟠',
  },
] as const;

export const SPORTS_CATEGORIES = [
  { id: 'football', name: 'Football', icon: '🏈' },
  { id: 'basketball', name: 'Basketball', icon: '🏀' },
  { id: 'baseball', name: 'Baseball', icon: '⚾' },
  { id: 'soccer', name: 'Soccer', icon: '⚽' },
  { id: 'tennis', name: 'Tennis', icon: '🎾' },
  { id: 'hockey', name: 'Hockey', icon: '🏒' },
] as const;

export const BET_AMOUNTS = [10, 25, 50, 100, 250, 500] as const;

export const TRANSACTION_FEES = {
  deposit: 0.001, // 0.1%
  withdrawal: 0.002, // 0.2%
  bet: 0.005, // 0.5%
} as const;

export const API_ENDPOINTS = {
  sports: '/api/sports',
  bets: '/api/bets',
  wallet: '/api/wallet',
  predictions: '/api/predictions',
} as const;
