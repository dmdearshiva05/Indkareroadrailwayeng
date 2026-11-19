"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface BasketItem {
  productId: string;
  productSlug: string;
  productName: string;
  categorySlug: string;
  quantity: number;
  unit: string; // "Metres" | "Nos" | "Sets" | "Kilometres"
  image?: string;
}

interface RfqBasketContextType {
  items: BasketItem[];
  addItem: (item: Omit<BasketItem, "quantity" | "unit"> & { quantity?: number; unit?: string }) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateUnit: (productId: string, unit: string) => void;
  clearBasket: () => void;
  totalItemsCount: number;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

const RfqBasketContext = createContext<RfqBasketContextType | undefined>(undefined);

const STORAGE_KEY = "indkare_rfq_basket_v1";

export function RfqBasketProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BasketItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from local storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // LocalStorage unavailable
    }
    setIsInitialized(true);
  }, []);

  // Sync to local storage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage error
    }
  }, [items, isInitialized]);

  const addItem = (newItem: Omit<BasketItem, "quantity" | "unit"> & { quantity?: number; unit?: string }) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === newItem.productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === newItem.productId
            ? { ...i, quantity: i.quantity + (newItem.quantity || 1) }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: newItem.productId,
          productSlug: newItem.productSlug,
          productName: newItem.productName,
          categorySlug: newItem.categorySlug,
          image: newItem.image,
          quantity: newItem.quantity || 100, // sensible industrial starting MOQ
          unit: newItem.unit || "Nos",
        },
      ];
    });
    setIsDrawerOpen(true);
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  };

  const updateUnit = (productId: string, unit: string) => {
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, unit } : i))
    );
  };

  const clearBasket = () => {
    setItems([]);
  };

  const totalItemsCount = items.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <RfqBasketContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        updateUnit,
        clearBasket,
        totalItemsCount: items.length,
        isDrawerOpen,
        setIsDrawerOpen,
      }}
    >
      {children}
    </RfqBasketContext.Provider>
  );
}

export function useRfqBasket() {
  const context = useContext(RfqBasketContext);
  if (!context) {
    throw new Error("useRfqBasket must be used within an RfqBasketProvider");
  }
  return context;
}
