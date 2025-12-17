import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

const Loading = () => {
  return (
    <View className="items-center justify-center flex-1 bg-white">
      <ActivityIndicator size="large" color="#ef4444" />
      <Text className="mt-4 text-gray-600">Đang tải dữ liệu sản phẩm...</Text>
    </View>
  );
};

export default Loading;
