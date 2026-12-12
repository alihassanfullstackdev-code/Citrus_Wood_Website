"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { calculateCratePricing, PRODUCT } from "@/data/product";
import { trackMetaEvent } from "@/lib/metaPixel";

export interface CartState {
  crates: number;
  couponCode: string | null;
  couponDiscountPercent: number;
}

interface CartContextValue {
  crates: number;
  couponCode: string | null;
  couponDiscountPercent: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addCrates: (count: number) => void;
  addCrateFast: (count?: number) => void;
  setCrates: (count: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  pricing: ReturnType<typeof calculateCratePricing>;
  isHydrated: boolean;
}

const STORAGE_KEY = "citrus_wood_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CartState>({
    crates: 0,
    couponCode: null,
    couponDiscountPercent: 0,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CartState>;
        const code = typeof parsed.couponCode === "string" ? parsed.couponCode.trim().toUpperCase() : null;
        const validCodes = new Set(["CITRUS10", "KINNOW5", "SARGODHA"]);
        const safeCode = code && validCodes.has(code) ? code : null;
        setState({
          crates: typeof parsed.crates === "number" && parsed.crates >= 0 ? parsed.crates : 0,
          couponCode: safeCode,
          couponDiscountPercent: safeCode ? 5 : 0,
        });
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state, isHydrated]);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  const addCrates = (count: number) => {
    const qty = Math.max(1, Math.floor(count));
    setState((prev) => ({ ...prev, crates: prev.crates + qty }));
    const p = calculateCratePricing(qty);
    trackMetaEvent("AddToCart", {
      content_name: PRODUCT.name,
      content_ids: ["CW-KINNOW-10KG"],
      content_type: "product",
      value: p.total,
      currency: "PKR",
      num_items: qty,
    });
  };

  const addCrateFast = (count = 1) => {
    const qty = Math.max(1, Math.floor(count));
    setState((prev) => ({ ...prev, crates: prev.crates + qty }));
    setDrawerOpen(true);
    const p = calculateCratePricing(qty);
    trackMetaEvent("AddToCart", {
      content_name: PRODUCT.name,
      content_ids: ["CW-KINNOW-10KG"],
      content_type: "product",
      value: p.total,
      currency: "PKR",
      num_items: qty,
    });
  };

  const setCrates = (count: number) => {
    const qty = Math.max(0, Math.floor(count));
    setState((prev) => ({
      ...prev,
      crates: qty,
      couponCode: qty === 0 ? null : prev.couponCode,
      couponDiscountPercent: qty === 0 ? 0 : prev.couponDiscountPercent,
    }));
  };

  const clearCart = () => {
    setState({ crates: 0, couponCode: null, couponDiscountPercent: 0 });
  };

  const applyCoupon = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: "Please enter a coupon code." };
    }
    if (normalized === "CITRUS10" || normalized === "KINNOW5" || normalized === "SARGODHA") {
      setState((prev) => ({
        ...prev,
        couponCode: normalized,
        couponDiscountPercent: 5,
      }));
      return { ok: true, message: `Coupon "${normalized}" applied (5% extra off)!` };
    }
    return {
      ok: false,
      message: 'Invalid coupon code. Try "CITRUS10" for 5% off your 10kg crate.',
    };
  };

  const removeCoupon = () => {
    setState((prev) => ({ ...prev, couponCode: null, couponDiscountPercent: 0 }));
  };

  const pricing = calculateCratePricing(Math.max(1, state.crates));

  return (
    <CartContext.Provider
      value={{
        crates: state.crates,
        couponCode: state.couponCode,
        couponDiscountPercent: state.couponDiscountPercent,
        drawerOpen,
        openDrawer,
        closeDrawer,
        addCrates,
        addCrateFast,
        setCrates,
        clearCart,
        applyCoupon,
        removeCoupon,
        pricing,
        isHydrated,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}

export { PRODUCT };
