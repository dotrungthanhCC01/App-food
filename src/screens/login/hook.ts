// App-Food/src/screens/login/hook.ts

import axios from "axios";
import { useState } from "react";
import { Alert } from "react-native";
import UserSession from "../../utils/userSession";
import { LoginResponse, UserData } from "./type";

// URL Backend
const API_BASE_URL = "http://192.168.1.3:5000/api";

export const useLogin = (goBack?: () => void) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Hàm validate form
  const validateForm = (): boolean => {
    if (!email || !password) {
      Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin");
      return false;
    }

    if (!email.includes("@")) {
      Alert.alert("Lỗi", "Email không hợp lệ");
      return false;
    }

    return true;
  };

  // Hàm gọi API đăng nhập
  const handleLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const url = `${API_BASE_URL}/auth/login`;
      const requestData = {
        email: email,
        mat_khau: password,
      };

      // ✅ THÊM LOG
      console.log("🔥 REQUEST URL:", url);
      console.log("📦 REQUEST DATA:", requestData);

      const response = await axios.post<LoginResponse>(url, requestData, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 10000,
      });

      // ✅ THÊM LOG
      console.log("✅ RESPONSE STATUS:", response.status);
      console.log("✅ RESPONSE DATA:", JSON.stringify(response.data, null, 2));

      const result = response.data;

      if (result.success && result.data) {
        // ✅ THÊM LOG
        console.log("👤 BACKEND USER DATA:", result.data);

        const userData: UserData = {
          user_id: result.data.id,
          email: result.data.email,
          full_name: result.data.ho_ten,
          phone: result.data.sdt,
          avatar: result.data.avatar || "https://i.pravatar.cc/150",
        };

        // ✅ THÊM LOG
        console.log("💾 MAPPED USER DATA:", userData);

        await UserSession.saveUser(userData);

        Alert.alert("Thành công", "Đăng nhập thành công!", [
          {
            text: "OK",
            onPress: () => goBack && goBack(),
          },
        ]);
      } else {
        Alert.alert("Lỗi", result.message || "Đăng nhập thất bại");
      }
    } catch (error: any) {
      // ✅ THÊM LOG CHI TIẾT
      console.error("❌ LOGIN ERROR:");
      console.error("Error message:", error.message);
      console.error("Error code:", error.code);
      console.error("Error config URL:", error.config?.url);
      console.error("Error config data:", error.config?.data);

      if (error.response) {
        console.error("❌ RESPONSE STATUS:", error.response.status);
        console.error("❌ RESPONSE DATA:", JSON.stringify(error.response.data, null, 2));
        console.error("❌ RESPONSE HEADERS:", error.response.headers);
      } else if (error.request) {
        console.error("❌ NO RESPONSE - Request was made but no response received");
        console.error("Request:", error.request);
      }

      if (axios.isAxiosError(error)) {
        if (error.code === "ECONNABORTED") {
          Alert.alert("Lỗi", "Kết nối timeout. Vui lòng thử lại.");
        } else if (error.response) {
          Alert.alert("Lỗi", error.response.data?.message || "Đăng nhập thất bại");
        } else if (error.request) {
          Alert.alert("Lỗi", "Không thể kết nối đến server. Vui lòng kiểm tra lại URL backend.");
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

  return {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    isLoading,
    handleLogin,
  };
};
