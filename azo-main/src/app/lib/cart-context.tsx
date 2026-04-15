
"use client";

import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { Product } from './products';

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  browsingHistory: string[];
  trackView: (productName: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [browsingHistory, setBrowsingHistory] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('shopsync-cart');
    const savedHistory = localStorage.getItem('shopsync-history');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    if (savedHistory) {
      try {
        setBrowsingHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save cart to local storage when it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('shopsync-cart', JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  // Save history to local storage when it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('shopsync-history', JSON.stringify(browsingHistory));
    }
  }, [browsingHistory, isLoaded]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const trackView = useCallback((productName: string) => {
    setBrowsingHistory(prev => {
      if (prev[0] === productName) return prev;
      const filtered = prev.filter(p => p !== productName);
      return [productName, ...filtered].slice(0, 10);
    });
  }, []);

  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  const value = useMemo(() => ({
    cart, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    totalItems, 
    totalPrice, 
    browsingHistory, 
    trackView
  }), [cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, browsingHistory, trackView]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
