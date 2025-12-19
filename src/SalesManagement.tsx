// src/SaleManagement.tsx
import React, { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { formatPrice } from "./ultils/formatHelper.ts";

interface Sale {
  id: number;
  san_pham_id: number;
  ten_san_pham: string;
  loai: "percent" | "fixed";
  gia_tri: number;
  ngay_bat_dau: string;
  ngay_ket_thuc: string;
  trang_thai: number;
}

interface Product {
  id: number;
  ten: string;
}

const API_URL = "http://localhost:5000/api";

// Confirm Modal Component
const ConfirmModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}> = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md p-6 mx-4 bg-white shadow-2xl rounded-xl">
        <div className="flex items-center mb-4 space-x-3">
          <AlertTriangle className="text-red-500" size={24} />
          <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        </div>
        <p className="mb-6 text-gray-600">{message}</p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 transition bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Hủy
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 text-white transition bg-red-500 rounded-lg hover:bg-red-600"
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
};

const SaleManagement: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; saleId: number | null }>({
    isOpen: false,
    saleId: null,
  });
  const [formData, setFormData] = useState({
    san_pham_id: "",
    loai: "percent" as "percent" | "fixed",
    gia_tri: "",
    ngay_bat_dau: "",
    ngay_ket_thuc: "",
    trang_thai: 1,
  });

  useEffect(() => {
    fetchSales();
    fetchProducts();
  }, []);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/admin/sales`);
      const data = await response.json();
      if (data.success) {
        setSales(data.data);
      }
    } catch (error) {
      console.error("Error fetching sales:", error);
      alert("Không thể tải danh sách giảm giá");
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/admin/products`);
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleSubmit = async () => {
    if (!formData.san_pham_id || !formData.gia_tri || !formData.ngay_bat_dau || !formData.ngay_ket_thuc) {
      alert("Vui lòng điền đầy đủ thông tin");
      return;
    }

    try {
      const url = editingId ? `${API_URL}/admin/sale/${editingId}` : `${API_URL}/admin/sale`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          san_pham_id: parseInt(formData.san_pham_id),
          gia_tri: parseFloat(formData.gia_tri),
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(editingId ? "Cập nhật giảm giá thành công!" : "Thêm giảm giá thành công!");
        setShowForm(false);
        setEditingId(null);
        setFormData({
          san_pham_id: "",
          loai: "percent",
          gia_tri: "",
          ngay_bat_dau: "",
          ngay_ket_thuc: "",
          trang_thai: 1,
        });
        fetchSales();
      } else {
        alert("Có lỗi xảy ra: " + data.message);
      }
    } catch (error) {
      alert("Có lỗi xảy ra khi lưu giảm giá");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/admin/sale/${id}`, { method: "DELETE" });
      const data = await response.json();

      if (data.success) {
        alert("Xóa giảm giá thành công!");
        fetchSales();
      } else {
        alert("Có lỗi xảy ra: " + data.message);
      }
    } catch (error) {
      alert("Có lỗi xảy ra khi xóa giảm giá");
    }
    setDeleteModal({ isOpen: false, saleId: null });
  };

  const handleEdit = (sale: Sale) => {
    setEditingId(sale.id);
    setFormData({
      san_pham_id: sale.san_pham_id.toString(),
      loai: sale.loai,
      gia_tri: sale.gia_tri.toString(),
      ngay_bat_dau: sale.ngay_bat_dau.slice(0, 16),
      ngay_ket_thuc: sale.ngay_ket_thuc.slice(0, 16),
      trang_thai: sale.trang_thai,
    });
    setShowForm(true);
  };

  const getProductName = (id: number) => {
    const product = products.find((p) => p.id === id);
    return product ? product.ten : "N/A";
  };

  return (
    <div className="space-y-6">
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, saleId: null })}
        onConfirm={() => deleteModal.saleId && handleDelete(deleteModal.saleId)}
        title="Xóa giảm giá"
        message="Bạn có chắc chắn muốn xóa chương trình giảm giá này?"
      />

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Quản lý Giảm giá</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (showForm) {
              setEditingId(null);
              setFormData({
                san_pham_id: "",
                loai: "percent",
                gia_tri: "",
                ngay_bat_dau: "",
                ngay_ket_thuc: "",
                trang_thai: 1,
              });
            }
          }}
          className="px-6 py-2 text-white transition bg-orange-500 rounded-lg hover:bg-orange-600"
        >
          {showForm ? "Đóng" : "+ Thêm giảm giá"}
        </button>
      </div>

      {showForm && (
        <div className="p-6 bg-white shadow-lg rounded-xl">
          <h3 className="mb-4 text-xl font-semibold">
            {editingId ? "Chỉnh sửa giảm giá" : "Tạo chương trình giảm giá"}
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={formData.san_pham_id}
              onChange={(e) => setFormData({ ...formData, san_pham_id: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Chọn sản phẩm *</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.ten}
                </option>
              ))}
            </select>
            <select
              value={formData.loai}
              onChange={(e) => setFormData({ ...formData, loai: e.target.value as any })}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="percent">Phần trăm (%)</option>
              <option value="fixed">Giảm cố định (VND)</option>
            </select>
            <input
              type="number"
              placeholder="Giá trị giảm *"
              value={formData.gia_tri}
              onChange={(e) => setFormData({ ...formData, gia_tri: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            <select
              value={formData.trang_thai}
              onChange={(e) => setFormData({ ...formData, trang_thai: parseInt(e.target.value) })}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value={1}>Hoạt động</option>
              <option value={0}>Không hoạt động</option>
            </select>
            <input
              type="datetime-local"
              placeholder="Ngày bắt đầu *"
              value={formData.ngay_bat_dau}
              onChange={(e) => setFormData({ ...formData, ngay_bat_dau: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            <input
              type="datetime-local"
              placeholder="Ngày kết thúc *"
              value={formData.ngay_ket_thuc}
              onChange={(e) => setFormData({ ...formData, ngay_ket_thuc: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            <button
              onClick={handleSubmit}
              className="col-span-2 py-2 text-white transition bg-green-500 rounded-lg hover:bg-green-600"
            >
              {editingId ? "Cập nhật" : "Tạo giảm giá"}
            </button>
          </div>
        </div>
      )}

      <div className="overflow-hidden bg-white shadow-lg rounded-xl">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Sản phẩm</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Loại</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Giá trị</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Bắt đầu</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Kết thúc</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Trạng thái</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-gray-500">
                  Đang tải...
                </td>
              </tr>
            ) : sales.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-gray-500">
                  Chưa có chương trình giảm giá nào
                </td>
              </tr>
            ) : (
              sales.map((sale) => (
                <tr key={sale.id}>
                  <td className="px-6 py-4">{sale.id}</td>
                  <td className="px-6 py-4">{sale.ten_san_pham}</td>
                  <td className="px-6 py-4">{sale.loai === "percent" ? "Phần trăm" : "Cố định"}</td>
                  <td className="px-6 py-4">
                    {Number(sale.gia_tri)}
                    {sale.loai === "percent" ? "%" : " VND"}
                  </td>
                  <td className="px-6 py-4">{new Date(sale.ngay_bat_dau).toLocaleString("vi-VN")}</td>
                  <td className="px-6 py-4">{new Date(sale.ngay_ket_thuc).toLocaleString("vi-VN")}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        sale.trang_thai === 1 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}
                    >
                      {sale.trang_thai === 1 ? "Hoạt động" : "Không hoạt động"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => handleEdit(sale)} className="mr-2 text-blue-600 hover:underline">
                      Sửa
                    </button>
                    <button
                      onClick={() => setDeleteModal({ isOpen: true, saleId: sale.id })}
                      className="text-red-600 hover:underline"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SaleManagement;
