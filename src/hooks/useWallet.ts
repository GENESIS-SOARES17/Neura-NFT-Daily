import { useCallback, useEffect } from 'react';
import { ethers } from 'ethers';
import { useWalletStore, isCorrectNetwork } from '../store/walletStore';
import { NEURA_TESTNET } from '../constants/network';
import toast from 'react-hot-toast';

declare global {
  interface Window {
    ethereum?: {
      isMetaMask?: boolean;
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on: (event: string, callback: (...args: unknown[]) => void) => void;
      removeListener: (event: string, callback: (...args: unknown[]) => void) => void;
    };
  }
}

export function useWallet() {
  const {
    address,
    chainId,
    isConnected,
    balance,
    isLoading,
    error,
    setAddress,
    setChainId,
    setBalance,
    setIsConnected,
    setIsLoading,
    setError,
    reset,
  } = useWalletStore();

  const getProvider = useCallback(() => {
    if (typeof window !== 'undefined' && window.ethereum) {
      return new ethers.BrowserProvider(window.ethereum);
    }
    return null;
  }, []);

  const updateBalance = useCallback(async (addr: string) => {
    const provider = getProvider();
    if (provider && addr) {
      try {
        const bal = await provider.getBalance(addr);
        setBalance(ethers.formatEther(bal));
      } catch (err) {
        console.error('Error fetching balance:', err);
      }
    }
  }, [getProvider, setBalance]);

  const switchToNeuraNetwork = useCallback(async () => {
    if (!window.ethereum) {
      toast.error('Please install MetaMask!');
      return false;
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: NEURA_TESTNET.chainIdHex }],
      });
      return true;
    } catch (switchError: unknown) {
      const error = switchError as { code: number };
      if (error.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: NEURA_TESTNET.chainIdHex,
                chainName: NEURA_TESTNET.name,
                nativeCurrency: {
                  name: NEURA_TESTNET.symbol,
                  symbol: NEURA_TESTNET.symbol,
                  decimals: NEURA_TESTNET.decimals,
                },
                rpcUrls: [NEURA_TESTNET.rpcUrl],
                blockExplorerUrls: [NEURA_TESTNET.blockExplorer],
              },
            ],
          });
          return true;
        } catch (addError) {
          console.error('Error adding network:', addError);
          toast.error('Failed to add Neura Testnet');
          return false;
        }
      }
      console.error('Error switching network:', switchError);
      toast.error('Failed to switch network');
      return false;
    }
  }, []);

  const connect = useCallback(async () => {
    if (!window.ethereum) {
      toast.error('Please install MetaMask to use this dApp!');
      setError('MetaMask not installed');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      }) as string[];

      if (accounts.length > 0) {
        const addr = accounts[0];
        setAddress(addr);
        setIsConnected(true);

        const provider = getProvider();
        if (provider) {
          const network = await provider.getNetwork();
          const currentChainId = Number(network.chainId);
          setChainId(currentChainId);

          if (!isCorrectNetwork(currentChainId)) {
            toast.loading('Switching to Neura Testnet...', { id: 'network-switch' });
            const switched = await switchToNeuraNetwork();
            if (switched) {
              toast.success('Connected to Neura Testnet!', { id: 'network-switch' });
              setChainId(NEURA_TESTNET.chainId);
            } else {
              toast.error('Please switch to Neura Testnet manually', { id: 'network-switch' });
            }
          } else {
            toast.success('Wallet connected!');
          }

          await updateBalance(addr);
        }
      }
    } catch (err) {
      console.error('Error connecting wallet:', err);
      setError('Failed to connect wallet');
      toast.error('Failed to connect wallet');
    } finally {
      setIsLoading(false);
    }
  }, [getProvider, setAddress, setChainId, setError, setIsConnected, setIsLoading, switchToNeuraNetwork, updateBalance]);

  const disconnect = useCallback(() => {
    reset();
    toast.success('Wallet disconnected');
  }, [reset]);

  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts: unknown) => {
      const accs = accounts as string[];
      if (accs.length === 0) {
        reset();
      } else {
        setAddress(accs[0]);
        updateBalance(accs[0]);
      }
    };

    const handleChainChanged = (chainIdHex: unknown) => {
      const newChainId = parseInt(chainIdHex as string, 16);
      setChainId(newChainId);
      
      if (!isCorrectNetwork(newChainId)) {
        toast.error('Please switch to Neura Testnet');
      } else {
        toast.success('Connected to Neura Testnet');
        if (address) {
          updateBalance(address);
        }
      }
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum?.removeListener('chainChanged', handleChainChanged);
    };
  }, [address, reset, setAddress, setChainId, updateBalance]);

  // Check if already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      if (window.ethereum) {
        try {
          const accounts = await window.ethereum.request({
            method: 'eth_accounts',
          }) as string[];

          if (accounts.length > 0) {
            setAddress(accounts[0]);
            setIsConnected(true);

            const provider = getProvider();
            if (provider) {
              const network = await provider.getNetwork();
              setChainId(Number(network.chainId));
              await updateBalance(accounts[0]);
            }
          }
        } catch (err) {
          console.error('Error checking connection:', err);
        }
      }
    };

    checkConnection();
  }, [getProvider, setAddress, setChainId, setIsConnected, updateBalance]);

  return {
    address,
    chainId,
    isConnected,
    balance,
    isLoading,
    error,
    isCorrectNetwork: isCorrectNetwork(chainId),
    connect,
    disconnect,
    switchToNeuraNetwork,
    getProvider,
  };
}
