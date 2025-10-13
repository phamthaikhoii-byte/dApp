// frontend/src/contexts/BlockchainContext.jsx
import { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';
import FarmABI from '../assets/FarmABI.json';
import React from 'react';

const FARM_CONTRACT_ADDRESS = "0x17dbFb3299dE98a1B959dc599982212d43f842c1";

export const BlockchainContext = createContext();

export const BlockchainProvider = ({ children }) => {
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState(null);
  const [farmContract, setFarmContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false); // 👈 THÊM
  const [notification, setNotification] = useState({ message: '', type: '', show: false });

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type, show: true });
    setTimeout(() => setNotification(prev => ({ ...prev, show: false })), 4000);
  };

  // ✅ Hàm ĐĂNG NHẬP — gọi kết nối ví
  const login = async () => {
    if (!window.ethereum) return showNotification("Vui lòng cài đặt MetaMask!", "error");
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const web3Signer = await provider.getSigner();
      const userAccount = await web3Signer.getAddress();

      setSigner(web3Signer);
      setAccount(userAccount);
      setFarmContract(new ethers.Contract(FARM_CONTRACT_ADDRESS, FarmABI, web3Signer));
      setIsAuthenticated(true); // 👈 ĐÃ ĐĂNG NHẬP
      showNotification("Đăng nhập thành công!");
    } catch (error) {
      console.error("Lỗi đăng nhập:", error);
      showNotification("Đăng nhập thất bại.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Tự đăng xuất khi ngắt ví
  useEffect(() => {
    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        setAccount(null);
        setSigner(null);
        setIsAuthenticated(false);
        showNotification("Ví đã ngắt kết nối.", "error");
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

  const value = {
    login, // 👈 DÙNG login thay vì connectWallet
    account,
    farmContract,
    signer,
    loading,
    isAuthenticated, // 👈 EXPORT
    showNotification,
    notification
  };

  return <BlockchainContext.Provider value={value}>{children}</BlockchainContext.Provider>;
};

export const useBlockchain = () => useContext(BlockchainContext);