import { useEffect, useState } from "react";
import { CartData } from "../CartScreen/types";
import DataService from "../../services/dataService";
import { useCart as useCartContext } from "../../contexts/CartContext";

const useCart = (nguoi_dung_id: number) => {
    const { setCartCount } = useCartContext();

    const [cart, setCart] = useState<CartData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchCart = async () => {
        try {
            setLoading(true);

            const res = await DataService.getCart(nguoi_dung_id);
            const cartData = res.data;

            setCart(cartData);

            // ✅ CẬP NHẬT BADGE HEADER (QUAN TRỌNG)
            setCartCount(cartData?.soLuongSanPham || 0);

        } catch (err: any) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    // 🔥 Update số lượng sản phẩm
    const updateItemQuantity = async (san_pham_id: number, newQty: number) => {
        try {
            await DataService.updateCartByProduct(
                nguoi_dung_id,
                san_pham_id,
                newQty
            );
            await fetchCart(); // ✅ cart + badge update
        } catch (err) {
            console.log("Lỗi updateCart:", err);
        }
    };

    // 🔥 Xóa sản phẩm khỏi giỏ hàng
    const removeItem = async (san_pham_id: number) => {
        try {
            await DataService.removeProductFromCart(
                nguoi_dung_id,
                san_pham_id
            );
            await fetchCart(); // ✅ cart + badge update
        } catch (err) {
            console.log("Lỗi removeProduct:", err);
        }
    };

    useEffect(() => {
        fetchCart();
    }, [nguoi_dung_id]);

    return {
        cart,
        loading,
        error,
        refetch: fetchCart,
        updateItemQuantity,
        removeItem
    };
};

export default useCart;
