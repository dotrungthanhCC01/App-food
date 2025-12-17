// components/ProductCard.tsx
import { router } from "expo-router";
import { Heart, Plus, Tags } from "lucide-react-native";
import React, { memo } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface ProductCardProps {
  item: any;
  onAddToCart: (item: any) => void;
  onPress?: () => void;
  onDelete: (item: any) => void;
  formatPrice: (price: number) => string;
  getCategoryColor: (category?: string) => string;
  formatCategoryName: (category?: string) => string;
}

const ProductCard: React.FC<ProductCardProps> = memo(
  ({ item, onAddToCart, onDelete, formatPrice, getCategoryColor, formatCategoryName, onPress }) => {
    // Kiểm tra có giảm giá không
    const hasDiscount = item.co_giam_gia;

    return (
      <TouchableOpacity
        onPress={() => {
          router.push(`/items/${item.id}`);
        }}
        className="w-[48%] mb-5 bg-white rounded-3xl shadow-lg shadow-gray-300/50 overflow-hidden border border-red-200"
        style={{
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.1,
          shadowRadius: 16,
          elevation: 8,
        }}
      >
        {/* Product Image */}
        <View className="relative">
          <Image source={item.hinh_anh} className="w-full h-40" resizeMode="cover" />

          {/* Stock Status */}
          {!item.con_hang && (
            <View className="absolute inset-0 items-center justify-center bg-black/50">
              <Text className="text-sm font-bold text-white">HẾT HÀNG</Text>
            </View>
          )}

          {/* Discount Badge */}
          {hasDiscount && item.phan_tram_tiet_kiem && item.phan_tram_tiet_kiem > 0 && (
            <View className="absolute px-2 py-1 bg-red-500 rounded-full top-3 left-3">
              <Text className="text-xs font-bold text-white">-{item.phan_tram_tiet_kiem}%</Text>
            </View>
          )}

          {/* Category Badge */}
          {item.danh_muc && (
            <View
              className={`absolute px-2 py-1 rounded-full ${hasDiscount ? "top-10 left-3" : "top-3 left-3"}`}
              style={{ backgroundColor: getCategoryColor(item.danh_muc) }}
            >
              <Text className="text-xs font-semibold text-white">{formatCategoryName(item.danh_muc)}</Text>
            </View>
          )}

          {/* Action Buttons */}
          <View className="absolute space-y-2 top-3 right-3">
            <TouchableOpacity
              onPress={() => onDelete(item)}
              className="items-center justify-center w-8 h-8 rounded-full bg-white/90"
            >
              <Heart size={16} color="#ff6b6b" fill="#ff6b6b" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Product Info */}
        <View className="p-3">
          <Text className="mb-2 text-sm font-bold text-gray-800" numberOfLines={2}>
            {item.ten_san_pham}
          </Text>

          {/* Description */}
          {item.mo_ta && (
            <Text className="mb-2 text-xs text-gray-500" numberOfLines={1}>
              {item.mo_ta}
            </Text>
          )}

          {/* Price */}
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-base font-bold text-red-500">{formatPrice(item.gia)}</Text>
              {hasDiscount && item.gia_goc && (
                <View className="flex flex-row items-center justify-center gap-1.5 mt-1">
                  <Tags color="#ff4538" size={14} />
                  <Text className="text-xs text-gray-400 line-through">{formatPrice(item.gia_goc)}</Text>
                </View>
              )}
            </View>

            <TouchableOpacity
              onPress={() => onAddToCart(item)}
              disabled={!item.con_hang}
              className={`w-8 h-8 rounded-full items-center justify-center ${
                item.con_hang ? "bg-red-500" : "bg-gray-300"
              }`}
            >
              <Plus size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  }
);

ProductCard.displayName = "ProductCard";

export default ProductCard;
