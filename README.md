# CryptoBetr - Base Mini App

A sports betting app built for Base that leverages crypto for seamless deposits and withdrawals.

## Features

- **Seamless Crypto Deposits & Withdrawals**: Easy deposit and withdrawal of cryptocurrencies (ETH, USDC) on Base
- **Real-time Sports Betting**: Live odds and instant bet placement
- **AI-Powered Predictions**: Data-driven insights for better betting decisions
- **Real-time Bet Tracking**: Monitor open bets and performance across different events
- **Mobile-First Design**: Optimized for mobile experience within Base App

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base Network
- **Wallet Integration**: MiniKit + OnchainKit
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` and update with your OnchainKit API key:
   ```bash
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your-api-key-here
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Base App**:
   Navigate to `http://localhost:3000` in Base App or compatible Farcaster client

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   ├── providers.tsx     # App providers
│   ├── bets/             # Betting pages
│   ├── wallet/           # Wallet pages
│   ├── history/          # Transaction history
│   └── settings/         # Settings pages
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   ├── betting/          # Betting-specific components
│   └── wallet/           # Wallet components
├── lib/                  # Utilities and types
│   ├── types.ts          # TypeScript definitions
│   ├── utils.ts          # Helper functions
│   └── constants.ts      # App constants
└── public/               # Static assets
```

## Key Components

### Betting System
- **EventCard**: Display sports events with live odds
- **BetSlip**: Interactive bet placement interface
- **Bet Tracking**: Real-time monitoring of active and settled bets

### Wallet Integration
- **WalletBalance**: Display crypto balances with privacy controls
- **DepositModal**: Seamless crypto deposit flow
- **Transaction History**: Complete transaction tracking

### Mobile-First Design
- **AppShell**: Consistent mobile layout with bottom navigation
- **Responsive Cards**: Optimized for touch interactions
- **Dark Theme**: Eye-friendly design matching Base App aesthetics

## Environment Variables

```bash
# Required
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your-onchainkit-api-key

# Optional
NEXT_PUBLIC_CHAIN_ID=8453
NEXT_PUBLIC_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_APP_NAME=CryptoBetr
NEXT_PUBLIC_APP_URL=https://cryptobetr.app
```

## Deployment

The app is optimized for deployment on Vercel or similar platforms that support Next.js 15.

1. **Build the app**:
   ```bash
   npm run build
   ```

2. **Deploy to your preferred platform**

3. **Configure your Base Mini App manifest** with the deployed URL

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
