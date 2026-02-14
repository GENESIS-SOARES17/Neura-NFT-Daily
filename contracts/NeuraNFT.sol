// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title NeuraNFT
 * @dev ERC721 NFT contract for Neura Testnet
 * Allows users to mint NFTs with custom messages and styles
 */
contract NeuraNFT is ERC721, ERC721URIStorage, ERC721Enumerable, Ownable {
    using Counters for Counters.Counter;
    
    Counters.Counter private _tokenIdCounter;
    
    // Mapping from token ID to NFT metadata
    struct NFTMetadata {
        string message;
        string style;
        string imageURI;
        uint256 createdAt;
        address creator;
    }
    
    mapping(uint256 => NFTMetadata) public nftMetadata;
    
    // Events
    event NFTMinted(
        uint256 indexed tokenId,
        address indexed creator,
        string message,
        string style,
        string tokenURI
    );
    
    event NFTTransferred(
        uint256 indexed tokenId,
        address indexed from,
        address indexed to
    );
    
    constructor() ERC721("Neura Message NFT", "NMSG") Ownable(msg.sender) {}
    
    /**
     * @dev Mint a new NFT with custom message and style
     * @param to Address to mint the NFT to
     * @param message Custom message for the NFT
     * @param style Style identifier (color/flag)
     * @param imageURI IPFS URI for the NFT image
     * @param metadataURI IPFS URI for the NFT metadata
     */
    function mintNFT(
        address to,
        string memory message,
        string memory style,
        string memory imageURI,
        string memory metadataURI
    ) public returns (uint256) {
        require(bytes(message).length > 0, "Message cannot be empty");
        require(bytes(message).length <= 500, "Message too long");
        
        _tokenIdCounter.increment();
        uint256 tokenId = _tokenIdCounter.current();
        
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, metadataURI);
        
        nftMetadata[tokenId] = NFTMetadata({
            message: message,
            style: style,
            imageURI: imageURI,
            createdAt: block.timestamp,
            creator: msg.sender
        });
        
        emit NFTMinted(tokenId, msg.sender, message, style, metadataURI);
        
        return tokenId;
    }
    
    /**
     * @dev Gift an NFT to another address
     * @param tokenId Token ID to transfer
     * @param to Recipient address
     */
    function giftNFT(uint256 tokenId, address to) public {
        require(ownerOf(tokenId) == msg.sender, "Not the owner");
        require(to != address(0), "Invalid recipient");
        require(to != msg.sender, "Cannot gift to yourself");
        
        safeTransferFrom(msg.sender, to, tokenId);
        
        emit NFTTransferred(tokenId, msg.sender, to);
    }
    
    /**
     * @dev Get all tokens owned by an address
     * @param owner Address to query
     */
    function getTokensByOwner(address owner) public view returns (uint256[] memory) {
        uint256 balance = balanceOf(owner);
        uint256[] memory tokens = new uint256[](balance);
        
        for (uint256 i = 0; i < balance; i++) {
            tokens[i] = tokenOfOwnerByIndex(owner, i);
        }
        
        return tokens;
    }
    
    /**
     * @dev Get NFT metadata by token ID
     * @param tokenId Token ID to query
     */
    function getNFTMetadata(uint256 tokenId) public view returns (NFTMetadata memory) {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        return nftMetadata[tokenId];
    }
    
    /**
     * @dev Get total supply of minted NFTs
     */
    function getTotalMinted() public view returns (uint256) {
        return _tokenIdCounter.current();
    }
    
    // Required overrides
    function _update(address to, uint256 tokenId, address auth)
        internal
        override(ERC721, ERC721Enumerable)
        returns (address)
    {
        return super._update(to, tokenId, auth);
    }
    
    function _increaseBalance(address account, uint128 value)
        internal
        override(ERC721, ERC721Enumerable)
    {
        super._increaseBalance(account, value);
    }
    
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }
    
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage, ERC721Enumerable)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
