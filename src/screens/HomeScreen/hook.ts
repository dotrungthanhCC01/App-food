import { Alert } from "react-native";
import API_BASE_URL from "../../config/api";
import UserSession from "../../utils/userSession";
export const getHomeProducts = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/category/products/sale`);

    if (!res.ok) {
      throw new Error("Không lấy được sản phẩm");
    }

    const data = await res.json();
    return data.data; // hoặc return data.data
  } catch (error) {
    console.error("Lỗi getHomeProducts:", error);
    throw error;
  }
};

// Thêm vào giỏ hàng
export const addToCart = async (san_pham_id: number, so_luong: number = 1): Promise<boolean> => {
  try {
    const user_id = await UserSession.getUserId();
    // Thay thế bằng ID người dùng thực tế

    if (!user_id) {
      Alert.alert("Lỗi", "Vui lòng đăng nhập");
      return false;
    }

    const response = await fetch(`${API_BASE_URL}/cart/add/${user_id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        nguoi_dung_id: user_id,
        san_pham_id: san_pham_id,
        so_luong: so_luong,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    if (data.success) {
      Alert.alert("Thành công", "Đã thêm vào giỏ hàng");
      return true;
    } else {
      throw new Error(data.message || "Không thể thêm vào giỏ hàng");
    }
  } catch (err: any) {
    console.error("Lỗi khi thêm vào giỏ hàng:", err);
    Alert.alert("Lỗi", err.message || "Không thể thêm vào giỏ hàng");
    return false;
  }
};
