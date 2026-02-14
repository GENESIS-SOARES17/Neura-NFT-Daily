import React from 'react';
import { Wallet, ChevronDown, ExternalLink, Zap, Copy, Check } from 'lucide-react';
import { useWallet } from '../hooks/useWallet';
import { NEURA_TESTNET } from '../constants/network';

export function Header() {
  const { address, balance, isConnected, isLoading, isCorrectNetwork, connect, disconnect, switchToNeuraNetwork } = useWallet();
  const [copied, setCopied] = React.useState(false);
  const [showDropdown, setShowDropdown] = React.useState(false);

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  const formatBalance = (bal: string) => parseFloat(bal).toFixed(4);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center neon-glow">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-background animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-display font-bold gradient-text">Neura NFT</h1>
              <p className="text-xs text-text-secondary">Mint Your Message</p>
            </div>
          </div>

          {/* Network Status & Wallet */}
          <div className="flex items-center gap-3">
            {/* Network Badge */}
            {isConnected && (
              <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-sm ${
                isCorrectNetwork 
                  ? 'bg-success/20 text-success border border-success/30' 
                  : 'bg-warning/20 text-warning border border-warning/30 cursor-pointer hover:bg-warning/30 transition-colors'
              }`}
              onClick={!isCorrectNetwork ? switchToNeuraNetwork : undefined}
              >
                <div className={`w-2 h-2 rounded-full ${isCorrectNetwork ? 'bg-success' : 'bg-warning'} animate-pulse`} />
                <span className="font-medium">{isCorrectNetwork ? 'Neura Testnet' : 'Wrong Network'}</span>
              </div>
            )}

            {/* Wallet Button */}
            {!isConnected ? (
              <button
                onClick={connect}
                disabled={isLoading}
                className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-primary to-secondary rounded-xl font-semibold text-white hover:opacity-90 transition-all duration-300 hover:scale-105 neon-glow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">{isLoading ? 'Connecting...' : 'Connect Wallet'}</span>
                <span className="sm:hidden">{isLoading ? '...' : 'Connect'}</span>
              </button>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 glass-light rounded-xl hover:bg-surface-light/70 transition-all duration-300 border border-border/50"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="text-sm font-bold">{address?.slice(2, 4).toUpperCase()}</span>
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-semibold text-text">{formatAddress(address!)}</p>
                    <p className="text-xs text-text-secondary">{formatBalance(balance)} {NEURA_TESTNET.symbol}</p>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-text-secondary transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown */}
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-64 glass rounded-xl border border-border/50 shadow-2xl animate-slide-down overflow-hidden">
                    <div className="p-4 border-b border-border/50">
                      <p className="text-xs text-text-secondary mb-1">Connected Wallet</p>
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-sm">{formatAddress(address!)}</p>
                        <button
                          onClick={copyAddress}
                          className="p-1.5 hover:bg-surface-light rounded-lg transition-colors"
                        >
                          {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-text-secondary" />}
                        </button>
                      </div>
                    </div>
                    <div className="p-4 border-b border-border/50">
                      <p className="text-xs text-text-secondary mb-1">Balance</p>
                      <p className="text-lg font-bold">{formatBalance(balance)} <span className="text-primary">{NEURA_TESTNET.symbol}</span></p>
                    </div>
                    <div className="p-2">
                      <a
                        href={`${NEURA_TESTNET.blockExplorer}/address/${address}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-text-secondary hover:text-text hover:bg-surface-light rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View on Explorer
                      </a>
                      <button
                        onClick={() => {
                          disconnect();
                          setShowDropdown(false);
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-error hover:bg-error/10 rounded-lg transition-colors"
                      >
                        <Wallet className="w-4 h-4" />
                        Disconnect
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
