// hooks/useFavorites.ts
import { useCallback, useState } from "react";
import { Alert } from "react-native";
import API_BASE_URL from "../../config/api";
import UserSession from "../../utils/userSession";

export interface Product {
  id: number;
  ten_san_pham: string;
  hinh_anh: string;
  gia: number;
  gia_goc?: number;
  danh_gia?: number;
  so_luong_danh_gia?: number;
  con_hang: boolean;
  danh_muc?: string;
  so_luong_ton?: number;
  mo_ta?: string;
  phan_tram_tiet_kiem?: number;
  co_giam_gia: boolean;
}

export interface UseFavoritesReturn {
  favoriteItems: Product[];
  loading: boolean;
  error: string | null;
  fetchFavorites: () => Promise<void>;
  removeFavorite: (san_pham_id: number) => Promise<boolean>;
  addToCart: (san_pham_id: number, so_luong?: number) => Promise<boolean>;
  updateCart: (san_pham_id: number, so_luong: number) => Promise<boolean>;
  searchFavorites: (query: string, category?: string) => Product[];
}

export const useFavorites = (): UseFavoritesReturn => {
  const [favoriteItems, setFavoriteItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Lấy danh sách ID sản phẩm yêu thích từ API favorite
  const fetchFavoriteProductIds = async (): Promise<number[]> => {
    try {
      const user_id = await UserSession.getUserId();

      if (!user_id) {
        Alert.alert("Lỗi", "Vui lòng đăng nhập");
        return [];
      }

      console.log("✅ Fetch favorites for user_id:", user_id);

      const response = await fetch(`${API_BASE_URL}/favorite?nguoi_dung_id=${user_id}`);

      const data = await response.json();

      if (data.success && Array.isArray(data.data)) {
        return data.data.map((item: any) => item.san_pham_id);
      }

      return [];
    } catch (err) {
      console.error("❌ fetchFavoriteProductIds error:", err);
      return [];
    }
  };

  // Lấy thông tin chi tiết sản phẩm từ API products
  const fetchProductDetails = async (productIds: number[]): Promise<Product[]> => {
    try {
      if (productIds.length === 0) return [];

      // Lấy tất cả sản phẩm từ API
      const response = await fetch(`${API_BASE_URL}/category/products`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      // API products trả về: { "success": true, "data": [...] }
      if (data.success && Array.isArray(data.data)) {
        // Lọc chỉ lấy các sản phẩm có ID nằm trong danh sách yêu thích
        const favoriteProducts = data.data.filter((product: any) => productIds.includes(product.id));

        // Format dữ liệu sản phẩm
        const formattedProducts: Product[] = favoriteProducts.map((product: any) => ({
          id: product.id,
          ten_san_pham: product.ten,
          hinh_anh: product.anh_url,
          gia: product.gia_hien_tai,
          gia_goc: product.gia_goc,
          danh_gia: product.danh_gia, // Có thể thêm từ API khác
          so_luong_danh_gia: product.so_luong_danh_gia, // Có thể thêm từ API khác
          con_hang: product.trang_thai === "còn hàng",
          danh_muc: getCategoryName(product.danh_muc_id), // Chuyển đổi ID sang tên danh mục
          so_luong_ton: product.so_luong_ton, // Có thể thêm từ API khác
          mo_ta: product.mo_ta,
          phan_tram_tiet_kiem: product.phan_tram_tiet_kiem,
          co_giam_gia: product.co_giam_gia,
        }));

        return formattedProducts;
      }

      return [];
    } catch (err: any) {
      console.error("Lỗi khi lấy thông tin sản phẩm:", err);
      throw err;
    }
  };

  // Hàm helper để chuyển đổi danh_muc_id sang tên danh mục
  const getCategoryName = (categoryId: number): string => {
    const categories: Record<number, string> = {
      1: "Gà rán",
      2: "Burger",
      3: "Combo",
      4: "BestSeller",
      5: "Khuyến Mại",
    };
    return categories[categoryId] || "Khác";
  };

  // Lấy danh sách yêu thích
  const fetchFavorites = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Bước 1: Lấy danh sách ID sản phẩm yêu thích
      const favoriteIds = await fetchFavoriteProductIds();

      if (favoriteIds.length === 0) {
        setFavoriteItems([]);
        return;
      }

      // Bước 2: Lấy thông tin chi tiết của các sản phẩm yêu thích
      const products = await fetchProductDetails(favoriteIds);

      setFavoriteItems(products);
    } catch (err: any) {
      console.error("Lỗi khi lấy danh sách yêu thích:", err);
      setError(err.message || "Không thể tải danh sách yêu thích");
      setFavoriteItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Xóa sản phẩm khỏi yêu thích
  const removeFavorite = async (san_pham_id: number): Promise<boolean> => {
    try {
      const user_id = await UserSession.getUserId(); // Thay thế bằng ID người dùng thực tế

      if (!user_id) {
        Alert.alert("Lỗi", "Vui lòng đăng nhập");
        return false;
      }

      const response = await fetch(`${API_BASE_URL}/favorite/${san_pham_id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          nguoi_dung_id: user_id,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.success) {
        // Cập nhật state local
        setFavoriteItems((prev) => prev.filter((item) => item.id !== san_pham_id));
        Alert.alert("Thành công", "Đã xóa khỏi danh sách yêu thích");
        return true;
      } else {
        throw new Error(data.message || "Không thể xóa sản phẩm");
      }
    } catch (err: any) {
      console.error("Lỗi khi xóa yêu thích:", err);
      Alert.alert("Lỗi", err.message || "Không thể xóa sản phẩm khỏi yêu thích");
      return false;
    }
  };

  // Cập nhật số lượng sản phẩm trong giỏ hàng
  const updateCart = async (san_pham_id: number, so_luong: number): Promise<boolean> => {
    try {
      const user_id = await UserSession.getUserId(); // thay bằng user thật sau

      if (!user_id) {
        Alert.alert("Lỗi", "Vui lòng đăng nhập");
        return false;
      }

      const response = await fetch(`${API_BASE_URL}/cart/update-product/${user_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          nguoi_dung_id: user_id,
          san_pham_id,
          so_luong,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        Alert.alert("Thành công", "Đã cập nhật giỏ hàng");
        return true;
      } else {
        throw new Error(data.message || "Không thể cập nhật giỏ hàng");
      }
    } catch (err: any) {
      console.error("Lỗi khi cập nhật giỏ hàng:", err);
      Alert.alert("Lỗi", err.message || "Không thể cập nhật giỏ hàng");
      return false;
    }
  };

  // Thêm vào giỏ hàng
  const addToCart = async (san_pham_id: number, so_luong: number = 1): Promise<boolean> => {
    try {
      const user_id = await UserSession.getUserId(); // Thay thế bằng ID người dùng thực tế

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

  // Tìm kiếm và lọc sản phẩm
  const searchFavorites = (query: string, category?: string): Product[] => {
    let filtered = favoriteItems;

    // Lọc theo tìm kiếm
    if (query.trim()) {
      const searchLower = query.toLowerCase();
      filtered = filtered.filter((item) => item.ten_san_pham.toLowerCase().includes(searchLower));
    }

    // Lọc theo danh mục
    if (category && category !== "Tất cả") {
      filtered = filtered.filter((item) => item.danh_muc?.toLowerCase() === category.toLowerCase());
    }

    return filtered;
  };

  return {
    favoriteItems,
    loading,
    error,
    fetchFavorites,
    removeFavorite,
    addToCart,
    updateCart,
    searchFavorites,
  };
};
