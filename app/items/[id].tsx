import { useCart } from "@/src/contexts/CartContext";
import { formatPrice } from "@/src/utils/formatHelper";
import { router, useLocalSearchParams } from "expo-router";
import { Car, Heart, Minus, Plus, ShoppingCart, Tags, X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";
import UserSession from "../../src/utils/userSession";
import { addToCart, addToFavorites, getFavorites, getItemById, removeFromFavorites } from "./hook";
import Loading from "./Loading";

const ItemDetails = () => {
  const { id } = useLocalSearchParams();
  const [isLiked, setIsLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [loadingFavorite, setLoadingFavorite] = useState(false);

  const { cartCount, setCartCount } = useCart();

  const handleMinus = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    } else {
      Alert.alert("Số lượng không thể nhỏ hơn 1");
    }
  };

  const handlePlus = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = async (product: number, so_luong: number) => {
    const success = await addToCart(product, so_luong);
    if (success) {
      setCartCount((prev) => prev + so_luong);
    }
  };

  // Hàm xử lý khi nhấn vào nút tim
  const handleLikePress = async () => {
    if (!userId || !product) {
      Alert.alert("Thông báo", "Vui lòng đăng nhập để sử dụng tính năng này");
      return;
    }

    try {
      setLoadingFavorite(true);

      if (isLiked) {
        // Xóa khỏi danh sách yêu thích
        const result = await removeFromFavorites(userId, product.id);
        if (result.success) {
          setIsLiked(false);
          Alert.alert("Thành công", "Đã xóa khỏi danh sách yêu thích");
        } else {
          Alert.alert("Lỗi", result.message || "Không thể xóa khỏi yêu thích");
        }
      } else {
        // Thêm vào danh sách yêu thích
        const result = await addToFavorites(userId, product.id);
        if (result.success) {
          setIsLiked(true);
          Alert.alert("Thành công", "Đã thêm vào danh sách yêu thích");
        } else {
          Alert.alert("Lỗi", result.message || "Không thể thêm vào yêu thích");
        }
      }
    } catch (error) {
      console.error("Error handling favorite:", error);
      Alert.alert("Lỗi", "Có lỗi xảy ra khi thao tác với danh sách yêu thích");
    } finally {
      setLoadingFavorite(false);
    }
  };
  useEffect(() => {
    const loadUserId = async () => {
      const id = await UserSession.getUserId();
      setUserId(id ? id.toString() : null);
    };

    loadUserId();
  }, []);

  useEffect(() => {
    if (!id || !userId) return;

    const productId: string = Array.isArray(id) ? id[0] : id;

    const fetchProductAndCheckFavorite = async () => {
      try {
        setLoading(true);

        // Fetch sản phẩm
        const productData = await getItemById(productId);
        setProduct(productData);

        // Kiểm tra xem sản phẩm có trong danh sách yêu thích không
        try {
          const favoritesResponse = await getFavorites(userId);
          console.log("Favorites API response:", favoritesResponse);

          // Kiểm tra cấu trúc response
          if (favoritesResponse && Array.isArray(favoritesResponse)) {
            // API trả về: [{ "san_pham_id": 1 }, { "san_pham_id": 2 }, ...]
            const isProductInFavorites = favoritesResponse.some((fav: any) => {
              // Chuyển đổi cả hai về string để so sánh
              const favProductId = fav.san_pham_id?.toString();
              const currentProductId = productData.id?.toString();
              return favProductId === currentProductId;
            });
            console.log("Product ID:", productData.id);
            console.log("Is product in favorites?", isProductInFavorites);
            setIsLiked(isProductInFavorites);
          } else {
            console.log("Favorites data is not an array:", favoritesResponse);
            setIsLiked(false);
          }
        } catch (error) {
          console.log("Không thể lấy danh sách yêu thích:", error);
          setIsLiked(false);
        }
      } catch (error) {
        console.log("Không load được sản phẩm:", error);
        Alert.alert("Lỗi", "Không thể tải thông tin sản phẩm");
      } finally {
        setLoading(false);
      }
    };

    fetchProductAndCheckFavorite();
  }, [id, userId]);

  if (loading) {
    return <Loading />;
  }

  return (
    <View className="flex-1 bg-[#f9edf5]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 5,
          paddingTop: 50,
          paddingBottom: 65,
        }}
      >
        <View className="relative w-full h-72">
          {/* IMAGE */}
          <Image
            className="w-full h-full rounded-3xl"
            resizeMode="cover"
            source={{
              uri: product.anh_url,
            }}
          />

          {/* OVERLAY BUTTONS */}
          <View className="absolute flex-row justify-between top-4 left-4 right-4">
            {/* CLOSE */}
            <Pressable
              onPress={() => router.back()}
              className="items-center justify-center w-10 h-10 rounded-full bg-black/30"
            >
              <X size={22} color="white" />
            </Pressable>

            {/* HEART */}
            <Pressable
              onPress={handleLikePress}
              disabled={loadingFavorite}
              className={`items-center justify-center w-10 h-10 rounded-full ${isLiked ? "bg-red-500" : "bg-black/30"}`}
            >
              {loadingFavorite ? (
                <View className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin" />
              ) : (
                <Heart size={22} color="white" fill={isLiked ? "white" : "none"} />
              )}
            </Pressable>
          </View>
        </View>

        {/* Chi tiet san pham */}
        <View>
          <View className="flex flex-row items-start justify-between px-5 mt-8">
            <View className="">
              {/* TÊN SẢN PHẨM */}
              <Text className="text-2xl font-bold text-gray-900">{product.ten}</Text>

              {/* THÔNG TIN PHỤ */}
              <View className="flex flex-col gap-3 mt-4">
                {/* ĐÃ BÁN */}
                <View className="flex flex-row items-center gap-3">
                  <ShoppingCart size={16} color="#6b7280" />
                  <Text className="text-sm text-gray-600">
                    Đã bán <Text className="text-base font-semibold text-gray-800 underline">{product.so_lan_ban}</Text>{" "}
                    sản phẩm
                  </Text>
                </View>

                {/* GIAO HÀNG */}
                <View className="flex flex-row items-center gap-3">
                  <Car size={16} color="#22c55e" />
                  <Text className="text-sm text-gray-600">
                    Giao hàng miễn phí • Nhận trong <Text className="font-semibold text-gray-800">30 phút</Text>
                  </Text>
                </View>

                {/* Trạng thái */}
                <View className="flex flex-row items-center gap-4">
                  <View
                    className={`w-3 h-3 ml-1 rounded-full ${
                      product.trang_thai === "còn hàng" ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  <Text
                    className={`text-sm font-medium ${
                      product.trang_thai === "còn hàng" ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {product.trang_thai}
                  </Text>
                </View>
              </View>
            </View>

            {/* KIEM TRA XEM CO GIAM GIA KHONG */}
            <View className="flex flex-col items-start justify-center">
              {formatPrice(product.gia_sau_giam) ? (
                <>
                  {/* GIÁ SAU GIẢM */}
                  <Text className="text-xl font-bold text-red-400">{formatPrice(product.gia_sau_giam)}</Text>

                  {/* GIÁ GỐC + TAG */}
                  <View className="flex flex-row items-center mt-1">
                    <Tags color="#ff4538" size={16} />
                    <Text className="ml-1 text-sm text-gray-400 line-through">{formatPrice(product.gia)}</Text>
                  </View>
                </>
              ) : (
                /* CHỈ HIỂN THỊ GIÁ THƯỜNG */
                <Text className="text-xl font-bold text-gray-800">{formatPrice(product.gia)}</Text>
              )}
            </View>
          </View>

          <View className="flex flex-col px-5 mt-6">
            <Text className="text-xl font-bold">Mô tả sản phẩm</Text>
            <Text className="mt-2 text-sm text-gray-600">{product.mo_ta}</Text>
          </View>
        </View>
      </ScrollView>

      <View className="w-full h-40 px-3 py-1.5 bg-white shadow">
        {product.gia_sau_giam ? (
          <Text className="mt-2 text-lg font-medium text-gray-600">
            Bạn đã tiết kiệm được
            <Text className="text-lg text-red-400">
              {" "}
              {formatPrice((product.gia - product.gia_sau_giam) * quantity)}
            </Text>{" "}
            sau khi giảm giá
          </Text>
        ) : (
          <Text className="mt-2 text-lg font-medium text-gray-600">Vui lòng chọn số lượng bạn muốn mua</Text>
        )}

        <View className="flex flex-row items-center justify-between gap-4 mt-4">
          {/* QUANTITY CONTROLS */}
          <View className="flex flex-row items-center justify-center gap-3">
            <Pressable className="transition-all px-2.5 py-2.5 bg-rose-300 rounded-lg" onPress={handleMinus}>
              <Minus size={18} color={"white"} />
            </Pressable>
            <Text className="text-base font-medium bg-[#ffebe0] px-5 py-2.5 rounded-lg">{quantity}</Text>
            <Pressable className="transition-all px-2.5 py-2.5 bg-rose-300 rounded-lg" onPress={handlePlus}>
              <Plus size={18} color={"white"} />
            </Pressable>
          </View>

          {/* ADD TO CART BUTTON */}
          <Pressable
            onPress={() => handleAddToCart(product.id, quantity)}
            className="flex flex-row items-center justify-center flex-1 gap-3 px-2 py-5 transition-all active:scale-95 rounded-2xl bg-rose-400"
          >
            <ShoppingCart size={20} color={"white"} />
            <Text className="text-base font-medium text-white">Thêm vào giỏ hàng</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default ItemDetails;
