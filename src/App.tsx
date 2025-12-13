// src/App.tsx
import React, { useState } from 'react';
import {
  BarChart3,
  Package,
  ShoppingCart,
  Tag,
  LogOut,
  Menu,
  X
} from 'lucide-react';

import Login, { User } from './Login.tsx';
import Statistics from './Statistics.tsx';
import ProductManagement from './ProductManagement.tsx';
import OrderManagement from './OrderManagement.tsx';
import SaleManagement from './SalesManagement.tsx';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('statistics');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // ✅ Đăng nhập thành công
  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
    setActiveTab('statistics');
  };

  // ✅ Đăng xuất
  const handleLogout = () => {
    if (window.confirm('Bạn có chắc chắn muốn đăng xuất?')) {
      setUser(null);
      setActiveTab('statistics');
    }
  };

  // ✅ Chưa đăng nhập → Login
  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  const menuItems = [
    { id: 'statistics', label: 'Thống kê', icon: BarChart3 },
    { id: 'products', label: 'Sản phẩm', icon: Package },
    { id: 'orders', label: 'Đơn hàng', icon: ShoppingCart },
    { id: 'sales', label: 'Giảm giá', icon: Tag }
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-white shadow-lg transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 border-b flex items-center justify-between">
          {sidebarOpen && (
            <h1 className="text-xl font-bold text-orange-500">
              Food Admin
            </h1>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hover:bg-gray-100 p-2 rounded"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                activeTab === item.id
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <LogOut size={20} />
            {sidebarOpen && <span>Đăng xuất</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">
              Xin chào, {user.ho_ten}!
            </h1>
            <p className="text-gray-600">
              Quản lý hệ thống Food App
            </p>
          </div>

          {activeTab === 'statistics' && <Statistics />}
          {activeTab === 'products' && <ProductManagement />}
          {activeTab === 'orders' && <OrderManagement />}
          {activeTab === 'sales' && <SaleManagement />}
        </div>
      </div>
    </div>
  );
}
