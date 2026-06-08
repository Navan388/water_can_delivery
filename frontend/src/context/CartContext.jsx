import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.waterCanId === product._id);
      if (existing) {
        return prev.map(item => item.waterCanId === product._id ? { ...item, numbers: item.numbers + 1 } : item);
      }
      return [...prev, { waterCanId: product._id, sellerName: product.seller.name, quantity: product.quantity, price: product.price, numbers: 1, serialNumber: Date.now() + Math.floor(Math.random() * 1000) }];
    });
  };

  const removeFromCart = (waterCanId) => {
    setCart((prev) => prev.filter(item => item.waterCanId !== waterCanId));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.numbers), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};
