// App-Food/src/screens/register/hook.ts

import axios from "axios";
import { useState } from "react";
import { Alert } from "react-native";
import { RegisterFormData, RegisterResponse } from "./type";

// URL Backend
const API_BASE_URL = "http://192.168.1.131:5000/api";  // ✅ ĐÚNG
export const useRegister = (goLogin?: () => void) => {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);



  // Validate form
  const validateForm = (): boolean => {
    if (!fullName || !phone || !email || !password) {
      Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin");
      return false;
    }

    if (phone.length < 10) {
      Alert.alert("Lỗi", "Số điện thoại không hợp lệ");
      return false;
    }

    if (!email.includes("@")) {
      Alert.alert("Lỗi", "Email không hợp lệ");
      return false;
    }

    if (password.length < 6) {
      Alert.alert("Lỗi", "Mật khẩu phải có ít nhất 6 ký tự");
      return false;
    }

    return true;
  };

  // Hàm gọi API đăng ký
  const handleRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Chuẩn bị dữ liệu gửi lên backend
      const registerData: RegisterFormData = {
        ho_ten: fullName,
        sdt: phone,
        email: email,
        mat_khau: password,
      };

      const response = await axios.post<RegisterResponse>(
        `${API_BASE_URL}/auth/register`,
        registerData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );

      const result = response.data;

      if (result.success) {
        Alert.alert(
          "Thành công",
          "Đăng ký thành công! Vui lòng đăng nhập.",
          [
            {
              text: "OK",
              onPress: () => goLogin && goLogin(),
            },
          ]
        );
      } else {
        Alert.alert("Lỗi", result.message || "Đăng ký thất bại");
      }
    } catch (error: any) {
      console.error("Register error:", error);
      
      if (axios.isAxiosError(error)) {
        if (error.code === "ECONNABORTED") {
          Alert.alert("Lỗi", "Kết nối timeout. Vui lòng thử lại.");
        } else if (error.response) {
          Alert.alert("Lỗi", error.response.data?.message || "Đăng ký thất bại");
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
    fullName,
    setFullName,
    phone,
    setPhone,
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    isLoading,
    handleRegister,
  };
};