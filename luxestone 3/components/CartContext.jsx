'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const discountCodes = {
  'LUXE20': 0.20,
  'SHINE10': 0.10,
  'FOREVER15': 0.15,
  'SPARKLE25': 0.25
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('luxestone-cart');
    if (saved) setCart(JSON.parse(saved));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem('luxestone-cart', JSON.stringify(cart));
  }, [cart, mounted]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const updateQuantity = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const clearCart = () => { setCart([]); setAppliedDiscount(null); };

  const getCartTotal = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return appliedDiscount ? Math.round(subtotal * (1 - appliedDiscount.percent)) : subtotal;
  };

  const getCartCount = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  const applyDiscountCode = (code) => {
    const discount = discountCodes[code.toUpperCase()];
    if (discount) {
      setAppliedDiscount({ code: code.toUpperCase(), percent: discount });
      return true;
    }
    return false;
  };

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      getCartTotal, getCartCount, isCartOpen, setIsCartOpen,
      appliedDiscount, applyDiscountCode
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
