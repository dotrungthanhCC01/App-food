import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from "react-native";
import { getOrderDetail } from "../itemsHistory/hook";

const formatMoney = (value?: string | number) => Number(value || 0).toLocaleString("vi-VN");

const ItemHistory = () => {
  const { id } = useLocalSearchParams();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchOrder = async () => {
      try {
        const res = await getOrderDetail(id as string);
        setOrder(res.data);
      } catch (err) {
        console.log("Lỗi lấy chi tiết đơn hàng:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  // ===== Loading =====
  if (loading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  // ===== Không có đơn =====
  if (!order) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <Text className="text-gray-500">Không tìm thấy đơn hàng</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      {/* ===== HEADER ===== */}
      <View className="px-6 pt-12 pb-6 bg-red-500 shadow-md rounded-b-3xl shadow-red-500/40">
        <Text className="text-3xl font-bold tracking-wide text-center text-white">MIIU GARDEN</Text>
        <Text className="mt-1 text-center text-red-100">Chi tiết đơn hàng</Text>
      </View>

      {/* ===== CONTENT ===== */}
      <ScrollView className="flex-1 px-3 pt-4" showsVerticalScrollIndicator={false}>
        {/* Thông tin đơn hàng */}
        <View className="p-4 mb-3 bg-white rounded-xl">
          <Text className="mb-2 text-base font-semibold">Thông tin đơn hàng</Text>
          <Text>Mã đơn: #{order.id}</Text>
          <Text>Trạng thái: {order.trang_thai}</Text>
          <Text>Ngày đặt: {new Date(order.ngay_tao).toLocaleDateString("vi-VN")}</Text>
          <Text>Ghi chú: {order.ghi_chu || "Không có"}</Text>
        </View>

        {/* Địa chỉ giao hàng */}
        <View className="p-4 mb-3 bg-white rounded-xl">
          <Text className="mb-2 text-base font-semibold">Địa chỉ giao hàng</Text>
          <Text>Người nhận: {order.dia_chi_giao_hang?.ten_nhan}</Text>
          <Text>Số điện thoại: {order.dia_chi_giao_hang?.so_dien_thoai}</Text>
          <Text>Địa chỉ: {order.dia_chi_giao_hang?.dia_chi_day_du}</Text>
        </View>

        {/* Danh sách sản phẩm */}
        <View className="p-4 mb-3 bg-white rounded-xl">
          <Text className="mb-3 text-base font-semibold">Sản phẩm</Text>

          {order.san_pham?.map((item: any) => (
            <View key={item.id} className="flex-row pb-3 mb-3 border-b border-gray-200 last:border-b-0 last:mb-0">
              <Image source={{ uri: item.anh_url }} className="w-16 h-16 mr-3 rounded-lg" />

              <View className="flex-1">
                <Text className="font-medium">{item.ten_san_pham}</Text>
                <Text className="text-gray-600">Số lượng: {item.so_luong}</Text>
                <Text className="text-gray-600">Đơn giá: {formatMoney(item.don_gia)} đ</Text>
                <Text className="text-gray-600">Thành tiền: {formatMoney(item.thanh_tien)} đ</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Tổng tiền */}
        <View className="p-4 mb-8 bg-white rounded-xl">
          <Text className="text-lg font-bold text-right text-red-500">Tổng tiền: {formatMoney(order.tong_tien)} đ</Text>
        </View>
        <Pressable
          className="flex items-center justify-center w-full px-3 py-4 mt-8 bg-red-400 rounded-lg"
          onPress={() => router.back()}
        >
          <Text className="text-lg font-medium text-gray-100">Xác nhận</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

export default ItemHistory;
