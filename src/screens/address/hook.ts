// App-Food/src/screens/address/hook.ts

import axios from "axios";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import UserSession from "../../utils/userSession";
import { Address } from "./type";

// URL Backend
const API_BASE_URL = "http://192.168.1.131:5000/api";

export const useAddress = () => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Address Form States
  const [addressName, setAddressName] = useState("");
  const [addressPhone, setAddressPhone] = useState("");
  const [addressDetail, setAddressDetail] = useState("");
  const [editingAddressId, setEditingAddressId] = useState<number | null>(null);
  const [userId, setUserId] = useState<number | null>(null);

  useEffect(() => {
    loadUserId();
  }, []);

  useEffect(() => {
    if (userId) {
      loadAddresses();
    }
  }, [userId]);

  // Load user_id từ AsyncStorage
  const loadUserId = async () => {
    const id = await UserSession.getUserId();
  if (id) {
    setUserId(id);
  }
};

  // Load địa chỉ từ API
  const loadAddresses = async () => {
    if (!userId) {
      console.log('⚠️ No userId, skipping load');
      return;
    }

    setIsLoading(true);
    
    const url = `${API_BASE_URL}/address/${userId}`;
    console.log('🔥 Loading addresses from:', url);

    try {
      const response = await axios.get(url, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 10000,
      });

      console.log('✅ Response data:', JSON.stringify(response.data, null, 2));

      const result = response.data;

      if (result.success && result.data && Array.isArray(result.data)) {
        // MAP DATA từ backend format sang frontend format
        const mappedAddresses: Address[] = result.data.map((item: any) => ({
          dia_chi_id: item.id,
          nguoi_dung_id: item.nguoi_dung_id,
          ten_nguoi_nhan: item.ten_nhan,
          sdt: item.so_dien_thoai,
          dia_chi: [
            item.dia_chi_chi_tiet,
            item.phuong_xa,
            item.quan_huyen,
            item.thanh_pho
          ].filter(Boolean).join(', '),
          mac_dinh: item.mac_dinh || false,
        }));

        console.log('✅ Mapped addresses:', mappedAddresses.length);
        setAddresses(mappedAddresses);
      } else {
        console.log('⚠️ No addresses or success=false');
        setAddresses([]);
      }
    } catch (error: any) {
// ✅ Chỉ log error nếu KHÔNG PHẢI 400/404
if (error.response?.status !== 400 && error.response?.status !== 404) {
  console.error("❌ Load addresses error:", error.message);
}      
      if (axios.isAxiosError(error)) {
        // Xử lý cả 400 và 404 - đều là "chưa có địa chỉ"
        if (error.response?.status === 404 || error.response?.status === 400) {
          console.log('ℹ️ No addresses found - setting empty array');
          setAddresses([]);
          // KHÔNG hiển thị Alert
        } else if (error.code === "ECONNABORTED") {
          Alert.alert("Lỗi", "Kết nối timeout. Vui lòng thử lại.");
        } else if (error.response) {
          console.error("Response error:", error.response.data);
          Alert.alert("Lỗi", "Không thể tải danh sách địa chỉ");
        } else if (error.request) {
          Alert.alert("Lỗi", "Không thể kết nối đến server");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Mở modal thêm địa chỉ
  const openAddAddress = () => {
    setEditingAddressId(null);
    setAddressName("");
    setAddressPhone("");
    setAddressDetail("");
    setShowAddressModal(true);
  };

  // Mở modal sửa địa chỉ
  const openEditAddress = (address: Address) => {
    setEditingAddressId(address.dia_chi_id || null);
    setAddressName(address.ten_nguoi_nhan);
    setAddressPhone(address.sdt);
    setAddressDetail(address.dia_chi);
    setShowAddressModal(true);
  };

  // Parse địa chỉ chi tiết (lấy phần đầu tiên trước dấu phẩy)
  const parseAddressDetail = (fullAddress: string): string => {
    const parts = fullAddress.split(',');
    return parts[0].trim();
  };

  // Lưu địa chỉ (thêm mới hoặc cập nhật)
  const handleSaveAddress = async () => {
    if (!addressName || !addressPhone || !addressDetail) {
      Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin");
      return;
    }

    if (addressPhone.length < 10) {
      Alert.alert("Lỗi", "Số điện thoại không hợp lệ");
      return;
    }

    if (!userId) {
      Alert.alert("Lỗi", "Không tìm thấy thông tin người dùng");
      return;
    }

    setIsLoading(true);

    try {
      if (editingAddressId) {
        // ✅ CẬP NHẬT: Gửi đủ field và PHẢI CÓ nguoi_dung_id
        const updateData = {
          nguoi_dung_id: userId, // ✅ QUAN TRỌNG: Backend cần field này
          ten_nhan: addressName,
          so_dien_thoai: addressPhone,
          dia_chi_chi_tiet: parseAddressDetail(addressDetail),
          thanh_pho: null, // ✅ Gửi null thay vì ""
          quan_huyen: null,
          phuong_xa: null,
        };

        console.log('🔄 Updating address:', editingAddressId, updateData);

        const response = await axios.put(
          `${API_BASE_URL}/address/${editingAddressId}`,
          updateData,
          {
            headers: {
              "Content-Type": "application/json",
            },
            timeout: 10000,
          }
        );

        console.log('✅ Update response:', response.data);

        const result = response.data;

        if (result.success) {
          await loadAddresses();
          setShowAddressModal(false);
          Alert.alert("Thành công", "Cập nhật địa chỉ thành công!");
        } else {
          Alert.alert("Lỗi", result.message || "Cập nhật địa chỉ thất bại");
        }
      } else {
        // ✅ THÊM MỚI: Gửi null thay vì ""
        const createData = {
          nguoi_dung_id: userId,
          ten_nhan: addressName,
          so_dien_thoai: addressPhone,
          dia_chi_chi_tiet: addressDetail,
          thanh_pho: null, // ✅ Gửi null thay vì ""
          quan_huyen: null,
          phuong_xa: null,
          mac_dinh: addresses.length === 0,
        };

        console.log('➕ Creating address:', createData);

        const response = await axios.post(
          `${API_BASE_URL}/address`,
          createData,
          {
            headers: {
              "Content-Type": "application/json",
            },
            timeout: 10000,
          }
        );

        console.log('✅ Create response:', response.data);

        const result = response.data;

        if (result.success) {
          await loadAddresses();
          setShowAddressModal(false);
          Alert.alert("Thành công", "Thêm địa chỉ thành công!");
        } else {
          Alert.alert("Lỗi", result.message || "Thêm địa chỉ thất bại");
        }
      }
    } catch (error: any) {
      console.error("❌ Save address error:", error);
      
      if (axios.isAxiosError(error)) {
        if (error.code === "ECONNABORTED") {
          Alert.alert("Lỗi", "Kết nối timeout. Vui lòng thử lại.");
        } else if (error.response) {
          console.error("Error response:", error.response.data);
          Alert.alert("Lỗi", error.response.data?.message || "Lưu địa chỉ thất bại");
        } else if (error.request) {
          Alert.alert("Lỗi", "Không thể kết nối đến server");
        } else {
          Alert.alert("Lỗi", error.message || "Có lỗi xảy ra");
        }
      } else {
        Alert.alert("Lỗi", "Có lỗi xảy ra. Vui lòng thử lại.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Xóa địa chỉ
  const handleDeleteAddress = async (id: number) => {
    if (!userId) return;

    Alert.alert(
      "Xác nhận",
      "Bạn có chắc chắn muốn xóa địa chỉ này?",
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Xóa",
          style: "destructive",
          onPress: async () => {
            setIsLoading(true);
            try {
              console.log('🗑️ Deleting address:', id);

              const response = await axios.delete(
                `${API_BASE_URL}/address/${id}/${userId}`,
                {
                  headers: {
                    "Content-Type": "application/json",
                  },
                  timeout: 10000,
                }
              );

              console.log('✅ Delete response:', response.data);

              const result = response.data;

              if (result.success) {
                await loadAddresses();
                Alert.alert("Thành công", "Đã xóa địa chỉ");
              } else {
                Alert.alert("Lỗi", result.message || "Xóa địa chỉ thất bại");
              }
            } catch (error: any) {
              console.error("❌ Delete address error:", error);
              
              if (axios.isAxiosError(error)) {
                if (error.code === "ECONNABORTED") {
                  Alert.alert("Lỗi", "Kết nối timeout. Vui lòng thử lại.");
                } else if (error.response) {
                  Alert.alert("Lỗi", error.response.data?.message || "Xóa địa chỉ thất bại");
                } else if (error.request) {
                  Alert.alert("Lỗi", "Không thể kết nối đến server");
                }
              }
            } finally {
              setIsLoading(false);
            }
          }
        }
      ]
    );
  };

  // Đặt địa chỉ mặc định - CHỈ TRÊN UI
  const handleSetDefaultAddress = (id: number) => {
    console.log('⭐ Setting default address (UI only):', id);
    
    setAddresses(prevAddresses => 
      prevAddresses.map(addr => ({
        ...addr,
        mac_dinh: addr.dia_chi_id === id,
      }))
    );

    Alert.alert("Thành công", "Đã đặt làm địa chỉ mặc định");
  };

  return {
    addresses,
    showAddressModal,
    setShowAddressModal,
    addressName,
    setAddressName,
    addressPhone,
    setAddressPhone,
    addressDetail,
    setAddressDetail,
    isLoading,
    openAddAddress,
    openEditAddress,
    handleSaveAddress,
    handleDeleteAddress,
    handleSetDefaultAddress,
  };
};