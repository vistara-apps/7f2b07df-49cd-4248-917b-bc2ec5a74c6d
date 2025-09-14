'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { X, Copy, QrCode } from 'lucide-react';
import { SUPPORTED_ASSETS } from '@/lib/constants';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DepositModal({ isOpen, onClose }: DepositModalProps) {
  const [selectedAsset, setSelectedAsset] = useState(SUPPORTED_ASSETS[0]);
  const [copied, setCopied] = useState(false);

  // Mock deposit address - in real app, this would be generated
  const depositAddress = '0x742d35Cc6634C0532925a3b8D4C9db96590b5b8c';

  if (!isOpen) return null;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(depositAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy address:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Deposit Crypto</CardTitle>
            <Button variant="outline" size="sm" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Asset Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Select Asset</label>
              <div className="grid grid-cols-3 gap-2">
                {SUPPORTED_ASSETS.map((asset) => (
                  <Button
                    key={asset.symbol}
                    variant={selectedAsset.symbol === asset.symbol ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedAsset(asset)}
                    className="flex flex-col py-3 h-auto"
                  >
                    <span className="text-lg mb-1">{asset.icon}</span>
                    <span className="text-xs">{asset.symbol}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Deposit Address */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Deposit Address</label>
              <div className="relative">
                <Input
                  value={depositAddress}
                  readOnly
                  className="pr-10 font-mono text-xs"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyAddress}
                  className="absolute right-1 top-1 p-1.5"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
              {copied && (
                <p className="text-xs text-success">Address copied to clipboard!</p>
              )}
            </div>

            {/* QR Code Placeholder */}
            <div className="flex flex-col items-center space-y-2 py-4">
              <div className="w-32 h-32 bg-surface border-2 border-dashed border-border rounded-lg flex items-center justify-center">
                <QrCode className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-xs text-muted-foreground text-center">
                QR code for {selectedAsset.symbol} deposit address
              </p>
            </div>

            {/* Instructions */}
            <div className="bg-accent/10 rounded-lg p-3 space-y-2">
              <h4 className="font-medium text-accent">Important Instructions:</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Only send {selectedAsset.symbol} to this address</li>
                <li>• Minimum deposit: 0.001 {selectedAsset.symbol}</li>
                <li>• Deposits require 3 network confirmations</li>
                <li>• Do not send from exchange accounts</li>
              </ul>
            </div>

            <Button onClick={onClose} variant="outline" className="w-full">
              Close
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
