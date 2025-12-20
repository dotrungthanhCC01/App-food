import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import useCart from "./hook";
import useUserId from "@/src/utils/useUserId";

const CartScreen: React.FC = () => {
  const { userId, loading: loadingUser } = useUserId();


  const {
    cart,
    loading,
    error,
    updateItemQuantity,
    removeItem,
  } = useCart();

  if (loadingUser) return null;

  if (!userId) {
    Alert.alert("Thông báo", "Vui lòng đăng nhập để sử dụng tính năng này");
    return null;
  }

  if (loading) return <Text style={styles.loadingText}>Đang tải giỏ hàng...</Text>;
  if (error) return <Text style={styles.loadingText}>Lỗi tải giỏ hàng</Text>;

  const handleBack = () => {
    router.back();
  };

  const handleOrder = () => {
    if (!cart || cart.items.length === 0) {
      Alert.alert("Thông báo", "Giỏ hàng đang trống");
      return;
    }
    router.push("/payment/PaymentScreen");
  };

  const confirmRemove = (san_pham_id: number, ten: string) => {
    Alert.alert(
      "Xóa sản phẩm",
      `Bạn có chắc muốn xóa "${ten}" khỏi giỏ hàng?`,
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Xóa",
          style: "destructive",
          onPress: () => removeItem(san_pham_id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={26} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Giỏ hàng</Text>
      </View>

      {/* LIST */}
      <FlatList
        data={cart?.items || []}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 140 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.anh_url }} style={styles.image} />

            <View style={styles.cardContent}>
              <Text style={styles.name}>{item.ten}</Text>

              {/* TĂNG / GIẢM */}
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtnMinus}
                  onPress={() =>
                    item.so_luong > 1 &&
                    updateItemQuantity(item.san_pham_id, item.so_luong - 1)
                  }
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>

                <View style={styles.qtyDisplay}>
                  <Text style={styles.qtyDisplayText}>{item.so_luong}</Text>
                </View>

                <TouchableOpacity
                  style={styles.qtyBtnPlus}
                  onPress={() =>
                    updateItemQuantity(item.san_pham_id, item.so_luong + 1)
                  }
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.price}>
                {Number(item.gia).toLocaleString()} đ
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => confirmRemove(item.san_pham_id, item.ten)}
              style={styles.deleteIcon}
            >
              <Ionicons name="trash-outline" size={22} color="#ff4d4d" />
            </TouchableOpacity>
          </View>
        )}
      />

      {/* FOOTER */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.totalLabel}>Tổng cộng</Text>
          <Text style={styles.totalPrice}>
            {cart?.tongTien?.toLocaleString() || "0"} đ
          </Text>
        </View>

        <TouchableOpacity style={styles.orderBtn} onPress={handleOrder}>
          <Text style={styles.orderBtnText}>Đặt hàng</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },

  loadingText: {
    marginTop: 50,
    textAlign: "center",
    fontSize: 16,
  },

  /* HEADER */
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  backButton: {
    paddingLeft: 15,
    paddingRight: 10,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginRight: 35,
    color: "#222",
  },

  /* CARD */
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginVertical: 8,
    padding: 12,
    borderRadius: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  image: {
    width: 75,
    height: 75,
    borderRadius: 10,
    backgroundColor: "#f0f0f0",
  },

  cardContent: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 17,
    fontWeight: "600",
    color: "#333",
  },

  /* QUANTITY */
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  qtyBtnMinus: {
    width: 34,
    height: 34,
    backgroundColor: "#ef4444",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },

  qtyBtnPlus: {
    width: 34,
    height: 34,
    backgroundColor: "#ef4444",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },

  qtyBtnText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },

  qtyDisplay: {
    width: 44,
    height: 34,
    backgroundColor: "#ffe5e5", // đỏ nhạt
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginHorizontal: 8,
  },

  qtyDisplayText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#c40000",
  },

  price: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "bold",
    color: "#ff4d4d",
  },

  deleteIcon: {
    justifyContent: "center",
    paddingLeft: 8,
  },

  /* FOOTER */
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },

  totalLabel: {
    fontSize: 16,
    color: "#444",
  },

  totalPrice: {
    fontSize: 22,
    color: "#e60000",
    fontWeight: "bold",
    marginTop: 4,
  },

  orderBtn: {
    backgroundColor: "#ff3333",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 10,
  },

  orderBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default CartScreen;
