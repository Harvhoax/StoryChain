import { createContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';

export const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [currentAccount, setCurrentAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const checkIfWalletIsConnected = async () => {
    try {
      if (!window.ethereum) {
        console.log("Please install MetaMask!");
        return;
      }

      const accounts = await window.ethereum.request({ method: 'eth_accounts' });

      if (accounts.length > 0) {
        const account = accounts[0];
        setCurrentAccount(account);
        setupProvider();
      }
    } catch (error) {
      console.error("Error checking wallet connection:", error);
    }
  };

  const setupProvider = () => {
    const ethProvider = new ethers.BrowserProvider(window.ethereum);
    setProvider(ethProvider);
    ethProvider.getSigner().then(setSigner);
  };

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask!");
        return;
      }

      setIsConnecting(true);

      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });

      setCurrentAccount(accounts[0]);
      setupProvider();

      // Check if connected to Ganache
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      if (chainId !== '0x539') { // 0x539 = 1337 in hex
        alert('Please connect to Ganache Local network (Chain ID: 1337)');
      }
    } catch (error) {
      console.error("Error connecting wallet:", error);
      alert("Failed to connect wallet. Please try again.");
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setCurrentAccount(null);
    setProvider(null);
    setSigner(null);
  };

  useEffect(() => {
    checkIfWalletIsConnected();

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setCurrentAccount(accounts[0]);
          setupProvider();
        } else {
          disconnectWallet();
        }
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged');
        window.ethereum.removeAllListeners('chainChanged');
      }
    };
  }, []);

  return (
    <WalletContext.Provider
      value={{
        currentAccount,
        provider,
        signer,
        isConnecting,
        connectWallet,
        disconnectWallet
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};
