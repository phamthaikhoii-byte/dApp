import React from 'react';
import { useState, useEffect } from 'react';
import { useBlockchain } from '../contexts/BlockchainContext';

export const FarmPage = () => {
  const { farmContract, signer, showNotification } = useBlockchain();
  const [farms, setFarms] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // State cho form
  const [gps, setGps] = useState('');
  const [productType, setProductType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Hàm tải danh sách trang trại từ blockchain
  const loadFarms = async () => {
    if (!farmContract) return;
    setIsLoading(true);
    try {
      const farmCount = await farmContract.getFarmCount();
      const loadedFarms = [];
      for (let i = 1; i <= Number(farmCount); i++) {
        const farmData = await farmContract.getFarm(i);
        loadedFarms.push({ id: i, ...farmData });
      }
      setFarms(loadedFarms.reverse()); // Hiển thị farm mới nhất lên đầu
    } catch (err) {
      console.error("Lỗi tải danh sách farm:", err);
      showNotification("Không thể tải dữ liệu trang trại.", "error");
    }
    setIsLoading(false);
  };

  useEffect(() => {
    loadFarms();
  }, [farmContract]);

  const handleAddFarm = async (e) => {
    e.preventDefault();
    if (!farmContract || !gps || !productType) {
      return showNotification("Vui lòng điền đủ thông tin.", "error");
    }
    setIsSubmitting(true);
    try {
      const tx = await farmContract.registerFarm(gps, productType);
      await tx.wait();
      showNotification("Thêm trang trại thành công!");
      setGps('');
      setProductType('');
      loadFarms(); // Tải lại danh sách
    } catch (err) {
      console.error("Lỗi khi thêm trang trại:", err);
      showNotification("Có lỗi xảy ra khi thêm trang trại.", "error");
    }
    setIsSubmitting(false);
  };

  if (!signer) {
    return <div className="text-center p-10"><h1>Vui lòng kết nối ví để quản lý trang trại.</h1></div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Quản lý Trang trại</h1>
      
      {/* Form thêm trang trại */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Thêm Trang trại Mới</h2>
        <form onSubmit={handleAddFarm} className="space-y-4">
            <input value={gps} onChange={(e) => setGps(e.target.value)} type="text" placeholder="Tọa độ GPS" className="w-full p-2 border rounded" required />
            <input value={productType} onChange={(e) => setProductType(e.target.value)} type="text" placeholder="Loại nông sản" className="w-full p-2 border rounded" required />
          <button type="submit" disabled={isSubmitting} className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400">
            {isSubmitting ? 'Đang xử lý...' : 'Thêm Trang trại'}
          </button>
        </form>
      </div>

      {/* Danh sách trang trại */}
      <h2 className="text-2xl font-bold text-green-800 mb-4">Danh sách Trang trại</h2>
      {isLoading ? <p>Đang tải dữ liệu từ Blockchain...</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {farms.length > 0 ? farms.map((farm) => (
            <div key={farm.id} className="bg-white p-5 rounded-lg shadow">
              <h3 className="font-bold text-lg">Farm ID: {farm.id}</h3>
              <p className="text-sm text-gray-600 truncate"><b>Chủ:</b> {farm.owner}</p>
              <p className="text-sm text-gray-600"><b>GPS:</b> {farm.gpsCoordinates}</p>
              <p className="text-sm text-gray-600"><b>Nông sản:</b> {farm.productType}</p>
              <p className="text-xs text-gray-500 mt-2">Ngày tạo: {new Date(Number(farm.createdAt) * 1000).toLocaleDateString('vi-VN')}</p>
            </div>
          )) : <p>Chưa có trang trại nào được đăng ký.</p>}
        </div>
      )}
    </div>
  );
};