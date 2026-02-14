import { useCallback, useState } from 'react';
import { ethers } from 'ethers';
import { useWallet } from './useWallet';
import { useWalletStore } from '../store/walletStore';
import { NFTStyle, MintedNFT } from '../types';
import { NEURA_TESTNET } from '../constants/network';
import toast from 'react-hot-toast';

export function useNFT() {
  const { address, getProvider, isCorrectNetwork } = useWallet();
  const { addMintedNFT, mintedNFTs, updateNFTOwner } = useWalletStore();
  const [isMinting, setIsMinting] = useState(false);
  const [isTransferring, setIsTransferring] = useState(false);

  // Generate mock IPFS URI (in production, this would upload to IPFS)
  const generateMockIPFSUri = useCallback((data: object): string => {
    const hash = btoa(JSON.stringify(data)).slice(0, 46);
    return `ipfs://Qm${hash}`;
  }, []);

  // Mock mint function (simulates blockchain interaction)
  const mintNFT = useCallback(async (
    message: string,
    style: NFTStyle,
    imageData: string | null
  ): Promise<MintedNFT | null> => {
    if (!address) {
      toast.error('Please connect your wallet first');
      return null;
    }

    if (!isCorrectNetwork) {
      toast.error('Please switch to Neura Testnet');
      return null;
    }

    // Sanitize message
    const sanitizedMessage = message.trim().slice(0, 500);
    if (!sanitizedMessage) {
      toast.error('Please enter a message');
      return null;
    }

    setIsMinting(true);
    const toastId = toast.loading('Preparing your NFT...');

    try {
      // Simulate metadata creation
      const metadata = {
        name: `Neura Message #${Date.now()}`,
        description: sanitizedMessage,
        image: imageData || generateMockIPFSUri({ style }),
        attributes: [
          { trait_type: 'Style', value: style.name },
          { trait_type: 'Type', value: style.type },
          { trait_type: 'Creator', value: address },
          { trait_type: 'Created', value: new Date().toISOString() },
        ],
      };

      toast.loading('Uploading to IPFS...', { id: toastId });
      
      // Simulate IPFS upload delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const metadataURI = generateMockIPFSUri(metadata);
      const imageURI = imageData || generateMockIPFSUri({ style, timestamp: Date.now() });

      toast.loading('Waiting for wallet confirmation...', { id: toastId });

      // Simulate transaction
      const provider = getProvider();
      if (!provider) {
        throw new Error('Provider not available');
      }

      // In production, this would be a real contract call
      // const signer = await provider.getSigner();
      // const contract = new ethers.Contract(NFT_CONTRACT_ADDRESS, NFT_CONTRACT_ABI, signer);
      // const tx = await contract.mintNFT(address, sanitizedMessage, style.id, imageURI, metadataURI);
      // const receipt = await tx.wait();

      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate mock transaction hash
      const mockTxHash = '0x' + Array.from({ length: 64 }, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('');

      // Generate mock token ID
      const mockTokenId = Math.floor(Math.random() * 1000000) + 1;

      const mintedNFT: MintedNFT = {
        tokenId: mockTokenId,
        message: sanitizedMessage,
        style,
        imageData,
        transactionHash: mockTxHash,
        timestamp: Date.now(),
        owner: address,
      };

      addMintedNFT(mintedNFT);

      toast.success(
        <div className="flex flex-col gap-1">
          <span className="font-semibold">NFT Minted Successfully!</span>
          <a 
            href={`${NEURA_TESTNET.blockExplorer}/tx/${mockTxHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline"
          >
            View on Explorer →
          </a>
        </div>,
        { id: toastId, duration: 5000 }
      );

      return mintedNFT;
    } catch (err) {
      console.error('Minting error:', err);
      toast.error('Failed to mint NFT. Please try again.', { id: toastId });
      return null;
    } finally {
      setIsMinting(false);
    }
  }, [address, isCorrectNetwork, getProvider, generateMockIPFSUri, addMintedNFT]);

  // Transfer NFT as gift
  const transferNFT = useCallback(async (
    tokenId: number,
    toAddress: string
  ): Promise<boolean> => {
    if (!address) {
      toast.error('Please connect your wallet first');
      return false;
    }

    if (!isCorrectNetwork) {
      toast.error('Please switch to Neura Testnet');
      return false;
    }

    // Validate recipient address
    if (!ethers.isAddress(toAddress)) {
      toast.error('Invalid recipient address');
      return false;
    }

    if (toAddress.toLowerCase() === address.toLowerCase()) {
      toast.error('Cannot transfer to yourself');
      return false;
    }

    setIsTransferring(true);
    const toastId = toast.loading('Preparing transfer...');

    try {
      toast.loading('Waiting for wallet confirmation...', { id: toastId });

      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate mock transaction hash
      const mockTxHash = '0x' + Array.from({ length: 64 }, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('');

      updateNFTOwner(tokenId, toAddress);

      toast.success(
        <div className="flex flex-col gap-1">
          <span className="font-semibold">NFT Transferred Successfully!</span>
          <span className="text-sm text-text-secondary">
            Sent to: {toAddress.slice(0, 6)}...{toAddress.slice(-4)}
          </span>
          <a 
            href={`${NEURA_TESTNET.blockExplorer}/tx/${mockTxHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline"
          >
            View on Explorer →
          </a>
        </div>,
        { id: toastId, duration: 5000 }
      );

      return true;
    } catch (err) {
      console.error('Transfer error:', err);
      toast.error('Failed to transfer NFT. Please try again.', { id: toastId });
      return false;
    } finally {
      setIsTransferring(false);
    }
  }, [address, isCorrectNetwork, updateNFTOwner]);

  return {
    mintNFT,
    transferNFT,
    isMinting,
    isTransferring,
    mintedNFTs: mintedNFTs.filter(nft => nft.owner.toLowerCase() === address?.toLowerCase()),
  };
}
