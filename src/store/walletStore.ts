import { create } from 'zustand';
import { WalletState, MintedNFT } from '../types';
import { NEURA_TESTNET } from '../constants/network';

interface WalletStore extends WalletState {
  mintedNFTs: MintedNFT[];
  isLoading: boolean;
  error: string | null;
  setAddress: (address: string | null) => void;
  setChainId: (chainId: number | null) => void;
  setBalance: (balance: string) => void;
  setIsConnected: (isConnected: boolean) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  addMintedNFT: (nft: MintedNFT) => void;
  removeMintedNFT: (tokenId: number) => void;
  updateNFTOwner: (tokenId: number, newOwner: string) => void;
  reset: () => void;
}

const initialState: WalletState & { mintedNFTs: MintedNFT[]; isLoading: boolean; error: string | null } = {
  address: null,
  chainId: null,
  isConnected: false,
  balance: '0',
  mintedNFTs: [],
  isLoading: false,
  error: null,
};

export const useWalletStore = create<WalletStore>((set) => ({
  ...initialState,
  setAddress: (address) => set({ address }),
  setChainId: (chainId) => set({ chainId }),
  setBalance: (balance) => set({ balance }),
  setIsConnected: (isConnected) => set({ isConnected }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  addMintedNFT: (nft) => set((state) => ({ mintedNFTs: [...state.mintedNFTs, nft] })),
  removeMintedNFT: (tokenId) => set((state) => ({ 
    mintedNFTs: state.mintedNFTs.filter((nft) => nft.tokenId !== tokenId) 
  })),
  updateNFTOwner: (tokenId, newOwner) => set((state) => ({
    mintedNFTs: state.mintedNFTs.map((nft) => 
      nft.tokenId === tokenId ? { ...nft, owner: newOwner } : nft
    ),
  })),
  reset: () => set(initialState),
}));

export const isCorrectNetwork = (chainId: number | null): boolean => {
  return chainId === NEURA_TESTNET.chainId;
};
