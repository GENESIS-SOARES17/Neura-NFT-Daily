import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Gift, 
  ExternalLink, 
  Copy, 
  Check,
  X,
  Send,
  Loader2
} from 'lucide-react';
import { useNFT } from '../hooks/useNFT';
import { useWallet } from '../hooks/useWallet';
import { MintedNFT } from '../types';
import { NEURA_TESTNET } from '../constants/network';
import { ethers } from 'ethers';
import toast from 'react-hot-toast';

export function MyNFTs() {
  const { isConnected } = useWallet();
  const { mintedNFTs, transferNFT, isTransferring } = useNFT();
  const [selectedNFT, setSelectedNFT] = useState<MintedNFT | null>(null);
  const [recipientAddress, setRecipientAddress] = useState('');
  const [showTransferModal, setShowTransferModal] = useState(false);

  const handleTransfer = async () => {
    if (!selectedNFT) return;
    
    if (!recipientAddress.trim()) {
      toast.error('Please enter a recipient address');
      return;
    }

    if (!ethers.isAddress(recipientAddress)) {
      toast.error('Invalid Ethereum address');
      return;
    }

    const success = await transferNFT(selectedNFT.tokenId, recipientAddress);
    if (success) {
      setShowTransferModal(false);
      setSelectedNFT(null);
      setRecipientAddress('');
    }
  };

  const openTransferModal = (nft: MintedNFT) => {
    setSelectedNFT(nft);
    setShowTransferModal(true);
  };

  const closeTransferModal = () => {
    setShowTransferModal(false);
    setSelectedNFT(null);
    setRecipientAddress('');
  };

  if (!isConnected) {
    return (
      <div className="glass rounded-2xl p-8 text-center animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <ImageIcon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-display font-semibold text-xl mb-2">My NFTs</h3>
        <p className="text-text-secondary">Connect your wallet to view your NFTs</p>
      </div>
    );
  }

  if (mintedNFTs.length === 0) {
    return (
      <div className="glass rounded-2xl p-8 text-center animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <ImageIcon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-display font-semibold text-xl mb-2">No NFTs Yet</h3>
        <p className="text-text-secondary">Mint your first NFT to see it here!</p>
      </div>
    );
  }

  return (
    <>
      <div className="glass rounded-2xl p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg">My NFTs</h3>
              <p className="text-sm text-text-secondary">{mintedNFTs.length} NFT{mintedNFTs.length !== 1 ? 's' : ''} minted</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mintedNFTs.map((nft) => (
            <NFTCard 
              key={nft.tokenId} 
              nft={nft} 
              onTransfer={() => openTransferModal(nft)} 
            />
          ))}
        </div>
      </div>

      {/* Transfer Modal */}
      {showTransferModal && selectedNFT && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass rounded-2xl p-6 w-full max-w-md animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                  <Gift className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">Send as Gift</h3>
                  <p className="text-sm text-text-secondary">Transfer NFT #{selectedNFT.tokenId}</p>
                </div>
              </div>
              <button
                onClick={closeTransferModal}
                className="p-2 hover:bg-surface-light rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>

            {/* NFT Preview */}
            <div className="mb-6 p-4 bg-surface-light/30 rounded-xl">
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-xl flex-shrink-0"
                  style={{ background: selectedNFT.style.preview }}
                />
                <div className="min-w-0">
                  <p className="font-medium truncate">{selectedNFT.message.slice(0, 30)}...</p>
                  <p className="text-sm text-text-secondary">{selectedNFT.style.name}</p>
                </div>
              </div>
            </div>

            {/* Recipient Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Recipient Address</label>
              <input
                type="text"
                value={recipientAddress}
                onChange={(e) => setRecipientAddress(e.target.value)}
                placeholder="0x..."
                className="w-full px-4 py-3 bg-surface-light/50 border border-border/50 rounded-xl text-text placeholder-text-secondary/50 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-mono text-sm"
              />
              <p className="text-xs text-text-secondary mt-2">
                Enter the wallet address of the person you want to gift this NFT to
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={closeTransferModal}
                className="flex-1 px-4 py-3 bg-surface-light/50 rounded-xl font-medium hover:bg-surface-light transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleTransfer}
                disabled={isTransferring || !recipientAddress.trim()}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-accent to-primary rounded-xl font-medium text-white hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isTransferring ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Gift
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface NFTCardProps {
  nft: MintedNFT;
  onTransfer: () => void;
}

function NFTCard({ nft, onTransfer }: NFTCardProps) {
  const [copied, setCopied] = useState(false);

  const copyTxHash = () => {
    navigator.clipboard.writeText(nft.transactionHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative bg-surface-light/30 rounded-xl overflow-hidden hover:bg-surface-light/50 transition-all duration-300">
      {/* NFT Image */}
      <div
        className="aspect-square relative"
        style={{ background: nft.style.preview }}
      >
        {nft.imageData && (
          <img
            src={nft.imageData}
            alt={`NFT #${nft.tokenId}`}
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Message Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="text-white text-sm font-medium line-clamp-2">
            {nft.message}
          </p>
        </div>

        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            onClick={onTransfer}
            className="p-3 bg-accent rounded-xl text-white hover:bg-accent/80 transition-colors"
            title="Send as Gift"
          >
            <Gift className="w-5 h-5" />
          </button>
          <a
            href={`${NEURA_TESTNET.blockExplorer}/tx/${nft.transactionHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-primary rounded-xl text-white hover:bg-primary/80 transition-colors"
            title="View on Explorer"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* NFT Info */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary">#{nft.tokenId}</span>
          <span className="text-xs text-text-secondary">{nft.style.name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-secondary font-mono">
            {nft.transactionHash.slice(0, 8)}...
          </span>
          <button
            onClick={copyTxHash}
            className="p-1 hover:bg-surface-light rounded transition-colors"
          >
            {copied ? (
              <Check className="w-3 h-3 text-success" />
            ) : (
              <Copy className="w-3 h-3 text-text-secondary" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
