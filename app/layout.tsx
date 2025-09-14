import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'CryptoBetr - Bet on Sports with Crypto',
  description: 'Fast, secure, and rewarding sports betting with cryptocurrency on Base',
  keywords: ['crypto', 'betting', 'sports', 'base', 'blockchain'],
  authors: [{ name: 'CryptoBetr Team' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor: '#1a1a2e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          <div className="min-h-screen bg-background">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
