import React, { createContext, useContext, useState } from 'react';

// Create Context
const AppContext = createContext();

// Provider Component
export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  // Add item to cart with loading state
  const addToCart = (product) => {
    setIsSaving(true);
    setTimeout(() => {
      setCart(prevCart => {
        const existing = prevCart.find(item => item.id === product.id);
        if (existing) {
          return prevCart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prevCart, { ...product, quantity: 1 }];
      });
      setIsSaving(false);
    }, 1000);
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setIsSaving(true);
    setTimeout(() => {
      setCart(prevCart =>
        prevCart.filter(item => item.id !== productId)
      );
      setIsSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, isSaving }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook for easy access
export function useAppContext() {
  return useContext(AppContext);
}

