// src/ProductManagement.tsx
import React, { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { formatPrice } from "./ultils/formatHelper.ts";

interface Product {
  id: number;
  ten: string;
  danh_muc_id: number;
  mo_ta: string;
  gia: number;
  anh_url: string;
  trang_thai: "còn hàng" | "hết hàng";
  so_lan_ban: number;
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

const ProductManagement: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; productId: number | null }>({
    isOpen: false,
    productId: null,
  });
  const [formData, setFormData] = useState({
    ten: "",
    danh_muc_id: 1,
    mo_ta: "",
    gia: "",
    anh_url: "",
    trang_thai: "còn hàng" as "còn hàng" | "hết hàng",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/admin/products`);
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      alert("Không thể tải danh sách sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.ten || !formData.gia || !formData.anh_url) {
      alert("Vui lòng điền đầy đủ thông tin bắt buộc");
      return;
    }

    try {
      const url = editingId ? `${API_URL}/admin/product/${editingId}` : `${API_URL}/admin/product`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          gia: parseFloat(formData.gia),
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(editingId ? "Cập nhật sản phẩm thành công!" : "Thêm sản phẩm thành công!");
        setShowForm(false);
        setEditingId(null);
        setFormData({ ten: "", danh_muc_id: 1, mo_ta: "", gia: "", anh_url: "", trang_thai: "còn hàng" });
        fetchProducts();
      } else {
        alert("Có lỗi xảy ra: " + data.message);
      }
    } catch (error) {
      alert("Có lỗi xảy ra khi lưu sản phẩm");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/admin/product/${id}`, { method: "DELETE" });
      const data = await response.json();

      if (data.success) {
        alert("Xóa sản phẩm thành công!");
        fetchProducts();
      } else {
        alert("Có lỗi xảy ra: " + data.message);
      }
    } catch (error) {
      alert("Có lỗi xảy ra khi xóa sản phẩm");
    }
    setDeleteModal({ isOpen: false, productId: null });
  };

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData({
      ten: product.ten,
      danh_muc_id: product.danh_muc_id,
      mo_ta: product.mo_ta,
      gia: product.gia.toString(),
      anh_url: product.anh_url,
      trang_thai: product.trang_thai,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, productId: null })}
        onConfirm={() => deleteModal.productId && handleDelete(deleteModal.productId)}
        title="Xóa sản phẩm"
        message="Bạn có chắc chắn muốn xóa sản phẩm này? Hành động này không thể hoàn tác."
      />

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Quản lý Sản phẩm</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (showForm) {
              setEditingId(null);
              setFormData({ ten: "", danh_muc_id: 1, mo_ta: "", gia: "", anh_url: "", trang_thai: "còn hàng" });
            }
          }}
          className="px-6 py-2 text-white transition bg-orange-500 rounded-lg hover:bg-orange-600"
        >
          {showForm ? "Đóng" : "+ Thêm sản phẩm"}
        </button>
      </div>

      {showForm && (
        <div className="p-6 bg-white shadow-lg rounded-xl">
          <h3 className="mb-4 text-xl font-semibold">{editingId ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}</h3>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Tên sản phẩm *"
              value={formData.ten}
              onChange={(e) => setFormData({ ...formData, ten: e.target.value })}
              className="col-span-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            <input
              type="number"
              placeholder="Giá *"
              value={formData.gia}
              onChange={(e) => setFormData({ ...formData, gia: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            <select
              value={formData.trang_thai}
              onChange={(e) => setFormData({ ...formData, trang_thai: e.target.value as any })}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="còn hàng">Còn hàng</option>
              <option value="hết hàng">Hết hàng</option>
            </select>
            <input
              type="text"
              placeholder="URL hình ảnh *"
              value={formData.anh_url}
              onChange={(e) => setFormData({ ...formData, anh_url: e.target.value })}
              className="col-span-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            <textarea
              placeholder="Mô tả"
              value={formData.mo_ta}
              onChange={(e) => setFormData({ ...formData, mo_ta: e.target.value })}
              className="col-span-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
              rows={3}
            />
            <button
              onClick={handleSubmit}
              className="col-span-2 py-2 text-white transition bg-green-500 rounded-lg hover:bg-green-600"
            >
              {editingId ? "Cập nhật" : "Tạo mới"}
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {loading ? (
          <div className="py-8 text-center text-gray-500">Đang tải...</div>
        ) : products.length === 0 ? (
          <div className="py-8 text-center text-gray-500">Chưa có sản phẩm nào</div>
        ) : (
          products.map((product) => (
            <div key={product.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
              <div className="flex items-center space-x-4">
                <img src={product.anh_url} alt={product.ten} className="object-cover w-16 h-16 rounded" />
                <div>
                  <h3 className="font-semibold">{product.ten}</h3>
                  <p className="text-sm text-gray-600">{formatPrice(product.gia)}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      product.trang_thai === "còn hàng" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.trang_thai}
                  </span>
                </div>
              </div>
              <div className="space-x-2">
                <button onClick={() => handleEdit(product)} className="text-blue-600 hover:underline">
                  Sửa
                </button>
                <button
                  onClick={() => setDeleteModal({ isOpen: true, productId: product.id })}
                  className="text-red-600 hover:underline"
                >
                  Xóa
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductManagement;
