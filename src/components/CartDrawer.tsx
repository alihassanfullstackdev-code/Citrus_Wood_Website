"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCT, formatPKR } from "@/data/product";

export default function CartDrawer() {
  const router = useRouter();
  const {
    crates,
    setCrates,
    addCrates,
    drawerOpen,
    closeDrawer,
    pricing,
  } = useCart();

  // Prefetch /cart and /checkout in the background so navigation is instant
  useEffect(() => {
    router.prefetch("/cart");
    router.prefetch("/checkout");
  }, [router]);

  // Lock body scroll & support Escape key while drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className="fixed inset-0 bg-[#183b2b]/55 backdrop-blur-[2px] transition-opacity"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-label="Your Citrus Wood Cart"
        className="relative z-10 w-full max-w-[420px] h-full bg-[#fffaf0] shadow-2xl flex flex-col border-l border-[#d6d2c2]"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#1d4935] text-[#fffaf0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#c8dc83]" />
            <h2 className="font-display font-bold text-[20px]">
              Your Cart ({crates})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f28a32] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {crates === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-16 h-16 rounded-full bg-[#f8f3e8] border border-[#d6d2c2] text-[#f28a32] flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-display font-bold text-[22px] text-[#183b2b]">
                Your cart is empty
              </p>
              <p className="mt-1 text-[14px] text-[#777b68] max-w-[260px]">
                Add our signature farm-fresh 10kg Sargodha Kinnow Crate to order.
              </p>
              <button
                type="button"
                onClick={() => addCrates(1)}
                className="mt-6 px-6 py-3 rounded-full bg-[#1d4935] hover:bg-[#f28a32] text-[#fffaf0] font-bold text-[14px] uppercase tracking-wider transition-colors cursor-pointer"
              >
                Add 10kg Crate &mdash; {formatPKR(PRODUCT.singleCratePrice)}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Single 10kg Crate Line Item */}
              <div className="rounded-[14px] bg-[#f8f3e8] border border-[#d6d2c2] p-4 flex gap-3.5">
                <img
                  src={PRODUCT.images[0].src}
                  alt={PRODUCT.name}
                  className="w-20 h-20 rounded-[10px] object-cover shrink-0 bg-[#183b2b]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-bold text-[17px] leading-snug text-[#183b2b]">
                      {PRODUCT.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setCrates(0)}
                      aria-label="Remove item"
                      className="p-1 text-[#7A3528] hover:bg-[#FCE9E6] rounded transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[12px] font-semibold text-[#777b68] mt-0.5">
                    Exclusively 10 kg Petti &middot; Total {pricing.weightKg} kg
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center h-[36px] rounded-full bg-white border border-[#d6d2c2] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setCrates(crates - 1)}
                        aria-label="Decrease quantity"
                        className="w-9 h-full font-bold text-[#183b2b] hover:bg-[#f8f3e8] cursor-pointer"
                      >
                        &minus;
                      </button>
                      <span className="w-8 text-center font-bold text-[14px] text-[#183b2b]">
                        {crates}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCrates(crates + 1)}
                        aria-label="Increase quantity"
                        className="w-9 h-full font-bold text-[#183b2b] hover:bg-[#f8f3e8] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-extrabold text-[17px] text-[#1d4935]">
                      {formatPKR(pricing.advanceTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Instant Bundle Summary */}
              <div className="rounded-[12px] bg-[#eef5e4] border border-[#a5c589] p-4 space-y-1.5 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-[#4a5c44]">
                    Total ({crates} &times; 10kg Crate)
                  </span>
                  <strong className="text-[#1d4935] text-[18px]">
                    {formatPKR(pricing.total)}
                  </strong>
                </div>
                {pricing.bundleSavings > 0 ? (
                  <p className="text-[12.5px] font-bold text-[#1d4935] pt-0.5">
                    2+ Crates Deal Applied! You save {formatPKR(pricing.bundleSavings)} (Rs 4,000 / crate).
                  </p>
                ) : (
                  <p className="text-[12.5px] font-semibold text-[#556b4d] pt-0.5">
                    Tip: Add 1 more crate to get 2 crates for <strong>Rs 8,000</strong> (Save Rs 400)!
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {crates > 0 && (
          <div className="p-5 border-t border-[#d6d2c2] bg-[#f8f3e8] space-y-2.5">
            <Link
              href="/checkout"
              onClick={closeDrawer}
              className="w-full h-[52px] rounded-full bg-[#1d4935] hover:bg-[#f28a32] text-[#fffaf0] font-bold text-[15px] uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/cart"
              onClick={closeDrawer}
              className="w-full h-[44px] rounded-full border border-[#1d4935] text-[#1d4935] hover:bg-[#1d4935] hover:text-[#fffaf0] font-bold text-[13px] uppercase tracking-wider flex items-center justify-center transition-colors"
            >
              View Full Cart &amp; Coupon
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
