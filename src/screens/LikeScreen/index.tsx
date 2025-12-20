// screens/LikeScreen.tsx
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Animated, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { useCart } from "../../contexts/CartContext";
import { formatCategoryName, formatPrice, getCategoryColor } from "../../utils/formatHelper";
import CategoryFilter from "../LikeScreen/CategoryFilter";
import DeleteConfirmationModal from "../LikeScreen/DeleteConfirmationModal";
import EmptyFavorites from "../LikeScreen/EmptyFavorites";
import { useFavorites } from "../LikeScreen/hook";
import ProductCard from "../LikeScreen/ProductCard";
import SearchBar from "../LikeScreen/SearchBar";

const LikeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tất cả");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState<boolean>(false);
  const [itemToDelete, setItemToDelete] = useState<any>(null);
  const fadeAnim = useState(new Animated.Value(0))[0];

  const { setCartCount } = useCart();

  // Sử dụng custom hook
  const { favoriteItems, loading, error, fetchFavorites, removeFavorite, addToCart, searchFavorites } = useFavorites();

  // Animation khi màn hình load
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  // Fetch data khi component thay doi
  //useFocusEffect sẽ chạy mỗi lần màn hình được focus lại (quay về tab / stack).
  useFocusEffect(
    useCallback(() => {
      fetchFavorites();
    }, [])
  );

  // Lọc sản phẩm
  const filteredItems = searchFavorites(searchQuery, selectedCategory);

  // Xử lý xóa sản phẩm
  const handleDeleteItem = async () => {
    if (!itemToDelete) return;

    const success = await removeFavorite(itemToDelete.id);
    if (success) {
      setShowDeleteConfirmation(false);
      setItemToDelete(null);
    }
  };

  // Xử lý thêm vào giỏ hàng
  const handleAddToCart = async (item: any) => {
    await addToCart(item.id, 1);
    setCartCount((prev) => prev + 1);
  };

  // Xác nhận xóa
  const confirmDelete = (item: any) => {
    setItemToDelete(item);
    setShowDeleteConfirmation(true);
  };

  // Hiển thị loading
  if (loading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color="#ef4444" />
        <Text className="mt-4 text-gray-600">Đang tải danh sách yêu thích...</Text>
      </View>
    );
  }

  // Hiển thị lỗi
  if (error) {
    return (
      <View className="items-center justify-center flex-1 p-4 bg-white">
        <Text className="mb-4 text-center text-red-500">{error}</Text>
        <TouchableOpacity onPress={fetchFavorites} className="px-6 py-2 bg-red-500 rounded-lg">
          <Text className="text-white">Thử lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <>
      {/* Header */}
      <View className="flex flex-row px-6 py-4 bg-red-500 shadow-md shadow-red-500/40 rounded-b-3xl ">
        <View className="flex flex-row items-center justify-center w-full mt-8">
          <Text className="text-3xl font-bold tracking-wide text-white text-pretty">MIIU GARDEN</Text>
        </View>
      </View>

      <View className="flex-1 bg-transparent">
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />

        {favoriteItems.length === 0 ? (
          <EmptyFavorites onExplore={() => router.push(`/(tabs)/order`)} />
        ) : (
          <Animated.ScrollView
            style={{ opacity: fadeAnim }}
            contentContainerStyle={{ paddingBottom: 50, paddingTop: 15 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Search Bar */}
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              placeholder="Tìm kiếm trong yêu thích..."
            />

            {/* Category Filter - Cập nhật categories theo dữ liệu thực tế */}
            <CategoryFilter
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              categories={["Tất cả", "BestSeller", "Gà Giòn Vui Vẻ", "Mỳ Ý", "Gà Sốt Cay", "BURGER/Cơm", "Dessert", "Thức Uống"]}
            />

            {/* Products Grid */}
            <View className="px-4">
              <View className="flex-row flex-wrap justify-between">
                {filteredItems.length === 0 ? (
                  <View className="items-center w-full py-10">
                    <Text className="text-lg text-center text-gray-500">Không tìm thấy sản phẩm phù hợp</Text>
                  </View>
                ) : (
                  filteredItems.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      onAddToCart={handleAddToCart}
                      onDelete={confirmDelete}
                      formatPrice={formatPrice}
                      getCategoryColor={getCategoryColor}
                      formatCategoryName={formatCategoryName}
                    />
                  ))
                )}
              </View>
            </View>
          </Animated.ScrollView>
        )}

        {/* Delete Confirmation Modal */}
        <DeleteConfirmationModal
          visible={showDeleteConfirmation}
          itemName={itemToDelete?.ten_san_pham}
          onCancel={() => setShowDeleteConfirmation(false)}
          onConfirm={handleDeleteItem}
        />
      </View>
    </>
  );
};

export default LikeScreen;
