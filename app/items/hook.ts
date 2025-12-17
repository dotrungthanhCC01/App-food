import API_BASE_URL from "@/src/config/api";
import { Alert } from "react-native";
import UserSession from "../../src/utils/userSession";

export const getItemById = async (itemId: number | string) => {
  try {
    console.log(`Fetching product: ${API_BASE_URL}/category/products/${itemId}`);
    const res = await fetch(`${API_BASE_URL}/category/products/${itemId}`);
    if (!res.ok) {
      throw new Error("Không lấy được sản phẩm");
    }
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Lỗi getItemById:", error);
    throw error;
  }
};

// Thêm các hàm cho favorite
export const getFavorites = async (userId: string) => {
  try {
    console.log(`Fetching favorites for user ${userId}`);
    const res = await fetch(`${API_BASE_URL}/favorite?nguoi_dung_id=${userId}`);

    if (!res.ok) {
      console.error(`API error: ${res.status} ${res.statusText}`);
      throw new Error("Không lấy được danh sách yêu thích");
    }

    const data = await res.json();
    console.log("Favorites API response:", data);

    // Trả về mảng từ data.data
    return data.data || [];
  } catch (error) {
    console.error("Lỗi getFavorites:", error);
    throw error;
  }
};

export const addToFavorites = async (userId: string, productId: string | number) => {
  try {
    console.log(`Adding to favorites: user=${userId}, product=${productId}`);

    const res = await fetch(`${API_BASE_URL}/favorite/${productId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nguoi_dung_id: userId }),
    });

    const data = await res.json();
    console.log("Add to favorites response:", data);

    if (!res.ok) {
      throw new Error(data.message || "Không thêm được vào yêu thích");
    }

    return data;
  } catch (error) {
    console.error("Lỗi addToFavorites:", error);
    throw error;
  }
};

export const removeFromFavorites = async (userId: string, productId: string | number) => {
  try {
    console.log(`Removing from favorites: user=${userId}, product=${productId}`);

    const res = await fetch(`${API_BASE_URL}/favorite/${productId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nguoi_dung_id: userId }),
    });

    const data = await res.json();
    console.log("Remove from favorites response:", data);

    if (!res.ok) {
      throw new Error(data.message || "Không xóa được khỏi yêu thích");
    }

    return data;
  } catch (error) {
    console.error("Lỗi removeFromFavorites:", error);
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
