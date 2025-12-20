import { useCallback, useEffect, useState } from "react";
import { CartData } from "../CartScreen/types";
import DataService from "../../services/dataService";
import { useCart as useCartContext } from "../../contexts/CartContext";
import useUserId from "../../utils/useUserId";


const useCart = () => {
    const { userId } = useUserId();
    const { setCartCount } = useCartContext();

    const [cart, setCart] = useState<CartData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchCart = async () => {
        if (!userId) {
            setCart(null);
            setCartCount(0);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const res = await DataService.getCart(userId);
            const cartData = res.data;
            setCart(cartData);
            setCartCount(cartData?.soLuongSanPham || 0);
        } catch (err: any) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };


    const updateItemQuantity = async (
        san_pham_id: number,
        newQty: number
    ) => {
        if (!userId) return;

        try {
            await DataService.updateCartByProduct(
                userId,
                san_pham_id,
                newQty
            );
            await fetchCart();
        } catch (err) {
            console.log("Lỗi updateCart:", err);
        }
    };


    const removeItem = async (san_pham_id: number) => {
        if (!userId) return;

        try {
            await DataService.removeProductFromCart(
                userId,
                san_pham_id
            );
            await fetchCart();
        } catch (err) {
            console.log("Lỗi removeProduct:", err);
        }
    };

    useEffect(() => {
        fetchCart();
    }, [userId]);

    return {
        cart,
        loading,
        error,
        refetch: fetchCart,
        updateItemQuantity,
        removeItem,
    };
};

export default useCart;