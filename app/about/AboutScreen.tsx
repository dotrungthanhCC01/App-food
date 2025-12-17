import { router } from "expo-router";
import { ArrowLeft, Award, Clock, Mail, MapPin, Phone, Star, Users } from "lucide-react-native";
import React from "react";
import { Image, Linking, Pressable, ScrollView, Text, View } from "react-native";

const AboutScreen = () => {
  const openPhone = () => Linking.openURL("tel:0901234567");
  const openEmail = () => Linking.openURL("mailto:contact@miuugarden.com");
  const openMap = () => Linking.openURL("https://maps.google.com/?q=123+Duong+Am+Thuc+Quan+1+TPHCM");

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 pt-12 pb-8 bg-red-500 rounded-b-3xl">
        <View className="flex-row items-center justify-between mb-4">
          <Pressable
            onPress={() => router.back()}
            className="items-center justify-center w-10 h-10 rounded-full bg-white/20"
          >
            <ArrowLeft size={24} color="white" />
          </Pressable>
          <Text className="text-2xl font-bold text-white">Về Chúng Tôi</Text>
          <View className="w-10" />
        </View>

        <View className="items-center">
          <View className="items-center justify-center w-24 h-24 mb-4 bg-white rounded-full">
            <Image source={require("../../assets/images/logo.png")} className="w-16 h-16" />
          </View>
          <Text className="mb-2 text-3xl font-bold text-white">MIIU GARDEN</Text>
          <Text className="text-center text-white/90">Hương vị truyền thống - Phong cách hiện đại</Text>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 -mt-6" showsVerticalScrollIndicator={false}>
        {/* Giới thiệu */}
        <View className="p-6 mb-6 bg-white border border-gray-100 shadow-lg rounded-2xl">
          <Text className="mb-4 text-2xl font-bold text-gray-800">Chào mừng đến MIIU GARDEN</Text>
          <Text className="mb-3 text-gray-600">
            Thành lập từ năm 2015, MIIU GARDEN tự hào là điểm đến ẩm thực được yêu thích tại TP.HCM. Chúng tôi mang đến
            những món ăn ngon, chất lượng với giá cả hợp lý.
          </Text>
          <Text className="text-gray-600">
            Với phương châm Khách hàng là gia đình, mỗi món ăn đều được chế biến bằng cả tấm lòng.
          </Text>
        </View>

        {/* Tại sao chọn chúng tôi */}
        <View className="mb-6">
          <Text className="mb-4 text-2xl font-bold text-gray-800">Tại sao chọn MIIU GARDEN?</Text>
          <View className="space-y-4">
            <View className="flex-row items-center p-4 bg-gray-50 rounded-xl">
              <View className="items-center justify-center w-12 h-12 mr-4 bg-red-100 rounded-full">
                <Star size={24} color="#dc2626" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-800">Chất lượng hàng đầu</Text>
                <Text className="text-sm text-gray-600">Nguyên liệu tươi ngon, đảm bảo vệ sinh</Text>
              </View>
            </View>

            <View className="flex-row items-center p-4 bg-gray-50 rounded-xl">
              <View className="items-center justify-center w-12 h-12 mr-4 bg-red-100 rounded-full">
                <Users size={24} color="#dc2626" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-800">Phục vụ chuyên nghiệp</Text>
                <Text className="text-sm text-gray-600">Đội ngũ nhân viên thân thiện, nhiệt tình</Text>
              </View>
            </View>

            <View className="flex-row items-center p-4 bg-gray-50 rounded-xl">
              <View className="items-center justify-center w-12 h-12 mr-4 bg-red-100 rounded-full">
                <Award size={24} color="#dc2626" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-800">Giải thưởng uy tín</Text>
                <Text className="text-sm text-gray-600">Nhiều giải thưởng ẩm thực trong nước</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Thông tin liên hệ */}
        <View className="p-6 mb-6 bg-white border border-gray-100 shadow-lg rounded-2xl">
          <Text className="mb-6 text-2xl font-bold text-gray-800">Liên hệ với chúng tôi</Text>

          <View className="space-y-4">
            <Pressable onPress={openPhone} className="flex-row items-center">
              <View className="items-center justify-center w-12 h-12 mr-4 bg-red-100 rounded-full">
                <Phone size={24} color="#dc2626" />
              </View>
              <View>
                <Text className="text-gray-600">Điện thoại</Text>
                <Text className="text-lg font-bold text-gray-800">090 123 4567</Text>
              </View>
            </Pressable>

            <Pressable onPress={openEmail} className="flex-row items-center">
              <View className="items-center justify-center w-12 h-12 mr-4 bg-red-100 rounded-full">
                <Mail size={24} color="#dc2626" />
              </View>
              <View>
                <Text className="text-gray-600">Email</Text>
                <Text className="text-lg font-bold text-gray-800">contact@miuugarden.com</Text>
              </View>
            </Pressable>

            <Pressable onPress={openMap} className="flex-row items-center">
              <View className="items-center justify-center w-12 h-12 mr-4 bg-red-100 rounded-full">
                <MapPin size={24} color="#dc2626" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-600">Địa chỉ</Text>
                <Text className="text-lg font-bold text-gray-800">123 Đường Ẩm Thực, Quận 1, TP.HCM</Text>
              </View>
            </Pressable>

            <View className="flex-row items-center">
              <View className="items-center justify-center w-12 h-12 mr-4 bg-red-100 rounded-full">
                <Clock size={24} color="#dc2626" />
              </View>
              <View>
                <Text className="text-gray-600">Giờ mở cửa</Text>
                <Text className="text-lg font-bold text-gray-800">7:00 - 22:00 (T2 - CN)</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Lời kết */}
        <View className="p-6 mb-8 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl">
          <Text className="mb-4 text-2xl font-bold text-center text-white">Cảm ơn bạn!</Text>
          <Text className="mb-6 text-center text-white/90">
            Chúng tôi rất mong được đón tiếp và phục vụ bạn tại MIIU GARDEN. Hãy đến và trải nghiệm hương vị tuyệt vời
            cùng chúng tôi!
          </Text>

          <View className="flex-row justify-center space-x-4">
            <Pressable onPress={() => router.push("/")} className="flex-1 py-3 bg-white rounded-xl">
              <Text className="font-bold text-center text-red-600">Đặt món ngay</Text>
            </Pressable>
            <Pressable onPress={openMap} className="flex-1 py-3 border border-white bg-white/20 rounded-xl">
              <Text className="font-bold text-center text-gray-600">Chỉ đường</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AboutScreen;
