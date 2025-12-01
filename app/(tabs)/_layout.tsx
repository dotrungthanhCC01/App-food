import { images } from "@/constants/images";
import { Tabs } from "expo-router";
import { CircleUser, Hamburger, Heart, History, HouseHeart } from "lucide-react-native";
import React from "react";
import { ImageBackground, Text, View } from "react-native";

const _layout = () => {
  // Component custom khi tab focus
  const TabBarFocusStyle = ({ icon, title }: any) => {
    return (
      <ImageBackground
        source={images.highlight}
        className="flex flex-row items-start justify-center flex-1 min-w-[100px] rounded-full min-h-16 overflow-hidden "
      >
        <View className="flex-col items-center justify-center mt-3">
          {icon}
          <Text className="text-xs font-semibold text-red-600">{title}</Text>
        </View>
      </ImageBackground>
    );
  };

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: { width: "100%", height: "100%", justifyContent: "center", alignItems: "center" },
        tabBarStyle: {
          backgroundColor: "#ffebe0",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 10,
          height: 45,
          shadowColor: "#000",
          overflow: "hidden",
          position: "absolute",
          borderWidth: 1,
          borderColor: "#ff4538",
        },
      }}
    >
      {/* Trang chủ */}
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <TabBarFocusStyle icon={<HouseHeart size={24} color="#ff4538" />} title="Trang chủ" />
            ) : (
              <HouseHeart size={24} color="#888" />
            ),
        }}
      />

      {/* Lịch sử */}
      <Tabs.Screen
        name="history"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <TabBarFocusStyle icon={<History size={24} color="#ff4538" />} title="Lịch sử" />
            ) : (
              <History size={24} color="#888" />
            ),
        }}
      />

      {/* Đặt hàng */}
      <Tabs.Screen
        name="order"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <TabBarFocusStyle icon={<Hamburger size={24} color="#ff4538" />} title="Đặt hàng" />
            ) : (
              <Hamburger size={24} color="#888" />
            ),
        }}
      />

      {/* Yêu thích */}
      <Tabs.Screen
        name="likeList"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <TabBarFocusStyle icon={<Heart size={24} color="#ff4538" />} title="Yêu thích" />
            ) : (
              <Heart size={24} color="#888" />
            ),
        }}
      />

      {/* Tài khoản */}
      <Tabs.Screen
        name="account"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <TabBarFocusStyle icon={<CircleUser size={24} color="#ff4538" />} title="Tài khoản" />
            ) : (
              <CircleUser size={24} color="#888" />
            ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
