// ============================================
// ADD ADDRESS SCREEN - NO DEFAULT COLUMN
// File: src/screens/AddAddressScreen/index.tsx
// ============================================

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import API_BASE_URL from "../../src/config/api";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import UserSession from "../../src/utils/userSession";


interface Address {
  id: number;
  ten_nhan: string;
  so_dien_thoai: string;
  dia_chi_chi_tiet: string;
  phuong_xa: string;
  quan_huyen: string;
  thanh_pho: string;
}

const AddAddressScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [nguoiDungId, setNguoiDungId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  const [formData, setFormData] = useState({
    ten_nhan: "",
    so_dien_thoai: "",
    dia_chi_chi_tiet: "",
    phuong_xa: "",
    quan_huyen: "",
    thanh_pho: "",
  });

  const fromCheckout = params.fromCheckout === "true";

  // ✅ Khởi tạo user khi component mount
  useEffect(() => {
    initializeUser();
  }, []);

  const initializeUser = async () => {
    try {
      // 1. Ưu tiên lấy từ params (nếu có)
      const paramUserId = params.nguoiDungId;
      if (paramUserId && paramUserId !== "undefined") {
        const userId = Number(paramUserId);
        if (!isNaN(userId) && userId > 0) {
          setNguoiDungId(userId);
          console.log("✅ Sử dụng userId từ params:", userId);
          setInitializing(false);
          return;
        }
      }

      // 2. Lấy từ UserSession
      const userId = await UserSession.getUserId();
      if (userId) {
        setNguoiDungId(userId);
        console.log("✅ Sử dụng userId từ UserSession:", userId);
      } else {
        console.warn("⚠️ Không tìm thấy user_id");
        Alert.alert("Thông báo", "Vui lòng đăng nhập lại", [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]);
      }
    } catch (error) {
      console.error("❌ Lỗi khi khởi tạo user:", error);
      Alert.alert("Lỗi", "Không thể tải thông tin người dùng");
    } finally {
      setInitializing(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.ten_nhan.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập tên người nhận");
      return false;
    }
    if (!formData.so_dien_thoai.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập số điện thoại");
      return false;
    }
    if (formData.so_dien_thoai.length < 10) {
      Alert.alert("Thông báo", "Số điện thoại không hợp lệ");
      return false;
    }
    if (!formData.dia_chi_chi_tiet.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập địa chỉ chi tiết");
      return false;
    }
    if (!formData.phuong_xa.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập phường/xã");
      return false;
    }
    if (!formData.quan_huyen.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập quận/huyện");
      return false;
    }
    if (!formData.thanh_pho.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập thành phố");
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    // ✅ Kiểm tra nguoiDungId
    if (!nguoiDungId) {
      Alert.alert("Lỗi", "Không tìm thấy thông tin người dùng");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/address`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nguoi_dung_id: nguoiDungId,
          ...formData,
        }),
      });

      const data = await response.json();

      if (data.success) {
        const newAddress: Address = {
          id: data.data.id || data.data.insertId,
          ...formData,
        };

        Alert.alert("Thành công", "Đã thêm địa chỉ thành công!", [
          {
            text: "OK",
            onPress: () => {
              // Quay về checkout với địa chỉ mới
              if (fromCheckout) {
                router.push({
                  pathname: `/payment/PaymentScreen`,
                  params: {
                    nguoiDungId: nguoiDungId.toString(),
                    selectedAddress: JSON.stringify(newAddress),
                  },
                });
              } else {
                router.back();
              }
            },
          },
        ]);
      } else {
        Alert.alert("Lỗi", data.message || "Không thể thêm địa chỉ");
      }
    } catch (error) {
      console.error("❌ Lỗi khi thêm địa chỉ:", error);
      Alert.alert("Lỗi", "Không thể thêm địa chỉ. Vui lòng thử lại");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Loading state khi đang khởi tạo
  if (initializing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thêm địa chỉ mới</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Form */}
        <View style={styles.form}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Tên người nhận <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập tên người nhận"
              value={formData.ten_nhan}
              onChangeText={(value) => handleChange("ten_nhan", value)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Số điện thoại <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập số điện thoại"
              value={formData.so_dien_thoai}
              onChangeText={(value) => handleChange("so_dien_thoai", value)}
              keyboardType="phone-pad"
              maxLength={11}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Địa chỉ chi tiết <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Số nhà, tên đường..."
              value={formData.dia_chi_chi_tiet}
              onChangeText={(value) => handleChange("dia_chi_chi_tiet", value)}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Phường/Xã <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập phường/xã"
              value={formData.phuong_xa}
              onChangeText={(value) => handleChange("phuong_xa", value)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Quận/Huyện <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập quận/huyện"
              value={formData.quan_huyen}
              onChangeText={(value) => handleChange("quan_huyen", value)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Thành phố <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập thành phố"
              value={formData.thanh_pho}
              onChangeText={(value) => handleChange("thanh_pho", value)}
            />
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <Ionicons name="checkmark-circle" size={20} color="#FFF" />
              <Text style={styles.submitButtonText}>Xác nhận</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
  },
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
  form: { backgroundColor: "#FFF", padding: 16, marginTop: 10 },
  formGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "600", color: "#333", marginBottom: 8 },
  required: { color: "#FF6B6B" },
  input: {
    backgroundColor: "#F9F9F9",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: "#333",
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  textArea: { minHeight: 80, textAlignVertical: "top" },
  footer: { backgroundColor: "#FFF", padding: 16, borderTopWidth: 1, borderTopColor: "#E5E5E5" },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FF6B6B",
    paddingVertical: 14,
    borderRadius: 8,
  },
  submitButtonDisabled: { backgroundColor: "#FFB8C1" },
  submitButtonText: { fontSize: 16, fontWeight: "600", color: "#FFF" },
});

export default AddAddressScreen;
