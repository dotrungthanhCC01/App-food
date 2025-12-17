import { useRouter } from "expo-router";
import { ShoppingCart } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useCart } from "../../contexts/CartContext";

const Header: React.FC = () => {
  const router = useRouter();
  const { cartCount } = useCart();

  const handleCartPress = () => {
    router.push("/cart");
  };
  return (
    <View className="bg-red-500 rounded-b-3xl">
      <View className="flex flex-row px-6 py-4 bg-red-500 shadow-lg rounded-b-3xl shadow-red-500/40">
        <View className="flex flex-row items-center justify-between w-full mt-8">
          <Text className="text-3xl font-bold tracking-wide text-white">MIIU GARDEN</Text>
          <View className="relative">
            <TouchableOpacity onPress={handleCartPress}>
              <ShoppingCart size={28} color="#fff" />
            </TouchableOpacity>

            {cartCount > 0 && (
              <View className="absolute items-center justify-center w-5 h-5 bg-white rounded-full -top-2 -right-2">
                <Text className="text-xs font-bold text-red-500">{cartCount}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default Header;
