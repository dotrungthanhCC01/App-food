import React, { createContext, useContext, useState } from 'react';

interface CartContextType {
    cartCount: number;
    setCartCount: React.Dispatch<React.SetStateAction<number>>;
    resetCart: () => void;
}

const CartContext = createContext<CartContextType>({
    cartCount: 0,
    setCartCount: () => { },
    resetCart: () => { },
});

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);

    const resetCart = () => {
        setCartCount(0);
    };

    return (
        <CartContext.Provider value={{ cartCount, setCartCount, resetCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
