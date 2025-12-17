// components/EmptyFavorites.tsx
import { Heart } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface EmptyFavoritesProps {
  onExplore: () => void;
}

const EmptyFavorites: React.FC<EmptyFavoritesProps> = ({ onExplore }) => {
  return (
    <View className="items-center justify-center flex-1 px-8 ">
      <View className="items-center">
        <View className="items-center justify-center w-32 h-32 mb-6 rounded-full bg-red-50">
          <Heart size={60} color="#ff6b6b" fill="#ff6b6b" />
        </View>
        <Text className="mb-3 text-2xl font-bold text-center text-gray-800">Danh sách yêu thích trống</Text>
        <Text className="mb-8 text-base leading-6 text-center text-gray-600">
          Hãy thêm những sản phẩm bạn yêu thích vào đây để xem lại sau
        </Text>
        <TouchableOpacity className="px-8 py-4 bg-red-500 shadow-lg rounded-2xl shadow-red-500/30" onPress={onExplore}>
          <Text className="text-lg font-semibold text-white">Khám phá sản phẩm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EmptyFavorites;
