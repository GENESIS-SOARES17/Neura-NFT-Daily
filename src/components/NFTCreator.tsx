import React, { useState, useRef, useCallback } from 'react';
import { 
  Sparkles, 
  Flag, 
  Upload, 
  X, 
  Palette, 
  RefreshCw,
  Image as ImageIcon,
  Type,
  Wand2
} from 'lucide-react';
import { NFTStyle } from '../types';
import { FLAGS, REGIONS } from '../constants/flags';
import { RANDOM_COLORS, generateTrulyRandomColors } from '../constants/colors';
import { NFTPreview } from './NFTPreview';
import { useWallet } from '../hooks/useWallet';
import { useNFT } from '../hooks/useNFT';
import toast from 'react-hot-toast';

type StyleTab = 'colors' | 'flags';
type FlagRegion = 'north-america' | 'south-america' | 'europe';

export function NFTCreator() {
  const { isConnected, isCorrectNetwork } = useWallet();
  const { mintNFT, isMinting } = useNFT();
  
  const [message, setMessage] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<NFTStyle | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [styleTab, setStyleTab] = useState<StyleTab>('colors');
  const [selectedRegion, setSelectedRegion] = useState<FlagRegion>('europe');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!['image/png', 'image/jpeg', 'image/svg+xml'].includes(file.type)) {
        toast.error('Please upload PNG, JPG, or SVG files only');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const removeImage = useCallback(() => {
    setUploadedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const selectRandomColor = useCallback(() => {
    const randomGradient = generateTrulyRandomColors();
    setSelectedStyle({
      id: `random-${Date.now()}`,
      name: randomGradient.name,
      type: 'color',
      value: `linear-gradient(135deg, ${randomGradient.colors[0]}, ${randomGradient.colors[1]})`,
      preview: `linear-gradient(135deg, ${randomGradient.colors[0]}, ${randomGradient.colors[1]})`,
    });
  }, []);

  const selectPresetColor = useCallback((color: typeof RANDOM_COLORS[0]) => {
    setSelectedStyle({
      id: `color-${color.name.toLowerCase().replace(/\s/g, '-')}`,
      name: color.name,
      type: 'color',
      value: `linear-gradient(135deg, ${color.colors[0]}, ${color.colors[1]})`,
      preview: `linear-gradient(135deg, ${color.colors[0]}, ${color.colors[1]})`,
    });
  }, []);

  const selectFlag = useCallback((flag: typeof FLAGS[0]) => {
    const gradient = flag.colors.length === 2
      ? `linear-gradient(135deg, ${flag.colors[0]} 50%, ${flag.colors[1]} 50%)`
      : `linear-gradient(135deg, ${flag.colors[0]} 33%, ${flag.colors[1]} 33%, ${flag.colors[1]} 66%, ${flag.colors[2]} 66%)`;
    
    setSelectedStyle({
      id: `flag-${flag.code.toLowerCase()}`,
      name: flag.name,
      type: 'flag',
      value: gradient,
      preview: gradient,
    });
  }, []);

  const handleMint = useCallback(async () => {
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }
    if (!isCorrectNetwork) {
      toast.error('Please switch to Neura Testnet');
      return;
    }
    if (!message.trim()) {
      toast.error('Please enter a message');
      return;
    }
    if (!selectedStyle) {
      toast.error('Please select a style');
      return;
    }

    await mintNFT(message, selectedStyle, uploadedImage);
  }, [isConnected, isCorrectNetwork, message, selectedStyle, uploadedImage, mintNFT]);

  const filteredFlags = FLAGS.filter(flag => flag.region === selectedRegion);

  return (
    <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
      {/* Left Column - Creator Form */}
      <div className="space-y-6">
        {/* Message Input */}
        <div className="glass rounded-2xl p-6 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <Type className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg">Your Message</h3>
              <p className="text-sm text-text-secondary">Write something meaningful</p>
            </div>
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 500))}
            placeholder="Enter your message here... This will be immortalized on the blockchain!"
            className="w-full h-32 px-4 py-3 bg-surface-light/50 border border-border/50 rounded-xl text-text placeholder-text-secondary/50 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
          />
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-text-secondary">
              {message.length}/500 characters
            </p>
            {message.length > 0 && (
              <button
                onClick={() => setMessage('')}
                className="text-xs text-text-secondary hover:text-error transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Style Selection */}
        <div className="glass rounded-2xl p-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
              <Palette className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg">Choose Style</h3>
              <p className="text-sm text-text-secondary">Select a background for your NFT</p>
            </div>
          </div>

          {/* Style Tabs */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setStyleTab('colors')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                styleTab === 'colors'
                  ? 'bg-primary text-white'
                  : 'bg-surface-light/50 text-text-secondary hover:text-text'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Colors
            </button>
            <button
              onClick={() => setStyleTab('flags')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                styleTab === 'flags'
                  ? 'bg-primary text-white'
                  : 'bg-surface-light/50 text-text-secondary hover:text-text'
              }`}
            >
              <Flag className="w-4 h-4" />
              Flags
            </button>
          </div>

          {/* Colors Tab */}
          {styleTab === 'colors' && (
            <div className="space-y-4">
              {/* Random Color Button */}
              <button
                onClick={selectRandomColor}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-xl text-primary font-medium hover:from-primary/30 hover:to-accent/30 transition-all group"
              >
                <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                Generate Random Colors
              </button>

              {/* Preset Colors Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {RANDOM_COLORS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => selectPresetColor(color)}
                    className={`aspect-square rounded-xl transition-all hover:scale-105 ${
                      selectedStyle?.name === color.name
                        ? 'ring-2 ring-primary ring-offset-2 ring-offset-background'
                        : ''
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${color.colors[0]}, ${color.colors[1]})`,
                    }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Flags Tab */}
          {styleTab === 'flags' && (
            <div className="space-y-4">
              {/* Region Selector */}
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((region) => (
                  <button
                    key={region.id}
                    onClick={() => setSelectedRegion(region.id as FlagRegion)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      selectedRegion === region.id
                        ? 'bg-secondary text-white'
                        : 'bg-surface-light/50 text-text-secondary hover:text-text'
                    }`}
                  >
                    <span>{region.icon}</span>
                    {region.name}
                  </button>
                ))}
              </div>

              {/* Flags Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-2">
                {filteredFlags.map((flag) => (
                  <button
                    key={flag.code}
                    onClick={() => selectFlag(flag)}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all hover:bg-surface-light/50 ${
                      selectedStyle?.id === `flag-${flag.code.toLowerCase()}`
                        ? 'ring-2 ring-primary bg-surface-light/50'
                        : ''
                    }`}
                  >
                    <div
                      className="w-full aspect-[3/2] rounded-lg"
                      style={{
                        background: flag.colors.length === 2
                          ? `linear-gradient(90deg, ${flag.colors[0]} 50%, ${flag.colors[1]} 50%)`
                          : `linear-gradient(90deg, ${flag.colors[0]} 33%, ${flag.colors[1]} 33%, ${flag.colors[1]} 66%, ${flag.colors[2]} 66%)`,
                      }}
                    />
                    <span className="text-xs text-text-secondary truncate w-full text-center">
                      {flag.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selected Style Display */}
          {selectedStyle && (
            <div className="mt-4 p-3 bg-surface-light/30 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg"
                  style={{ background: selectedStyle.preview }}
                />
                <div>
                  <p className="text-sm font-medium">{selectedStyle.name}</p>
                  <p className="text-xs text-text-secondary capitalize">{selectedStyle.type}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedStyle(null)}
                className="p-1.5 hover:bg-surface-light rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-text-secondary" />
              </button>
            </div>
          )}
        </div>

        {/* Image Upload */}
        <div className="glass rounded-2xl p-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg">Add Image</h3>
              <p className="text-sm text-text-secondary">Optional: Upload your own image</p>
            </div>
          </div>

          {!uploadedImage ? (
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border/50 rounded-xl cursor-pointer hover:border-primary/50 hover:bg-surface-light/30 transition-all group">
              <Upload className="w-8 h-8 text-text-secondary group-hover:text-primary transition-colors mb-2" />
              <span className="text-sm text-text-secondary group-hover:text-text transition-colors">
                Click to upload (PNG, JPG, SVG)
              </span>
              <span className="text-xs text-text-secondary/50 mt-1">Max 5MB</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/svg+xml"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          ) : (
            <div className="relative">
              <img
                src={uploadedImage}
                alt="Uploaded"
                className="w-full h-32 object-cover rounded-xl"
              />
              <button
                onClick={removeImage}
                className="absolute top-2 right-2 p-1.5 bg-error/90 rounded-lg hover:bg-error transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          )}
        </div>

        {/* Mint Button */}
        <button
          onClick={handleMint}
          disabled={!isConnected || !isCorrectNetwork || !message.trim() || !selectedStyle || isMinting}
          className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-xl font-display font-bold text-lg text-white hover:opacity-90 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 neon-glow animate-fade-in"
          style={{ animationDelay: '0.3s' }}
        >
          <Wand2 className={`w-5 h-5 ${isMinting ? 'animate-spin' : ''}`} />
          {isMinting ? 'Minting...' : 'Mint NFT'}
        </button>

        {!isConnected && (
          <p className="text-center text-sm text-text-secondary animate-fade-in">
            Connect your wallet to mint NFTs
          </p>
        )}
      </div>

      {/* Right Column - Preview */}
      <div className="lg:sticky lg:top-24 h-fit">
        <NFTPreview
          message={message}
          style={selectedStyle}
          imageData={uploadedImage}
        />
      </div>
    </div>
  );
}
