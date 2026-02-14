export interface NFTMetadata {
  tokenId: number;
  message: string;
  style: string;
  imageURI: string;
  createdAt: number;
  creator: string;
  tokenURI: string;
}

export interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  balance: string;
}

export interface NFTStyle {
  id: string;
  name: string;
  type: 'color' | 'flag';
  value: string;
  preview: string;
}

export interface Flag {
  code: string;
  name: string;
  region: 'north-america' | 'south-america' | 'europe';
  colors: string[];
}

export interface MintedNFT {
  tokenId: number;
  message: string;
  style: NFTStyle;
  imageData: string | null;
  transactionHash: string;
  timestamp: number;
  owner: string;
}
