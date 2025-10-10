import React, { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';
import FarmABI from '../assets/FarmABI.json';
import BatchABI from '../assets/BatchABI.json';

const BlockchainContext = createContext();

// ✅ ĐỊA CHỈ CONTRACT ĐÃ ĐƯỢC KHAI BÁO RÕ RÀNG
const FARM_CONTRACT_ADDRESS = "0x17dbFb3299dE98a1B959dc599982212d43f842c1";
// const BATCH_CONTRACT_ADDRESS = "0x..."; // ← Thêm nếu có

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

      // ✅ SỬA: Dùng hằng đã khai báo
      setFarmContract(new ethers.Contract(FARM_CONTRACT_ADDRESS, FarmABI, web3Signer));
      
      // Nếu có Batch contract, bỏ comment dòng dưới và điền địa chỉ
      // setBatchContract(new ethers.Contract(BATCH_CONTRACT_ADDRESS, BatchABI, web3Signer));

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

  const value = { 
    connectWallet, 
    account, 
    farmContract,   // ✅ Giờ đây farmContract sẽ có giá trị hợp lệ
    batchContract, 
    signer, 
    loading, 
    showNotification, 
    notification 
  };
  
  return <BlockchainContext.Provider value={value}>{children}</BlockchainContext.Provider>;
};

export const useBlockchain = () => useContext(BlockchainContext);