'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Book } from '@/lib/mockData';

export interface CartItem {
  book: Book;
  quantity: number;
  isGift: boolean;
  giftMessage?: string;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  lastAdded: string | null;
  addToCart: (book: Book) => void;
  removeFromCart: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  toggleGift: (bookId: string, message?: string) => void;
  clearCart: () => void;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.book.price * i.quantity, 0);

  const addToCart = useCallback((book: Book) => {
    setItems(prev => {
      const existing = prev.find(i => i.book.id === book.id);
      if (existing) {
        return prev.map(i =>
          i.book.id === book.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { book, quantity: 1, isGift: false }];
    });
    setLastAdded(book.id);
    setTimeout(() => setLastAdded(null), 1000);
  }, []);

  const removeFromCart = useCallback((bookId: string) => {
    setItems(prev => prev.filter(i => i.book.id !== bookId));
  }, []);

  const updateQuantity = useCallback((bookId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(i => i.book.id !== bookId));
    } else {
      setItems(prev =>
        prev.map(i => i.book.id === bookId ? { ...i, quantity } : i)
      );
    }
  }, []);

  const toggleGift = useCallback((bookId: string, message?: string) => {
    setItems(prev =>
      prev.map(i =>
        i.book.id === bookId
          ? { ...i, isGift: !i.isGift, giftMessage: message }
          : i
      )
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  return (
    <CartContext.Provider value={{
      items, totalItems, totalPrice, isOpen, lastAdded,
      addToCart, removeFromCart, updateQuantity, toggleGift, clearCart, setIsOpen,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
