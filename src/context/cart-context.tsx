"use client";

import { createContext, useContext, ReactNode } from "react";
import { CartItem, Meme } from "@/types/meme";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface CartContextType {
  items: CartItem[];
  addItem: (meme: Meme) => void;
  removeItem: (id: string) => void;
  decreaseCount: (id: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>("cart", []);

  const addItem = (meme: Meme) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.meme.id === meme.id);
      if (existing) {
        return prev.map((item) =>
          item.meme.id === meme.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { meme, quantity: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.meme.id !== id));
  };

  const decreaseCount = (id: string) => {
    setItems((prev) => {
      const item = prev.find((item) => item.meme.id === id);
      if (!item) return prev;

      if (item.quantity <= 1) {
        return prev.filter((i) => i.meme.id !== id);
      }

      return prev.map((i) =>
        i.meme.id === id ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const clearCart = () => setItems([]);

  // price = rating * 25
  const getTotalPrice = () => {
    return items.reduce((total, item) => total + item.meme.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        decreaseCount,
        clearCart,
        getTotalPrice,
        getTotalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
