import axios from "axios";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import UserSession from "../../utils/userSession";
import { useCart as useCartContext } from "../../contexts/CartContext";
import useUserId from "@/src/utils/useUserId";
import {
  ChangePasswordData,
  ChangePasswordResponse,
  UpdateUserData,
  UpdateUserResponse,
  User,
} from "./type";
import API_BASE_URL from "@/src/config/api";

// URL Backend

export const useAccount = (goAddress?: () => void) => {
  const [user, setUser] = useState<User | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const { resetCart } = useCartContext();

  // Edit Profile States
  const [editFullName, setEditFullName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [isLoadingUpdate, setIsLoadingUpdate] = useState(false);

  // Password States
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoadingPassword, setIsLoadingPassword] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  // Load user từ AsyncStorage
  const loadUser = async () => {
    const userData = await UserSession.getUser();
    if (userData) {
      setUser(userData);
      setEditFullName(userData.full_name || "");
      setEditPhone(userData.phone || "");
      setEditEmail(userData.email || "");
    }
  };


  // Đăng xuất
  const handleLogout = async () => {
    Alert.alert(
      "Xác nhận",
      "Bạn có chắc chắn muốn đăng xuất?",
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Đăng xuất",
          onPress: async () => {
            await UserSession.clearSession();
            resetCart();
            setUser(null);
          }
        }
      ]
    );
  };

  // Cập nhật thông tin profile - GỌI API
  const handleSaveProfile = async () => {
    if (!editFullName || !editPhone || !editEmail) {
      Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin");
      return;
    }

    if (!user) return;

    setIsLoadingUpdate(true);

    try {
      // Chuẩn bị dữ liệu gửi lên backend
      const updateData: UpdateUserData = {
        ho_ten: editFullName,
        sdt: editPhone,
        email: editEmail,
      };

      const response = await axios.put<UpdateUserResponse>(
        `${API_BASE_URL}/user/update/${user.user_id}`,
        updateData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );

      const result = response.data;

      if (result.success && result.data) {
        // Cập nhật user trong state và AsyncStorage
        const updatedUser: User = {
          user_id: user.user_id,
          email: result.data.email,
          full_name: result.data.ho_ten,
          phone: result.data.sdt,
          avatar: result.data.avatar || user.avatar,
        };

        await UserSession.updateUser(updatedUser);
        setUser(updatedUser);
        setShowEditModal(false);
        Alert.alert("Thành công", "Cập nhật thông tin thành công!");
      } else {
        Alert.alert("Lỗi", result.message || "Cập nhật thất bại");
      }
    } catch (error: any) {
      console.error("Update profile error:", error);

      if (axios.isAxiosError(error)) {
        if (error.code === "ECONNABORTED") {
          Alert.alert("Lỗi", "Kết nối timeout. Vui lòng thử lại.");
        } else if (error.response) {
          Alert.alert("Lỗi", error.response.data?.message || "Cập nhật thất bại");
        } else if (error.request) {
          Alert.alert("Lỗi", "Không thể kết nối đến server");
        } else {
          Alert.alert("Lỗi", error.message || "Có lỗi xảy ra");
        }
      } else {
        Alert.alert("Lỗi", "Có lỗi xảy ra. Vui lòng thử lại.");
      }
    } finally {
      setIsLoadingUpdate(false);
    }
  };

  // Xóa tài khoản
  const handleDeleteAccount = () => {
    Alert.alert(
      "Xóa tài khoản",
      "Bạn có chắc chắn muốn xóa tài khoản? Hành động này không thể hoàn tác.",
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Xóa",
          style: "destructive",
          onPress: async () => {
            await UserSession.clearSession();
            setUser(null);
            setShowEditModal(false);
            Alert.alert("Thành công", "Đã xóa tài khoản");
          }
        }
      ]
    );
  };

  // Đổi mật khẩu - GỌI API
  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Lỗi", "Mật khẩu mới không khớp");
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert("Lỗi", "Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    if (!user) return;

    setIsLoadingPassword(true);

    try {
      const passwordData: ChangePasswordData = {
        user_id: user.user_id,
        mat_khau_cu: oldPassword,
        mat_khau_moi: newPassword,
      };

      const response = await axios.post<ChangePasswordResponse>(
        `${API_BASE_URL}/auth/reset-password`,
        passwordData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );

      const result = response.data;

      if (result.success) {
        Alert.alert("Thành công", "Đổi mật khẩu thành công!");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setShowPasswordModal(false);
      } else {
        Alert.alert("Lỗi", result.message || "Đổi mật khẩu thất bại");
      }
    } catch (error: any) {
      console.error("Change password error:", error);

      if (axios.isAxiosError(error)) {
        if (error.code === "ECONNABORTED") {
          Alert.alert("Lỗi", "Kết nối timeout. Vui lòng thử lại.");
        } else if (error.response) {
          Alert.alert("Lỗi", error.response.data?.message || "Đổi mật khẩu thất bại");
        } else if (error.request) {
          Alert.alert("Lỗi", "Không thể kết nối đến server");
        } else {
          Alert.alert("Lỗi", error.message || "Có lỗi xảy ra");
        }
      } else {
        Alert.alert("Lỗi", "Có lỗi xảy ra. Vui lòng thử lại.");
      }
    } finally {
      setIsLoadingPassword(false);
    }
  };

  // Xử lý khi click vào "Địa chỉ giao hàng"
  const handleGoAddress = () => {
    if (user) {
      goAddress && goAddress();
    } else {
      Alert.alert("Thông báo", "Vui lòng đăng nhập để sử dụng tính năng này");
    }
  };

  return {
    user,
    showEditModal,
    setShowEditModal,
    showPasswordModal,
    setShowPasswordModal,
    editFullName,
    setEditFullName,
    editPhone,
    setEditPhone,
    editEmail,
    setEditEmail,
    oldPassword,
    setOldPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    isLoadingUpdate,
    isLoadingPassword,
    handleLogout,
    handleSaveProfile,
    handleDeleteAccount,
    handleChangePassword,
    handleGoAddress,
  };
};