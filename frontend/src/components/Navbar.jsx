// frontend/src/components/Navbar.jsx
import { useBlockchain } from '../contexts/BlockchainContext';
import { Link, useLocation } from 'react-router-dom';
import React from 'react';

export const Navbar = () => {
  const { account, isAuthenticated } = useBlockchain();
  const location = useLocation();

  return (
    <nav className="bg-white shadow p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">DApp Nông Nghiệp</Link>
        
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            // Hiển thị địa chỉ ví nếu đã đăng nhập
            <span className="text-sm font-mono bg-gray-200 px-2 py-1 rounded">
              {account?.substring(0, 6)}...{account?.substring(account.length - 4)}
            </span>
          ) : (
            // Chỉ hiển thị nút "Đăng nhập" nếu chưa đăng nhập
            location.pathname !== '/login' && (
              <Link 
                to="/login" 
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Đăng nhập
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
};