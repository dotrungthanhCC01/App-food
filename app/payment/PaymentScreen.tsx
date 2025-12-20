import API_BASE_URL from "@/src/config/api";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router"; // ✅ THÊM IMPORT NÀY
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import UserSession from "../../src/utils/userSession";

interface CartItem {
  id: number;
  san_pham_id: number;
  ten: string;
  gia: string;
  anh_url: string;
  so_luong: number;
  gia_sau_giam: string;
  loai_giam_gia: string | null;
  gia_tri_giam_gia: string | null;
}

interface Address {
  id: number;
  ten_nhan: string;
  so_dien_thoai: string;
  dia_chi_chi_tiet: string;
  phuong_xa: string;
  quan_huyen: string;
  thanh_pho: string;
}

const PaymentScreen: React.FC = () => {
  const router = useRouter(); // ✅ SỬ DỤNG ROUTER
  const params = useLocalSearchParams(); // ✅ LẤY PARAMS

  const [nguoiDungId, setNguoiDungId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [address, setAddress] = useState<Address | null>(null);
  const [ghiChu, setGhiChu] = useState("");
  const [showCoupon, setShowCoupon] = useState(false);
  const [hasAddresses, setHasAddresses] = useState(false);
  const [updatingItems, setUpdatingItems] = useState<Set<number>>(new Set());

  const tongTien = cartItems.reduce((sum, item) => {
    const giaSauGiam = parseFloat(item.gia_sau_giam) || 0;
    return sum + giaSauGiam * item.so_luong;
  }, 0);

  const [addressSource, setAddressSource] = useState<"none" | "random" | "selected">("none");

  // ✅ XỬ LÝ SELECTED ADDRESS TỪ PARAMS
  useEffect(() => {
    if (params.selectedAddress) {
      try {
        const selectedAddr = JSON.parse(params.selectedAddress as string);
        console.log("✅ Nhận địa chỉ từ params:", selectedAddr);
        setAddress(selectedAddr);
        setAddressSource("selected");
      } catch (e) {
        console.error("❌ Error parsing selectedAddress:", e);
      }
    }
  }, [params.selectedAddress]);

  useEffect(() => {
    initializeUser();
  }, []);

  useEffect(() => {
    if (nguoiDungId) {
      fetchCartData();
      fetchAddresses();
    }
  }, [nguoiDungId]);

  const initializeUser = async () => {
    try {
      // 2. Lấy từ UserSession
      const userId = await UserSession.getUserId();
      if (userId) {
        setNguoiDungId(userId);
        console.log("✅ Sử dụng userId từ UserSession:", userId);
      } else {
        console.warn("⚠️ Không tìm thấy user_id");
      }
    } catch (error) {
      console.error("❌ Lỗi khi khởi tạo user:", error);
    }
  };

  const fetchCartData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart/${nguoiDungId}`);
      const data = await response.json();

      if (data.success && data.data.items) {
        setCartItems(data.data.items);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error("❌ Lỗi khi tải giỏ hàng:", error);
      Alert.alert("Lỗi", "Không thể tải giỏ hàng");
    } finally {
      setLoading(false);
    }
  };

  const fetchAddresses = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/address/${nguoiDungId}`);
      const data = await response.json();

      console.log("📌 API trả về địa chỉ:", data);

      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        setHasAddresses(true);

        // ✅ CHỈ RANDOM KHI CHƯA CÓ ĐỊA CHỈ NÀO
        if (addressSource === "none") {
          const addresses = data.data;
          const randomIndex = Math.floor(Math.random() * addresses.length);
          const randomAddress = addresses[randomIndex];

          console.log("🎲 Random địa chỉ lần đầu:", randomAddress);
          setAddress(randomAddress);
          setAddressSource("random");
        } else {
          console.log("⏭️ Bỏ qua random vì đã có địa chỉ:", addressSource);
        }
      } else {
        setHasAddresses(false);
        if (addressSource === "none") {
          setAddress(null);
        }
      }
    } catch (error) {
      console.error("❌ Lỗi khi tải địa chỉ:", error);
      setHasAddresses(false);
      if (addressSource === "none") {
        setAddress(null);
      }
    }
  };

  const updateQuantity = async (sanPhamId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      Alert.alert("Thông báo", "Số lượng phải lớn hơn 0");
      return;
    }

    setUpdatingItems((prev) => new Set(prev).add(sanPhamId));

    try {
      const response = await fetch(`${API_BASE_URL}/cart/update-product/${nguoiDungId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          san_pham_id: sanPhamId,
          so_luong: newQuantity,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setCartItems((prevItems) =>
          prevItems.map((item) => (item.san_pham_id === sanPhamId ? { ...item, so_luong: newQuantity } : item))
        );
      } else {
        Alert.alert("Lỗi", data.message || "Không thể cập nhật số lượng");
        fetchCartData();
      }
    } catch (error) {
      console.error("❌ Lỗi khi cập nhật số lượng:", error);
      Alert.alert("Lỗi", "Không thể cập nhật số lượng. Vui lòng thử lại");
      fetchCartData();
    } finally {
      setUpdatingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(sanPhamId);
        return newSet;
      });
    }
  };

  // ✅ SỬA HÀM HANDLE ADD ADDRESS
  const handleAddAddress = () => {
    router.push({
      pathname: `/payment/AddAdressScreen`,
      params: {
        nguoiDungId: nguoiDungId?.toString(),
        fromCheckout: "true",
      },
    });
  };

  // ✅ SỬA HÀM HANDLE CHANGE ADDRESS
  const handleChangeAddress = () => {
    router.push({
      pathname: `/payment/AddressListScreem`,
      params: {
        nguoiDungId: nguoiDungId?.toString(),
        fromCheckout: "true",
      },
    });
  };

  const handleCheckout = async () => {
    if (!address) {
      Alert.alert("Thông báo", "Vui lòng thêm địa chỉ giao hàng", [
        { text: "Thêm địa chỉ", onPress: handleAddAddress },
        { text: "Hủy", style: "cancel" },
      ]);
      return;
    }

    if (cartItems.length === 0) {
      Alert.alert("Thông báo", "Giỏ hàng trống");
      return;
    }

    // ✅ THÊM ALERT XÁC NHẬN TẠI ĐÂY
    Alert.alert(
      "Xác nhận đặt hàng", // Tiêu đề
      "Bạn có chắc chắn muốn đặt hàng không?", // Nội dung
      [
        {
          text: "Hủy",
          style: "cancel", // Style nút hủy
          onPress: () => console.log("❌ Hủy đặt hàng"),
        },
        {
          text: "Xác nhận",
          style: "default", // Style nút xác nhận
          onPress: () => {
            console.log("✅ Xác nhận đặt hàng");
            submitOrder(); // Gọi hàm đặt hàng
          },
        },
      ],
      { cancelable: false } // Không cho phép đóng bằng cách tap ngoài
    );
  };

  // ✅ TÁCH LOGIC ĐẶT HÀNG RA HÀM RIÊNG
  const submitOrder = async () => {
    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nguoi_dung_id: nguoiDungId,
          dia_chi_id: address!.id,
          ghi_chu: ghiChu || null,
        }),
      });

      const data = await response.json();

      if (data.success) {
        Alert.alert("Thành công", "Đặt hàng thành công!", [
          {
            text: "Xem đơn hàng",
            onPress: () => {
              router.push({
                pathname: "/(tabs)/history",
                params: { orderId: data.data.id, nguoiDungId: nguoiDungId?.toString() },
              });
            },
          },
          { text: "OK", style: "cancel" },
        ]);
      } else {
        Alert.alert("Lỗi", data.message || "Đặt hàng thất bại");
      }
    } catch (error) {
      console.error("❌ Lỗi khi đặt hàng:", error);
      Alert.alert("Lỗi", "Không thể đặt hàng. Vui lòng thử lại");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thanh toán</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Địa chỉ */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Giao hàng đến</Text>
            {hasAddresses && (
              <TouchableOpacity onPress={handleAddAddress}>
                <Text style={styles.addButton}>+ Thêm mới</Text>
              </TouchableOpacity>
            )}
          </View>

          {address ? (
            <View style={styles.addressCard}>
              <View style={styles.addressInfo}>
                <Text style={styles.addressName}>{address.ten_nhan}</Text>
                <Text style={styles.addressPhone}>SĐT: {address.so_dien_thoai}</Text>
                <Text style={styles.addressDetail} numberOfLines={2}>
                  {[address.dia_chi_chi_tiet, address.phuong_xa, address.quan_huyen, address.thanh_pho]
                    .filter(Boolean)
                    .join(", ")}
                </Text>
              </View>
            </View>
          ) : (
            <TouchableOpacity style={styles.addAddressButton} onPress={handleAddAddress}>
              <Ionicons name="add-circle-outline" size={24} color="#FF6B6B" />
              <Text style={styles.addAddressText}>Thêm địa chỉ giao hàng</Text>
            </TouchableOpacity>
          )}

          {hasAddresses && address && (
            <TouchableOpacity style={styles.changeAddressButton} onPress={handleChangeAddress}>
              <Ionicons name="repeat-outline" size={18} color="#FF6B6B" />
              <Text style={styles.changeAddressText}>Thay đổi địa chỉ</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Sản phẩm */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>THÔNG TIN ĐƠN HÀNG</Text>

          {cartItems.length > 0 ? (
            cartItems.map((item, index) => {
              const giaSauGiam = parseFloat(item.gia_sau_giam) || 0;
              const giaGoc = parseFloat(item.gia) || 0;
              const coGiamGia = item.loai_giam_gia !== null;
              const isUpdating = updatingItems.has(item.san_pham_id);

              return (
                <View key={item.id || index} style={styles.productCard}>
                  <Image
                    source={{ uri: item.anh_url || "https://via.placeholder.com/60" }}
                    style={styles.productImage}
                  />
                  <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={2}>
                      {item.ten}
                    </Text>

                    <View style={styles.priceRow}>
                      {coGiamGia && <Text style={styles.originalPrice}>{giaGoc.toLocaleString("vi-VN")} đ</Text>}
                      <Text style={styles.currentPrice}>{giaSauGiam.toLocaleString("vi-VN")} đ</Text>
                    </View>

                    <View style={styles.productBottom}>
                      <View style={styles.quantityControl}>
                        <TouchableOpacity
                          style={[styles.quantityButton, isUpdating && styles.quantityButtonDisabled]}
                          onPress={() => updateQuantity(item.san_pham_id, item.so_luong - 1)}
                          disabled={isUpdating}
                        >
                          {isUpdating ? (
                            <ActivityIndicator size="small" color="#FFF" />
                          ) : (
                            <Text style={styles.quantityButtonText}>-</Text>
                          )}
                        </TouchableOpacity>

                        <Text style={styles.quantityText}>{item.so_luong}</Text>

                        <TouchableOpacity
                          style={[styles.quantityButton, isUpdating && styles.quantityButtonDisabled]}
                          onPress={() => updateQuantity(item.san_pham_id, item.so_luong + 1)}
                          disabled={isUpdating}
                        >
                          {isUpdating ? (
                            <ActivityIndicator size="small" color="#FFF" />
                          ) : (
                            <Text style={styles.quantityButtonText}>+</Text>
                          )}
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.productPrice}>{(giaSauGiam * item.so_luong).toLocaleString("vi-VN")} đ</Text>
                    </View>
                  </View>
                </View>
              );
            })
          ) : (
            <View style={styles.emptyCart}>
              <Ionicons name="cart-outline" size={48} color="#CCC" />
              <Text style={styles.emptyCartText}>Giỏ hàng trống</Text>
            </View>
          )}
        </View>

        {/* Ghi chú */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>GHI CHÚ CHO ĐƠN HÀNG</Text>
          <TextInput
            style={styles.noteInput}
            placeholder="Vui lòng thêm lưu ý cho cửa hàng"
            placeholderTextColor="#999"
            multiline
            numberOfLines={3}
            value={ghiChu}
            onChangeText={setGhiChu}
          />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Tổng cộng</Text>
          <Text style={styles.totalAmount}>
            {isNaN(tongTien) ? "NaN đ" : `${Math.round(tongTien).toLocaleString("vi-VN")} đ`}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.checkoutButton, submitting && styles.checkoutButtonDisabled]}
          onPress={handleCheckout}
          disabled={submitting}
        >
          {submitting ? <ActivityIndicator color="#FFF" /> : <Text style={styles.checkoutButtonText}>Thanh toán</Text>}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, fontSize: 14, color: "#666" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#000" },
  content: { flex: 1 },
  section: { backgroundColor: "#FFF", marginTop: 10, padding: 16 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: "600", color: "#333", marginBottom: 12 },
  addButton: { fontSize: 14, color: "#FF6B6B", fontWeight: "500" },
  addressCard: {
    padding: 12,
    backgroundColor: "#FFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  addressInfo: { flex: 1 },
  addressName: { fontSize: 16, fontWeight: "600", color: "#000", marginBottom: 4 },
  addressPhone: { fontSize: 14, color: "#666", marginBottom: 4 },
  addressDetail: { fontSize: 13, color: "#666", lineHeight: 18 },
  defaultBadge: {
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: "#FF6B6B",
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  defaultBadgeText: { fontSize: 11, color: "#FFF", fontWeight: "600" },
  addAddressButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#FF6B6B",
    borderStyle: "dashed",
    gap: 8,
  },
  addAddressText: { fontSize: 15, color: "#FF6B6B", fontWeight: "600" },
  changeAddressButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FF6B6B",
    backgroundColor: "#FFF",
  },
  changeAddressText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B6B",
  },
  productCard: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  productImage: { width: 60, height: 60, borderRadius: 8, backgroundColor: "#F5F5F5" },
  productInfo: { flex: 1, marginLeft: 12 },
  productName: { fontSize: 14, color: "#333", marginBottom: 4 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 },
  originalPrice: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
  },
  currentPrice: {
    fontSize: 14,
    color: "#FF6B6B",
    fontWeight: "600",
  },
  productBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quantityControl: { flexDirection: "row", alignItems: "center", borderRadius: 6 },
  quantityButton: {
    width: 28,
    height: 28,
    backgroundColor: "#FFB8C1",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonDisabled: {
    backgroundColor: "#E5E5E5",
  },
  quantityButtonText: { fontSize: 16, color: "#FFF", fontWeight: "600" },
  quantityText: { fontSize: 14, color: "#333", marginHorizontal: 16, fontWeight: "500" },
  productPrice: { fontSize: 16, color: "#FF6B6B", fontWeight: "600" },
  emptyCart: { alignItems: "center", paddingVertical: 40 },
  emptyCartText: { fontSize: 14, color: "#999", marginTop: 12 },
  noteInput: {
    backgroundColor: "#F9F9F9",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: "#333",
    textAlignVertical: "top",
    minHeight: 80,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  couponSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 16,
    marginTop: 10,
  },
  couponLeft: { flexDirection: "row", alignItems: "center" },
  couponText: { fontSize: 14, color: "#333", marginLeft: 8, fontWeight: "500" },
  couponRight: { flexDirection: "row", alignItems: "center" },
  couponLink: { fontSize: 14, color: "#FF6B6B", marginRight: 4 },
  footer: {
    backgroundColor: "#FFF",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#E5E5E5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  totalSection: { flex: 1 },
  totalLabel: { fontSize: 14, color: "#666", marginBottom: 4 },
  totalAmount: { fontSize: 20, fontWeight: "700", color: "#FF6B6B" },
  checkoutButton: {
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 8,
    minWidth: 140,
    alignItems: "center",
  },
  checkoutButtonDisabled: { backgroundColor: "#FFB8C1" },
  checkoutButtonText: { fontSize: 16, fontWeight: "600", color: "#FFF" },
});

export default PaymentScreen;
