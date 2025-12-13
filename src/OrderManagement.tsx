import React, { useState, useEffect } from 'react';

interface Order {
  id: number;
  nguoi_dung_id: number;
  tong_tien: number;
  trang_thai: string;
  ngay_tao: string;
  ho_ten: string;
  email: string;
}

interface OrderItem {
  id: number;
  ten_san_pham: string;
  so_luong: number;
  don_gia: number;
}

const API_URL = 'http://localhost:5000/api';

const OrderManagement: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const [showDetail, setShowDetail] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  const statusOptions = [
    'hoàn tất đặt hàng',
    'chuẩn bị',
    'đang giao hàng',
    'đã giao hàng',
    'đã hủy'
  ];

  useEffect(() => {
    fetchOrders();
  }, []);

  // ================= FETCH ORDERS =================
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/admin/orders`);
      const data = await response.json();
      if (data.success) {
        setOrders(data.data);
      }
    } catch (error) {
      alert('Không thể tải danh sách đơn hàng');
    } finally {
      setLoading(false);
    }
  };

  // ================= UPDATE STATUS =================
  const updateOrderStatus = async (id: number, trang_thai: string) => {
    try {
      const response = await fetch(
        `${API_URL}/admin/orders/update-status/${id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ trang_thai })
        }
      );

      const data = await response.json();

      if (data.success) {
        fetchOrders();
      } else {
        alert(data.message);
      }
    } catch {
      alert('Lỗi khi cập nhật trạng thái');
    }
  };

  // ================= FETCH ORDER DETAIL =================
  const fetchOrderDetail = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/admin/orders/${id}`);
      const data = await response.json();

      if (data.success) {
        setSelectedOrder(data.data.order);
        setOrderItems(data.data.items);
        setShowDetail(true);
      }
    } catch {
      alert('Không thể tải chi tiết đơn hàng');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">
        Quản lý Đơn hàng
      </h2>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Khách hàng
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Tổng tiền
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Ngày tạo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Thao tác
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-500">
                  Đang tải...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-500">
                  Chưa có đơn hàng nào
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4">{order.id}</td>

                  <td className="px-6 py-4">
                    <div className="font-medium">{order.ho_ten}</div>
                    <div className="text-xs text-gray-500">
                      {order.email}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    {order.tong_tien.toLocaleString()} VND
                  </td>

                  <td className="px-6 py-4">
                    <select
                      value={order.trang_thai}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value)
                      }
                      className="px-3 py-1 border rounded focus:ring-2 focus:ring-orange-500"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-6 py-4">
                    {new Date(order.ngay_tao).toLocaleDateString('vi-VN')}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() => fetchOrderDetail(order.id)}
                      className="text-blue-600 hover:underline"
                    >
                      Xem chi tiết
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ================= POPUP DETAIL ================= */}
      {showDetail && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[600px] shadow-xl">
            <h3 className="text-xl font-semibold mb-4">
              Chi tiết đơn hàng #{selectedOrder.id}
            </h3>

            <p className="mb-3">
              <b>Khách hàng:</b> {selectedOrder.ho_ten}
            </p>

            <table className="w-full text-sm border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">Tên món</th>
                  <th className="p-2 text-center">Số lượng</th>
                  <th className="p-2 text-right">Đơn giá</th>
                  <th className="p-2 text-right">Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {orderItems.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-2">{item.ten_san_pham}</td>
                    <td className="p-2 text-center">{item.so_luong}</td>
                    <td className="p-2 text-right">
                      {item.don_gia.toLocaleString()} VND
                    </td>
                    <td className="p-2 text-right">
                      {(item.so_luong * item.don_gia).toLocaleString()} VND
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 text-right font-semibold">
              Tổng tiền:{' '}
              {selectedOrder.tong_tien.toLocaleString()} VND
            </div>

            <div className="mt-4 text-right">
              <button
                onClick={() => setShowDetail(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
