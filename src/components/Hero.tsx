import React from 'react';
import { Sparkles, Zap, Shield, Gift } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative text-center mb-12 lg:mb-16 animate-fade-in">
      {/* Decorative Elements */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-primary/20 via-secondary/10 to-transparent blur-3xl pointer-events-none" />
      
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 glass-light rounded-full mb-6">
        <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
        <span className="text-sm font-medium text-text-secondary">Live on Neura Testnet</span>
      </div>

      {/* Title */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
        <span className="gradient-text">Mint Your Message</span>
        <br />
        <span className="text-text">as an NFT</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-8">
        Create unique NFTs with custom messages, beautiful styles, and share them as gifts on the Neura blockchain.
      </p>

      {/* Features */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
        <FeatureCard
          icon={<Sparkles className="w-5 h-5" />}
          title="Custom Messages"
          description="Write your own text"
          color="primary"
        />
        <FeatureCard
          icon={<Zap className="w-5 h-5" />}
          title="Instant Mint"
          description="Fast blockchain transactions"
          color="secondary"
        />
        <FeatureCard
          icon={<Shield className="w-5 h-5" />}
          title="ERC-721 Standard"
          description="Fully compatible NFTs"
          color="accent"
        />
        <FeatureCard
          icon={<Gift className="w-5 h-5" />}
          title="Gift Feature"
          description="Send NFTs to friends"
          color="success"
        />
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: 'primary' | 'secondary' | 'accent' | 'success';
}

function FeatureCard({ icon, title, description, color }: FeatureCardProps) {
  const colorClasses = {
    primary: 'from-primary/20 to-primary/5 text-primary',
    secondary: 'from-secondary/20 to-secondary/5 text-secondary',
    accent: 'from-accent/20 to-accent/5 text-accent',
    success: 'from-success/20 to-success/5 text-success',
  };

  return (
    <div className="glass-light rounded-xl p-4 hover:bg-surface-light/50 transition-all duration-300 group">
      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="font-semibold text-sm mb-1">{title}</h3>
      <p className="text-xs text-text-secondary">{description}</p>
    </div>
  );
}
