import React from 'react'; // ⬅️ THÊM DÒNG NÀY VÀO
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { BlockchainProvider, useBlockchain } from './contexts/BlockchainContext';
import { Navbar } from './components/Navbar';
import { Notification } from './components/Notification';

// Import tất cả các trang
import { HomePage, FarmPage, MarketplacePage, ProfilePage, ThongBaoPage, QrCodePage } from './pages';

// Component Layout chung
const Layout = () => (
  <div className="min-h-screen bg-gray-50">
    <Navbar />
    <Notification />
    <main>
      <Outlet />
    </main>
  </div>
);

// Component bảo vệ, yêu cầu kết nối ví để truy cập
const ProtectedRoute = ({ children }) => {
    const { account } = useBlockchain();
    if (!account) {
        // Thay vì chuyển hướng, bạn có thể hiện một thông báo
        return (
            <div className="text-center p-10">
                <h1 className="text-2xl font-bold">Vui lòng kết nối ví</h1>
                <p className="mt-2">Bạn cần kết nối ví MetaMask để xem trang này.</p>
            </div>
        );
    }
    return children;
}

function App() {
  return (
    <BlockchainProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/trang-trai" element={<FarmPage />} />
            <Route path="/marketplace-p2p" element={<MarketplacePage />} />
            <Route path="/thong-bao" element={<ThongBaoPage />} />
            <Route path="/qr-code" element={<QrCodePage />} />
            <Route path="/ho-so" element={
                <ProtectedRoute>
                    <ProfilePage />
                </ProtectedRoute>
            } />
          </Route>
        </Routes>
      </Router>
    </BlockchainProvider>
  );
}

export default App;