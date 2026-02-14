import React from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { NFTStyle } from '../types';

interface NFTPreviewProps {
  message: string;
  style: NFTStyle | null;
  imageData: string | null;
}

export function NFTPreview({ message, style, imageData }: NFTPreviewProps) {
  return (
    <div className="glass rounded-2xl p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <Eye className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-lg">Live Preview</h3>
          <p className="text-sm text-text-secondary">See how your NFT will look</p>
        </div>
      </div>

      {/* NFT Card Preview */}
      <div className="relative aspect-square rounded-2xl overflow-hidden gradient-border neon-glow">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background: style?.preview || 'linear-gradient(135deg, #1E293B, #0F172A)',
          }}
        />

        {/* Uploaded Image Overlay */}
        {imageData && (
          <div className="absolute inset-0">
            <img
              src={imageData}
              alt="NFT"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        )}

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {/* Decorative Elements */}
          <div className="absolute top-4 right-4">
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white/80" />
            </div>
          </div>

          {/* Message */}
          <div className="glass-light rounded-xl p-4">
            <p className="text-white font-medium text-lg leading-relaxed line-clamp-4">
              {message || 'Your message will appear here...'}
            </p>
            {style && (
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
                <div
                  className="w-4 h-4 rounded"
                  style={{ background: style.preview }}
                />
                <span className="text-xs text-white/60">{style.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-white/20 rounded-tl-2xl" />
        <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-white/20 rounded-br-2xl" />
      </div>

      {/* NFT Info */}
      <div className="mt-6 space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-secondary">Network</span>
          <span className="font-medium text-secondary">Neura Testnet</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-secondary">Standard</span>
          <span className="font-medium">ERC-721</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-secondary">Style</span>
          <span className="font-medium">{style?.name || 'Not selected'}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-secondary">Image</span>
          <span className="font-medium">{imageData ? 'Custom' : 'Generated'}</span>
        </div>
      </div>
    </div>
  );
}
