export const NEURA_TESTNET = {
  chainId: 267,
  chainIdHex: '0x10B',
  name: 'Neura Testnet',
  rpcUrl: 'https://rpc.ankr.com/neura_testnet',
  symbol: 'ANKR',
  decimals: 18,
  blockExplorer: 'https://testnet.explorer.neuraprotocol.io',
};

// Mock contract address for demonstration
export const NFT_CONTRACT_ADDRESS = '0x1234567890123456789012345678901234567890';

// ABI for the NFT contract (simplified for frontend interaction)
export const NFT_CONTRACT_ABI = [
  'function mintNFT(address to, string message, string style, string imageURI, string metadataURI) returns (uint256)',
  'function giftNFT(uint256 tokenId, address to)',
  'function getTokensByOwner(address owner) view returns (uint256[])',
  'function getNFTMetadata(uint256 tokenId) view returns (tuple(string message, string style, string imageURI, uint256 createdAt, address creator))',
  'function tokenURI(uint256 tokenId) view returns (string)',
  'function ownerOf(uint256 tokenId) view returns (address)',
  'function balanceOf(address owner) view returns (uint256)',
  'function safeTransferFrom(address from, address to, uint256 tokenId)',
  'event NFTMinted(uint256 indexed tokenId, address indexed creator, string message, string style, string tokenURI)',
  'event NFTTransferred(uint256 indexed tokenId, address indexed from, address indexed to)',
];
