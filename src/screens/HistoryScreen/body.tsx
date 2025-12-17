import React from "react";
import { ActivityIndicator, Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import DataService from "../../services/dataService";
import { Order } from "./types";

interface Props {
  loading: boolean;
  orders: Order[];
  selected: number;
  refetch: () => void;
}

const Body: React.FC<Props> = ({ loading, orders, selected, refetch }) => {
  const handleCancel = async (id: number) => {
    const nguoi_dung_id = 1; // cố định, giống hook
    console.log(">>> Cancel Pressed, orderId =", id); // 👈 LOG 1
    Alert.alert("Xác nhận", "Bạn chắc chắn muốn hủy đơn hàng này?", [
      { text: "Không", style: "cancel" },
      {
        text: "Hủy đơn",
        style: "destructive",
        onPress: async () => {
          try {
            console.log(">>> Calling API cancelOrder..."); // 👈 LOG 2
            const res = await DataService.cancelOrder(id, nguoi_dung_id);
            console.log(">>> API Response cancelOrder =", res); // 👈 LOG 3

            // axios trả về full response => cần res.data
            if (res.data?.success) {
              Alert.alert("Thành công", res.data.message || "Đã hủy đơn hàng");
              refetch(); // reload danh sách
            } else {
              Alert.alert("Lỗi", "Không thể hủy đơn hàng");
            }
          } catch (error) {
            console.error(">>> API Cancel ERROR =", error); // 👈 LOG 4
            console.error(error);
            Alert.alert("Lỗi", "Hủy đơn hàng thất bại");
          }
        },
      },
    ]);
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 30 }} />;
  }

  if (!orders.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Hiện tại không có đơn hàng nào!</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}>
          {/* ẢNH */}
          <Image source={{ uri: item.anh_dai_dien }} style={styles.image} resizeMode="cover" />

          {/* THÔNG TIN */}
          <View style={styles.info}>
            <Text style={styles.title}>Tổng sản phẩm: {item.tong_san_pham}</Text>
            <Text>Tổng tiền: {item.tong_tien}đ</Text>
            {item.ghi_chu ? <Text>Ghi chú: {item.ghi_chu}</Text> : null}

            {/* NÚT HỦY — chỉ hiện khi tab đầu tiên */}
            {selected === 0 && (
              <TouchableOpacity style={styles.cancelButton} onPress={() => handleCancel(item.id)}>
                <Text style={styles.cancelText}>Hủy đơn hàng</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "#f2f2f2",
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontWeight: "700",
    marginBottom: 4,
  },
  cancelButton: {
    marginTop: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#FF4D4F",
    alignSelf: "flex-start",
    borderRadius: 6,
  },
  cancelText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default Body;
