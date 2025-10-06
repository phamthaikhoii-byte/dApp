import React, { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';
import FarmABI from '../assets/FarmABI.json';
import BatchABI from '../assets/BatchABI.json';

const BlockchainContext = createContext();

const contractAddresses = {
  farm: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  batch: "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
};

export const BlockchainProvider = ({ children }) => {
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState(null);
  const [farmContract, setFarmContract] = useState(null);
  const [batchContract, setBatchContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '', show: false });

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type, show: true });
    setTimeout(() => setNotification({ ...notification, show: false }), 4000);
  };

  const connectWallet = async () => {
    if (!window.ethereum) return showNotification("Vui lòng cài đặt MetaMask!", "error");
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const web3Signer = await provider.getSigner();
      const userAccount = await web3Signer.getAddress();

      setSigner(web3Signer);
      setAccount(userAccount);

      setFarmContract(new ethers.Contract(contractAddresses.farm, FarmABI, web3Signer));
      setBatchContract(new ethers.Contract(contractAddresses.batch, BatchABI, web3Signer));

      showNotification("Kết nối ví thành công!");
    } catch (error) {
      console.error("Lỗi kết nối ví:", error);
      showNotification("Kết nối ví thất bại.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        setAccount(null);
        setSigner(null);
        showNotification("Ví đã ngắt kết nối.", "error");
      } else {
        window.location.reload();
      }
    };

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', () => window.location.reload());
    }
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  const value = { connectWallet, account, farmContract, batchContract, signer, loading, showNotification, notification };
  return <BlockchainContext.Provider value={value}>{children}</BlockchainContext.Provider>;
};

export const useBlockchain = () => useContext(BlockchainContext);