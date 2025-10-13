// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { BlockchainProvider, useBlockchain } from './contexts/BlockchainContext';
import { Navbar } from './components/Navbar';
import { Notification } from './components/Notification';

// Import pages
import { 
  HomePage, 
  FarmPage, 
  MarketplacePage, 
  ProfilePage, 
  ThongBaoPage, 
  QrCodePage,
  LoginPage 
} from './pages';

const Layout = () => (
  <div className="min-h-screen bg-gray-50">
    <Navbar />
    <Notification />
    <main>
      <Outlet />
    </main>
  </div>
);

// ✅ Component bảo vệ — chỉ cho vào nếu đã đăng nhập
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useBlockchain();
  if (!isAuthenticated) {
    return (
      <div className="text-center p-10">
        <h1 className="text-2xl font-bold">Vui lòng đăng nhập</h1>
        <p className="mt-2">Bạn cần đăng nhập để xem trang này.</p>
        <a 
          href="/login" 
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          → Quay lại trang đăng nhập
        </a>
      </div>
    );
  }
  return children;
};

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
            <Route 
              path="/ho-so" 
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              } 
            />
          </Route>
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </Router>
    </BlockchainProvider>
  );
}

export default App;