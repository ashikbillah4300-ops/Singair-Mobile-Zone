'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  const getSessionId = () => {
    if (typeof window === 'undefined') return null;
    let sessionId = localStorage.getItem('cartSessionId');
    if (!sessionId) {
      sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('cartSessionId', sessionId);
    }
    return sessionId;
  };

  useEffect(() => {
    fetchCart();
  }, [refetchTrigger]);

  const fetchCart = async () => {
    try {
      const sessionId = getSessionId();
      if (!sessionId) return;
      const res = await fetch(`/api/cart?sessionId=${sessionId}`, { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && data.cart) {
        calculateTotal(data.cart);
      } else {
        setCart({ items: [], total: 0 });
      }
    } catch (error) {
      console.error('Fetch cart error:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (cartData) => {
    const validItems = (cartData.items || []).filter((item) => item.product);
    const total = validItems.reduce((sum, item) => {
      const price = item.product?.sellingPrice || item.product?.price || 0;
      return sum + price * item.quantity;
    }, 0);
    setCart({ items: validItems, total });
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const sessionId = getSessionId();
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity, sessionId }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, message: data.error || 'Failed to add to cart' };
      }
      if (data.cart) {
        calculateTotal(data.cart);
      }
      return { success: true, message: 'Added to cart!' };
    } catch (error) {
      return { success: false, message: 'Failed to add to cart' };
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const sessionId = getSessionId();
      const res = await fetch('/api/cart', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity, sessionId }),
      });
      const data = await res.json();
      if (res.ok && data.cart) {
        calculateTotal(data.cart);
      }
    } catch (error) {
      console.error('Update quantity error:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const sessionId = getSessionId();
      const res = await fetch(`/api/cart?productId=${productId}&sessionId=${sessionId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (res.ok && data.cart) {
        calculateTotal(data.cart);
      }
    } catch (error) {
      console.error('Remove from cart error:', error);
    }
  };

  const clearCart = async () => {
    try {
      const sessionId = getSessionId();
      const res = await fetch(`/api/cart?sessionId=${sessionId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setCart({ items: [], total: 0 });
      }
    } catch (error) {
      console.error('Clear cart error:', error);
    }
  };

  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refetchCart: () => setRefetchTrigger((p) => p + 1),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    return {
      cart: { items: [], total: 0 },
      cartCount: 0,
      loading: true,
      addToCart: async () => ({ success: false }),
      updateQuantity: async () => {},
      removeFromCart: async () => {},
      clearCart: async () => {},
      refetchCart: () => {},
    };
  }
  return context;
};
