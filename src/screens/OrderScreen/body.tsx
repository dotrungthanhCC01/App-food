import UserSession from "@/src/utils/userSession";
import { useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator, Alert, FlatList, Image, Pressable, StyleSheet, Text, TouchableOpacity, View,
} from "react-native";
import { useCart } from "../../contexts/CartContext";
import DataService from "../../services/dataService";
import useProducts from "./hooks/useProducts";
import { Product } from "./types";
import { CartData } from "../CartScreen/types";

interface BodyProps {
  categoryId: number;
}

const ProductItem: React.FC<{ product: Product }> = ({ product }) => {
  const router = useRouter();
  const { setCartCount } = useCart();

  const handlePressItem = async (item_id: number) => {
    const user_id = await UserSession.getUserId();
    if (!user_id) {
      Alert.alert("Thông báo", "vui lòng đăng nhập để xem chi tiết sản phẩm");
    } else {
      router.push(`/items/${item_id}`);
    }
  };

  const handleAddToCart = async () => {
    const userId = await UserSession.getUserId();
    if (!userId) {
      Alert.alert("Thông báo", "vui lòng đăng nhập để thêm vào giỏ hàng");
    }
    try {
      const cartRes = await DataService.getCart((userId) as number);
      const cart: CartData | null = cartRes.data;
      const items = cart?.items || [];
      const existed = items.some(
        (item) => item.san_pham_id === product.id
      );

      if (existed) {
        Alert.alert(
          "Thông báo",
          "Sản phẩm này đã có trong giỏ hàng"
        );
        return;
      }
      await DataService.addToCart(userId, product.id, 1);
      setCartCount((prev) => prev + 1);
    } catch (err) {
      Alert.alert("Lỗi", "Không thể thêm vào giỏ hàng");
    }
  };

  return (
    <Pressable
      onPress={() => {
        handlePressItem(product.id);
      }}
      className="border border-red-300 rounded-2xl "
      style={styles.productItem}
    >
      <View>
        <Image source={{ uri: product.anh_url || "https://via.placeholder.com/150" }} style={styles.productImage} />
        <View style={styles.infoContainer}>
          <Text style={styles.productName}>{product.ten}</Text>
          <View style={styles.bottomRow}>
            <Text style={styles.productPrice}>{Number(product.gia).toLocaleString()} đ</Text>
            <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
              <Text style={{ color: "white", fontWeight: "bold" }}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const Body: React.FC<BodyProps> = ({ categoryId }) => {
  const { products, loading, error, refetch } = useProducts(categoryId);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>Lỗi tải sản phẩm</Text>;

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <ProductItem product={item} />}
      numColumns={2}
      contentContainerStyle={{ paddingBottom: 50 }}
    />
  );
};

const styles = StyleSheet.create({
  productItem: { flex: 1, margin: 6, backgroundColor: "#fff", padding: 10, },
  productImage: { height: 160, borderRadius: 8 },
  infoContainer: { marginTop: 8 },
  productName: { fontWeight: "bold" },
  bottomRow: { flexDirection: "row", justifyContent: "space-between" },
  productPrice: { color: "#E71A37" },
  addButton: {
    backgroundColor: "#E71A37",
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Body;
