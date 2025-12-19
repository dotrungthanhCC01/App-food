// src/Statistics.tsx
import React, { useState, useEffect } from "react";
import { formatPrice } from "./ultils/formatHelper.ts";

interface Product {
  id: number;
  ten: string;
  gia: number;
  anh_url: string;
  so_lan_ban: number;
}

const API_URL = "http://localhost:5000/api";

const Statistics: React.FC = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
  });
  const [topProducts, setTopProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStatistics();
    fetchTopProducts();
  }, []);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/admin/statistics/overview`);
      const data = await response.json();
      if (data.success) {
        setStats({
          totalRevenue: data.data.totalRevenue || 0,
          totalOrders: data.data.totalOrders || 0,
          totalProducts: data.data.totalProducts || 0,
          totalUsers: data.data.totalUsers || 0,
        });
      }
    } catch (error) {
      console.error("Error fetching statistics:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTopProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/admin/statistics/top-products?limit=5`);
      const data = await response.json();
      if (data.success) {
        setTopProducts(data.data);
      }
    } catch (error) {
      console.error("Error fetching top products:", error);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Thống kê</h2>

      {loading ? (
        <div className="text-center py-8 text-gray-500">Đang tải...</div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold">{formatPrice(stats.totalRevenue)}</div>
              <div className="text-sm opacity-90 mt-2">Tổng doanh thu (VND)</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold">{stats.totalOrders}</div>
              <div className="text-sm opacity-90 mt-2">Tổng đơn hàng</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold">{stats.totalProducts}</div>
              <div className="text-sm opacity-90 mt-2">Tổng sản phẩm</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold">{stats.totalUsers}</div>
              <div className="text-sm opacity-90 mt-2">Tổng người dùng</div>
            </div>
          </div>

          {topProducts.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Top 5 sản phẩm bán chạy</h3>
              <div className="space-y-3">
                {topProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <img src={product.anh_url} alt={product.ten} className="w-12 h-12 object-cover rounded" />
                      <div>
                        <div className="font-semibold">{product.ten}</div>
                        <div className="text-sm text-gray-600">{formatPrice(product.gia)}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-orange-600">{product.so_lan_ban} lượt bán</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Statistics;
