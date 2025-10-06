import React from 'react';
import { NavLink } from 'react-router-dom';
import { useBlockchain } from '../contexts/BlockchainContext';
import { formatAddress } from '../utils/helpers';


export const Navbar = () => {
  const { account, connectWallet, loading } = useBlockchain();

  const navLinks = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Trang trại', path: '/trang-trai' },
    { name: 'Marketplace', path: '/marketplace-p2p' },
    { name: 'Thông báo', path: '/thong-bao' },
    { name: 'Hồ sơ', path: '/ho-so' },
    { name: 'QR Code', path: '/qr-code' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <span className="font-bold text-xl text-green-700">🌱 Agritrace</span>
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.path} className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-green-100 text-green-800' : 'text-gray-700 hover:bg-green-50'}`}>
                {link.name}
              </NavLink>
            ))}
            <button
              onClick={connectWallet}
              disabled={loading || !!account}
              className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Đang kết nối...' : account ? formatAddress(account) : 'Kết nối ví'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};