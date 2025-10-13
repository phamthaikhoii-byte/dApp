// src/pages/LoginPage.jsx
import { useBlockchain } from '../contexts/BlockchainContext';
import React from 'react';

export const LoginPage = () => {
  const { login, loading } = useBlockchain();

  // Các hàm placeholder (sẽ implement sau khi có backend user)
  const handleGoogleLogin = () => alert("Tính năng đăng nhập bằng Google sẽ được thêm sau.");
  const handleFacebookLogin = () => alert("Tính năng đăng nhập bằng Facebook sẽ được thêm sau.");
  const handleForgotPassword = () => alert("Tính năng quên mật khẩu sẽ được thêm sau.");
  const handleRegister = () => alert("Tính năng đăng ký sẽ được thêm sau.");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Đăng nhập</h2>

        {/* Đăng nhập bằng MetaMask */}
        <div className="mb-6">
          <button
            onClick={login}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {loading ? (
              <span>Đang kết nối...</span>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L1 7l2 12 10 3 10-3 2-12L12 0zm0 2.24l9.23 5.27-1.6 9.1L12 18.74 4.37 16.61 2.77 7.51 12 2.24z"/>
                </svg>
                Đăng nhập bằng Ví MetaMask
              </>
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 text-gray-500 text-sm">hoặc</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Đăng nhập bằng mạng xã hội */}
        <div className="space-y-3 mb-6">
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.06 2.53-2.24 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Tiếp tục với Google
          </button>

          <button
            onClick={handleFacebookLogin}
            className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z"/>
            </svg>
            Tiếp tục với Facebook
          </button>
        </div>

        {/* Quên mật khẩu & Đăng ký */}
        <div className="text-center text-sm text-gray-600 space-y-2">
          <p>
            <button
              onClick={handleForgotPassword}
              className="text-blue-600 hover:underline"
            >
              Quên mật khẩu?
            </button>
          </p>
          <p>
            Chưa có tài khoản?{' '}
            <button
              onClick={handleRegister}
              className="text-blue-600 hover:underline font-medium"
            >
              Đăng ký ngay
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};