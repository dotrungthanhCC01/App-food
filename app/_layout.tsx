import { Stack } from "expo-router";
import { useEffect } from "react";
import { CartProvider, useCart } from "../src/contexts/CartContext";
import DataService from "../src/services/dataService";
import useUserId from "../src/utils/useUserId";
import "./global.css";

const InitCart = () => {
  const { setCartCount } = useCart();
  const { userId, loading } = useUserId();

  useEffect(() => {
    if (loading || !userId) return;

    const init = async () => {
      try {
        const res = await DataService.getCart(userId);
        setCartCount(res.data?.soLuongSanPham || 0);
      } catch (e) {
        console.log("Init cart error", e);
      }
    };

    init();
  }, [loading, userId]);

  return null;
};

export default function RootLayout() {
  return (
    <CartProvider>
      <InitCart />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="items/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="cart" options={{ headerShown: false }} />
        <Stack.Screen name="about/AboutScreen" options={{ headerShown: false }} />
        <Stack.Screen name="payment/PaymentScreen" options={{ headerShown: false }} />
        <Stack.Screen name="payment/AddressListScreem" options={{ headerShown: false }} />
        <Stack.Screen name="payment/AddAdressScreen" options={{ headerShown: false }} />
        <Stack.Screen name="itemsHistory/[id]" options={{ headerShown: false }} />
      </Stack>
    </CartProvider>
  );
}
